/* Kit (kit.com) helpers shared by the waitlist and feedback functions.
   Every ALVEO signup is added to Kit and tagged so the list can be segmented:
     alveo:waitlist                           every signup
     alveo:src:<where>                        which form: hero, footer, modal, notify, piece, future, ideas
     alveo:piece:<slug>                       each piece the person asked to be notified about
     alveo:vote:<slug>:<love|maybe|pass>      each vote, once the person has given an email
   Tags are created in Kit the first time they are needed. Their ids are remembered in KV when it is bound. */
import '../products.js'; // the piece list, so only real pieces become tags
const API = 'https://api.kit.com/v4';
const PIECES = new Set((globalThis.ALVEO.products || []).concat(globalThis.ALVEO.future || []).map(p => p.slug));
export const isPiece = s => PIECES.has(s);
const BASE_TAG = 'alveo:waitlist';
export const VOTES = ['love', 'maybe', 'pass'];
export const slug = (v, n = 60) => String(v == null ? '' : v).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, n);
export const validEmail = e => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export const voteTag = (piece, vote) => 'alveo:vote:' + piece + ':' + vote;

const headers = env => ({ 'content-type': 'application/json', 'X-Kit-Api-Key': env.KIT_API_KEY });
const call = (env, method, path, body) => fetch(API + path, { method, headers: headers(env), body: JSON.stringify(body) });

async function tagId(env, name, create = true) {
  const key = 't:' + name;
  if (env.WAITLIST) { try { const hit = await env.WAITLIST.get(key); if (hit) return hit; } catch (e) {} }
  if (!create) return null;
  const r = await call(env, 'POST', '/tags', { name }); // returns the existing tag if the name is taken
  if (!r.ok) throw new Error('kit tag ' + r.status);
  const id = String(((await r.json()).tag || {}).id || '');
  if (!id) throw new Error('kit tag id');
  if (env.WAITLIST) { try { await env.WAITLIST.put(key, id); } catch (e) {} }
  return id;
}

/* Add the email to Kit and apply alveo:waitlist plus the named tags (and any ids in the optional KIT_TAG_IDS). Throws if the subscriber call fails. */
export async function kitSubscribe(env, email, names = []) {
  const r = await call(env, 'POST', '/subscribers', { email_address: email });
  if (!r.ok) throw new Error('kit ' + r.status);
  const ids = String(env.KIT_TAG_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
  const named = await Promise.all([BASE_TAG].concat(names).map(n => tagId(env, n).catch(() => null)));
  await Promise.all(ids.concat(named.filter(Boolean)).map(id => call(env, 'POST', '/tags/' + id + '/subscribers', { email_address: email })));
}

/* Tag one vote and take off the person's earlier vote on the same piece, if any. */
export async function kitVote(env, email, piece, vote) {
  await kitSubscribe(env, email, [voteTag(piece, vote)]);
  await Promise.all(VOTES.filter(v => v !== vote).map(async v => {
    const id = await tagId(env, voteTag(piece, v), false).catch(() => null);
    if (id) await call(env, 'DELETE', '/tags/' + id + '/subscribers', { email_address: email }).catch(() => null);
  }));
}
