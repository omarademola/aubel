// SERVER ONLY. Talks to Supabase and Paystack. Secret keys come from Vercel environment variables, never from site files.
async function userFrom(req) {
  const token = String((req.headers && req.headers.authorization) || "").replace(/^Bearer\s+/i, "");
  if (token.length < 20) return null;
  const r = await fetch(`${process.env.SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${token}` },
  });
  if (!r.ok) return null;
  const u = await r.json();
  if (!u.id || !u.email_confirmed_at) return null;
  return { id: String(u.id), email: String(u.email || "").toLowerCase() };
}

// Server-side database access with the service role key (bypasses row rules, so every call here checks the user itself).
// Accepts the new "sb_secret_..." key (sent only in the apikey header) or the older "service_role" key.
function db(path, opts = {}) {
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const headers = { apikey: key, "Content-Type": "application/json", Prefer: "return=representation" };
  if (!String(key).startsWith("sb_secret_")) headers.Authorization = `Bearer ${key}`;
  return fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    method: opts.method || "GET",
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
}

function paystack(path, opts = {}) {
  return fetch(`https://api.paystack.co${path}`, {
    method: opts.method || "GET",
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
}

module.exports = { userFrom, db, paystack };
