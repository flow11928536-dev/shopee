// English site on its own subdomain: en.lojademoveismarilia.com.br
// The site is a static export, so Next.js middleware does not run in
// production; this Cloudflare Pages Function does the host routing.
// Subdomain root -> English hub; clean paths -> /en/* pages.
// The Portuguese site on the main domain is untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (!url.hostname.startsWith("en.")) {
    return context.next();
  }
  if (url.pathname === "/" || url.pathname === "/en" || url.pathname === "/en/") {
    url.pathname = "/en/cozy-home-furniture-finds";
  } else if (
    !url.pathname.startsWith("/en/") &&
    !url.pathname.includes(".")
  ) {
    url.pathname = `/en${url.pathname}`;
  } else {
    return context.next();
  }
  return context.env.ASSETS.fetch(new Request(url, context.request));
}
