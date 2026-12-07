/* ALVEO feedback endpoint (Cloudflare Pages Function), served at /api/feedback.

   POST {type:'vote', piece, vote, note, vid, ref, email}   one vote per visitor per piece (a new vote replaces the old one).
                                                            With an email (someone already on the waitlist) the vote is also tagged in Kit.
   POST {type:'idea', text, kinds, wear, tone, email, vid, ref}   a "What would you like to see?" suggestion
   GET  ?key=ADMIN_KEY&type=tally   votes counted per piece, as CSV
   GET  ?key=ADMIN_KEY&type=votes   every vote and comment, as CSV
   GET  ?key=ADMIN_KEY&type=ideas   every suggestion, as CSV

   Uses the same KV binding as the waitlist (WAITLIST) and the same ADMIN_KEY secret.
   Votes are saved under v:<piece>:<visitor>, ideas under i:<time>:<random>.
*/
import { adminDenied } from '../../lib/admin.js';
import { isPiece, kitVote, validEmail } from '../../lib/kit.js';
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const id = (v, n = 60) => String(v == null ? '' : v).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, n);
const clip = (v, n = 80) => String(v == null ? '' : v).replace(/[^\w .:/@+,-]/g, '').slice(0, n);
const text = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, n);
const VOTES = ['love', 'maybe', 'pass'];

export async function onRequestPost({ request, env }) {
  let d = {};
  try { d = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_request' }, 400); }
  if (d.company) return json({ ok: true }); // hidden field only bots fill in
  if (!env.WAITLIST && !env.KIT_API_KEY) return json({ ok: false, error: 'not_configured' }, 503);

  const base = { ref: clip(d.ref), country: (request.cf && request.cf.country) || '', ts: new Date().toISOString() };
  const vid = id(d.vid, 40);
  try {
    if (d.type === 'vote') {
      const piece = id(d.piece), vote = String(d.vote || '');
      if (!isPiece(piece) || !vid || !VOTES.includes(vote)) return json({ ok: false, error: 'bad_request' }, 400);
      let email = String(d.email || '').trim().toLowerCase();
      if (!validEmail(email)) email = '';
      let saved = false;
      if (env.WAITLIST) {
        const key = 'v:' + piece + ':' + vid;
        const old = await env.WAITLIST.get(key, 'json');
        const note = text(d.note, 600) || (old && old.note) || '';
        await env.WAITLIST.put(key, JSON.stringify({ ...base, piece, vote, note, vid, email: email || (old && old.email) || '' }));
        saved = true;
      }
      if (email && env.KIT_API_KEY) {
        try { await kitVote(env, email, piece, vote); saved = true; } catch (e) { console.log('Kit vote failed', e && e.message); }
      }
      return saved ? json({ ok: true }) : json({ ok: false, error: 'not_configured' }, 503);
    }
    if (d.type === 'idea') {
      if (!env.WAITLIST) return json({ ok: false, error: 'not_configured' }, 503);
      const body = text(d.text, 2000);
      if (body.length < 3) return json({ ok: false, error: 'empty' }, 400);
      let email = String(d.email || '').trim().toLowerCase();
      if (!validEmail(email)) email = '';
      const key = 'i:' + base.ts + ':' + Math.random().toString(36).slice(2, 8);
      await env.WAITLIST.put(key, JSON.stringify({ ...base, text: body, kinds: clip(d.kinds, 120), wear: clip(d.wear, 120), tone: clip(d.tone, 40), email, vid }));
      return json({ ok: true });
    }
  } catch (e) { console.log('Feedback save failed', e && e.message); return json({ ok: false, error: 'store_failed' }, 503); }
  return json({ ok: false, error: 'bad_request' }, 400);
}

async function all(env, prefix) {
  const out = [];
  let cursor;
  do {
    const page = await env.WAITLIST.list({ prefix, cursor });
    const vals = await Promise.all(page.keys.map(k => env.WAITLIST.get(k.name, 'json')));
    for (const v of vals) if (v) out.push(v);
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return out;
}
// Quote every cell, and defuse cells a spreadsheet would run as a formula.
const cell = c => { let s = String(c == null ? '' : c); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };

export async function onRequestGet({ request, env }) {
  const q = new URL(request.url).searchParams;
  const denied = adminDenied(request, env);
  if (denied) return denied;
  if (!env.WAITLIST) return new Response('No KV store is bound.', { status: 503 });
  const type = q.get('type') || q.get('amp;type') || 'tally'; // amp;type: a link copied with &amp; in it
  let rows;
  if (type === 'ideas') {
    rows = [['when', 'suggestion', 'about', 'would_wear', 'tone', 'email', 'ref', 'country']];
    for (const v of await all(env, 'i:')) rows.push([v.ts, v.text, v.kinds, v.wear, v.tone, v.email, v.ref, v.country]);
  } else {
    const votes = await all(env, 'v:');
    if (type === 'votes') {
      rows = [['when', 'piece', 'vote', 'comment', 'email', 'ref', 'country', 'visitor']];
      for (const v of votes) rows.push([v.ts, v.piece, v.vote, v.note, v.email, v.ref, v.country, v.vid]);
    } else {
      const t = {};
      for (const v of votes) { const r = t[v.piece] || (t[v.piece] = { love: 0, maybe: 0, pass: 0, notes: 0 }); if (r[v.vote] != null) r[v.vote]++; if (v.note) r.notes++; }
      rows = [['piece', 'love', 'maybe', 'pass', 'total', 'comments']];
      for (const p of Object.keys(t).sort((a, b) => t[b].love - t[a].love)) rows.push([p, t[p].love, t[p].maybe, t[p].pass, t[p].love + t[p].maybe + t[p].pass, t[p].notes]);
    }
  }
  return new Response(rows.map(r => r.map(cell).join(',')).join('\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="alveo-' + (['ideas', 'votes'].includes(type) ? type : 'tally') + '.csv"', 'cache-control': 'no-store' } });
}
