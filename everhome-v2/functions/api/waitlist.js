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

// POST /api/waitlist: one family or contractor entry from the landing page form.
export async function onRequestPost({ request, env }) {
  if (!env.WAITLIST) return json({ error: 'storage not configured' }, 500);
  const raw = await request.text();
  if (raw.length > 30000) return json({ error: 'too large' }, 413);
  let d;
  try { d = JSON.parse(raw); } catch { return json({ error: 'bad json' }, 400); }
  const col = COLLECTIONS[d && d.kind];
  if (!col || typeof d.name !== 'string' || !d.name.trim() || typeof d.zip !== 'string' || !/^\d{5}$/.test(d.zip) || d.consent !== 'yes') {
    return json({ error: 'missing fields' }, 400);
  }
  const clean = {};
  for (const [k, v] of Object.entries(d)) {
    if (!/^[A-Za-z]{1,32}$/.test(k)) continue;
    if (typeof v === 'string') clean[k] = v.slice(0, 2000);
    else if (Array.isArray(v)) clean[k] = v.filter((x) => typeof x === 'string').slice(0, 20).map((x) => x.slice(0, 200));
  }
  clean.submittedAt = new Date().toISOString();
  await env.WAITLIST.put(`${col}:${clean.submittedAt}:${crypto.randomUUID()}`, JSON.stringify(clean));
  return json({ ok: true });
}
