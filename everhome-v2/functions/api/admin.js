// Everhome waitlist storage for the live site (Cloudflare Pages Functions).
// Needs a KV namespace bound as WAITLIST and the variable ADMIN_PASSWORD_SHA256 (hex SHA-256 of the admin password).
const COLLECTIONS = { family: 'families', contractor: 'contractors' };
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store, private' },
});
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// POST /api/admin { password }: every waitlist entry, newest first, for the admin screen.
export async function onRequestPost({ request, env }) {
  if (!env.WAITLIST || !env.ADMIN_PASSWORD_SHA256) return json({ error: 'not configured' }, 500);
  let body = {};
  try { body = JSON.parse(await request.text()); } catch { /* empty */ }
  const given = await sha256(String(body.password ?? '').trim());
  const want = String(env.ADMIN_PASSWORD_SHA256).trim().toLowerCase();
  let diff = given.length ^ want.length;
  for (let i = 0; i < Math.min(given.length, want.length); i += 1) diff |= given.charCodeAt(i) ^ want.charCodeAt(i);
  if (diff !== 0) { await new Promise((r) => setTimeout(r, 400)); return json({ error: 'wrong password' }, 401); }
  const out = {};
  for (const col of Object.values(COLLECTIONS)) {
    const keys = [];
    let cursor;
    do {
      const page = await env.WAITLIST.list({ prefix: `${col}:`, cursor });
      keys.push(...page.keys.map((k) => k.name));
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    const rows = await Promise.all(keys.map((k) => env.WAITLIST.get(k, 'json')));
    out[col] = rows.filter(Boolean).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  }
  return json(out);
}
