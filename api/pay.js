const crypto = require("crypto");
const { userFrom, db, paystack } = require("./_lib/store");
const { plan } = require("./_lib/catalog");
const g = require("./_lib/guard");

const REF = /^AUBEL-[a-f0-9]{16}$/;
const siteUrl = () => (process.env.PUBLIC_SITE_URL || "https://aubel.vercel.app").replace(/\/$/, "");

async function rowFor(ref) {
  const r = await db(`purchases?reference=eq.${encodeURIComponent(ref)}&select=*`);
  const rows = r.ok ? await r.json() : [];
  return rows[0] || null;
}

// Paystack is asked directly with our secret key. Neither the browser nor the webhook body is trusted on its own.
async function settle(row) {
  const r = await paystack(`/transaction/verify/${encodeURIComponent(row.reference)}`);
  const j = await r.json().catch(() => ({}));
  const d = j.data || {};
  const same = (a, b) => String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
  const confirmed = r.ok && j.status === true && d.status === "success" && d.reference === row.reference
    && Number(d.amount) === Number(row.amount_kobo) && same(d.currency, "NGN") && same((d.customer || {}).email, row.email);
  if (!confirmed) return false;
  const u = await db(`purchases?reference=eq.${encodeURIComponent(row.reference)}&status=eq.pending`, {
    method: "PATCH",
    body: { status: "paid", paid_at: new Date().toISOString() },
  });
  return u.ok;
}

module.exports = async function handler(req, res) {
  const action = String((req.query && req.query.action) || "");

  // Paystack's server-to-server notification. It is only acted on after Paystack confirms the reference itself.
  if (req.method === "POST" && action === "webhook") {
    const body = req.body || {};
    const ref = body.event === "charge.success" && body.data ? String(body.data.reference || "") : "";
    if (REF.test(ref)) {
      const row = await rowFor(ref);
      if (row && row.status === "pending") await settle(row);
    }
    return res.status(200).json({ received: true });
  }

  if (!g.originOk(req)) return res.status(403).json({ error: "Forbidden" });
  if (!g.rateLimit(`pay-ip:${g.clientIp(req)}`, 30, 60000)) return res.status(429).json({ error: "Too many requests" });
  const user = await userFrom(req);
  if (!user) return res.status(401).json({ error: "Please log in and verify your email first." });
  if (!g.rateLimit(`pay:${user.id}`, 20, 600000)) return res.status(429).json({ error: "Too many requests. Please wait a few minutes." });

  if (req.method === "POST" && action === "init") {
    const p = plan(String((req.body && req.body.plan) || ""));
    if (!p) return res.status(400).json({ error: "Unknown plan." });
    if (p.free) return res.status(400).json({ error: "This guide is free. No payment is needed." });
    if (!p.available) return res.status(409).json({ error: "This guide is still being prepared, so it cannot be bought yet." });
    const reference = `AUBEL-${crypto.randomBytes(8).toString("hex")}`;
    const amountKobo = p.price * 100;
    const saved = await db("purchases", {
      method: "POST",
      body: { user_id: user.id, plan_code: p.code, amount_kobo: amountKobo, reference, email: user.email, status: "pending" },
    });
    if (!saved.ok) return res.status(500).json({ error: "Could not start the payment. Please try again." });
    const init = await paystack("/transaction/initialize", {
      method: "POST",
      body: { email: user.email, amount: amountKobo, currency: "NGN", reference, callback_url: `${siteUrl()}/account?payment=return`, metadata: { plan_code: p.code } },
    });
    const j = await init.json().catch(() => ({}));
    if (!init.ok || j.status !== true || !j.data || !j.data.authorization_url) {
      return res.status(502).json({ error: "The payment provider did not respond. Please try again in a minute." });
    }
    return res.status(200).json({ authorization_url: j.data.authorization_url });
  }

  if (req.method === "GET" && action === "verify") {
    const ref = String((req.query && req.query.reference) || "");
    if (!REF.test(ref)) return res.status(400).json({ error: "Invalid payment reference." });
    const row = await rowFor(ref);
    if (!row || row.user_id !== user.id) return res.status(404).json({ error: "Payment not found." });
    if (row.status === "paid") return res.status(200).json({ ok: true, plan_code: row.plan_code });
    if (await settle(row)) return res.status(200).json({ ok: true, plan_code: row.plan_code });
    return res.status(402).json({ error: "Payment is not confirmed yet. If money left your account, wait a minute and press Check payment again." });
  }

  return res.status(405).json({ error: "Method not allowed" });
};
