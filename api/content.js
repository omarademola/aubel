const { userFrom, db } = require("./_lib/store");
const { CATALOG, plan, contentFor } = require("./_lib/catalog");

// Guides carry no reference links. Anything named "sources" is removed before it leaves the server.
const publicView = (c) => { const { sources, ...rest } = c; return rest; };
const g = require("./_lib/guard");

// Public: the plan list and prices (no content). Private: a guide's content, only for a paid purchase by this user.
module.exports = async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!g.rateLimit(`content-ip:${g.clientIp(req)}`, 120, 60000)) return res.status(429).json({ error: "Too many requests" });
  const q = req.query || {};
  if (q.catalog) return res.status(200).json({ plans: CATALOG });
  const code = String(q.plan || "");
  const p = plan(code);
  if (!p) return res.status(404).json({ error: "Unknown plan." });
  // Free guides (sections C and D) are open to everyone, with no login and no payment.
  if (p.free) {
    const free = contentFor(code);
    if (!free) return res.status(404).json({ error: "This guide is still being prepared." });
    return res.status(200).json({ plan: { code, animal: p.animal, group: p.groupLabel }, content: publicView(free) });
  }
  const user = await userFrom(req);
  if (!user) return res.status(401).json({ error: "Please log in and verify your email first." });
  const r = await db(`purchases?user_id=eq.${encodeURIComponent(user.id)}&plan_code=eq.${encodeURIComponent(code)}&status=eq.paid&select=id`);
  const rows = r.ok ? await r.json() : [];
  if (!rows.length) return res.status(403).json({ error: "Buy this plan to open it." });
  const content = contentFor(code);
  if (!content) return res.status(404).json({ error: "This guide is still being prepared." });
  return res.status(200).json({ plan: { code, animal: p.animal, group: p.groupLabel }, content: publicView(content) });
};
