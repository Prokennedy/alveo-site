/* ALVEO waitlist endpoint (Cloudflare Pages Function), served at /api/waitlist.

   POST  {email, interest, ref, src}   saves a signup
   GET   ?key=ADMIN_KEY                downloads every signup as CSV (needs the KV store)

   Settings, all in Cloudflare Pages > Settings. At least one of the first two must be set.
   KIT_API_KEY   secret   Kit v4 API key. Each signup is added to Kit and tagged.
   WAITLIST      KV binding. Each signup is also kept here with the piece and the referrer.
   KIT_TAG_IDS   optional, comma separated Kit tag ids. Defaults to the two ALVEO tags.
   ADMIN_KEY     optional secret that unlocks the CSV download.
*/
const DEFAULT_TAGS = '26704383,26704384'; // source:alveo-waitlist, brand:alveo
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const clip = (v, n = 80) => String(v == null ? '' : v).replace(/[^\w .:/@+-]/g, '').slice(0, n);

export async function onRequestPost({ request, env }) {
  let d = {};
  try {
    const ct = request.headers.get('content-type') || '';
    d = ct.includes('json') ? await request.json() : Object.fromEntries(await request.formData());
  } catch (e) { return json({ ok: false, error: 'bad_request' }, 400); }

  if (d.company) return json({ ok: true }); // hidden field only bots fill in
  const email = String(d.email || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: 'invalid_email' }, 400);

  const interest = clip(d.interest), ref = clip(d.ref), src = clip(d.src);
  let saved = false;
  const problems = [];

  if (env.WAITLIST) {
    try {
      const key = 'w:' + email;
      const old = await env.WAITLIST.get(key, 'json');
      const pieces = new Set(old && old.interest ? old.interest.split(' ') : []);
      if (interest) pieces.add(interest);
      await env.WAITLIST.put(key, JSON.stringify({
        email,
        interest: [...pieces].join(' '),
        ref: (old && old.ref) || ref,
        src: (old && old.src) || src,
        country: (old && old.country) || (request.cf && request.cf.country) || '',
        ts: (old && old.ts) || new Date().toISOString()
      }));
      saved = true;
    } catch (e) { problems.push('kv'); }
  }

  if (env.KIT_API_KEY) {
    try {
      const headers = { 'content-type': 'application/json', 'X-Kit-Api-Key': env.KIT_API_KEY };
      const r = await fetch('https://api.kit.com/v4/subscribers', { method: 'POST', headers, body: JSON.stringify({ email_address: email }) });
      if (!r.ok) throw new Error('kit ' + r.status);
      const tags = String(env.KIT_TAG_IDS || DEFAULT_TAGS).split(',').map(s => s.trim()).filter(Boolean);
      await Promise.all(tags.map(id =>
        fetch('https://api.kit.com/v4/tags/' + id + '/subscribers', { method: 'POST', headers, body: JSON.stringify({ email_address: email }) })));
      saved = true;
    } catch (e) { problems.push('kit'); console.log('Kit signup failed', e && e.message); }
  }

  if (!saved) return json({ ok: false, error: problems.length ? 'store_failed' : 'not_configured' }, 503);
  return json({ ok: true });
}

export async function onRequestGet({ request, env }) {
  const key = new URL(request.url).searchParams.get('key');
  if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) return new Response('Not found', { status: 404 });
  if (!env.WAITLIST) return new Response('No KV store is bound.', { status: 503 });
  const rows = [['email', 'joined', 'pieces', 'ref', 'src', 'country']];
  let cursor;
  do {
    const page = await env.WAITLIST.list({ prefix: 'w:', cursor });
    const vals = await Promise.all(page.keys.map(k => env.WAITLIST.get(k.name, 'json')));
    for (const v of vals) if (v) rows.push([v.email, v.ts, v.interest, v.ref, v.src, v.country]);
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  const csv = rows.map(r => r.map(c => '"' + String(c || '').replace(/"/g, '""') + '"').join(',')).join('\n');
  return new Response(csv, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="alveo-waitlist.csv"', 'cache-control': 'no-store' } });
}
