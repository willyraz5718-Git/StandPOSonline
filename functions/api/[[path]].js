// Proxy Cloudflare Pages : transmet les appels /api/* au backend Render.
// Nécessaire car Cloudflare Pages ne peut pas proxifier un domaine externe via _redirects.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = `https://standpos-multi.onrender.com${url.pathname}${url.search}`;

  const headers = new Headers(context.request.headers);
  headers.delete("host");

  const init = {
    method: context.request.method,
    headers,
    redirect: "manual",
  };

  if (!["GET", "HEAD"].includes(context.request.method)) {
    init.body = context.request.body;
  }

  return fetch(target, init);
}
