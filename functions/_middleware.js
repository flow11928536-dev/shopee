// English site on its own subdomain: en.lojademoveismarilia.com.br
// Static export: this Cloudflare Pages Function does host routing,
// serves EN robots/sitemap/llms, and fixes <html lang> to en-US.
const EN_FILES = {
  "/robots.txt": "/en-robots.txt",
  "/sitemap.xml": "/en-sitemap.xml",
  "/llms.txt": "/en-llms.txt",
  "/llms-full.txt": "/en-llms.txt",
};
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isEnHost = url.hostname.startsWith("en.");
  const isEnPath = url.pathname === "/en" || url.pathname.startsWith("/en/");
  if (!isEnHost && !isEnPath) return context.next();
  if (isEnHost && EN_FILES[url.pathname]) {
    url.pathname = EN_FILES[url.pathname];
    return context.env.ASSETS.fetch(new Request(url, context.request));
  }
  if (isEnHost) {
    if (url.pathname === "/" || url.pathname === "/en" || url.pathname === "/en/") {
      url.pathname = "/en/cozy-home-furniture-finds";
    } else if (!url.pathname.startsWith("/en/") && !url.pathname.includes(".")) {
      url.pathname = `/en${url.pathname}`;
    } else if (url.pathname.includes(".")) {
      return context.next();
    }
  }
  const res = await context.env.ASSETS.fetch(new Request(url, context.request));
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;
  return new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("lang", "en-US"); } })
    .transform(res);
}
