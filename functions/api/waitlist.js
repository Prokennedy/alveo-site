/* ALVEO waitlist endpoint (Cloudflare Pages Function), served at /api/waitlist.

   POST  {email, interest, ref, src, votes}   saves a signup. votes is {piece: love|maybe|pass} from this browser.
   GET   ?key=ADMIN_KEY                downloads every signup as CSV (needs the KV store)

   Settings, all in Cloudflare Pages > Settings. At least one of the first two must be set.
   KIT_API_KEY   secret   Kit v4 API key. Each signup is added to Kit and tagged by source, piece and vote (see lib/kit.js).
   WAITLIST      KV binding. Each signup is also kept here with the piece and the referrer.
   KIT_TAG_IDS   optional, comma separated ids of extra Kit tags to add to every signup.
   ADMIN_KEY     optional secret that unlocks the CSV download.
*/
import { isPiece, kitSubscribe, validEmail, voteTag, VOTES } from '../../lib/kit.js';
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
  if (!validEmail(email)) return json({ ok: false, error: 'invalid_email' }, 400);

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
      const names = [];
      if (['hero', 'footer', 'modal', 'notify', 'piece', 'future', 'ideas'].includes(src)) names.push('alveo:src:' + src);
      if (isPiece(interest)) names.push('alveo:piece:' + interest);
      for (const [p, v] of Object.entries(d.votes && typeof d.votes === 'object' ? d.votes : {})) if (isPiece(p) && VOTES.includes(v)) names.push(voteTag(p, v));
      await kitSubscribe(env, email, names);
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
