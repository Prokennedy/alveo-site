/* Checks the admin key for the downloads. The key can come in the x-admin-key header (the /admin page
   does this, so any characters work) or as ?key= in the link. Spaces around either side are ignored.
   Returns null when the key is right, or the Response to send back. */
export function adminDenied(request, env) {
  const want = String(env.ADMIN_KEY || '').trim();
  const header = request.headers.get('x-admin-key');
  const got = String(header != null ? header : new URL(request.url).searchParams.get('key') || '').trim();
  const say = (msg, status) => new Response(msg, { status, headers: { 'cache-control': 'no-store' } });
  if (header == null) return want && got === want ? null : say('Not found', 404); // plain links give nothing away
  if (!want) return say('ADMIN_KEY is not set for this deployment. Add it in Cloudflare Pages > Settings > Variables and Secrets (Production), then redeploy.', 503);
  if (got !== want) return say('That key does not match ADMIN_KEY.', 401);
  return null;
}
