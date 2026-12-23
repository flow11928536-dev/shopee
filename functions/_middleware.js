// English site on its own subdomain: en.lojademoveismarilia.com.br
// Static export: this Cloudflare Pages Function does host routing,
// canonical redirects, serves EN robots/sitemap/llms, fixes <html lang>
// to en-US, and swaps the Portuguese global JSON-LD graph for the
// English one on EN pages.
const EN_FILES = {
  "/robots.txt": "/en-robots.txt",
  "/sitemap.xml": "/en-sitemap.xml",
  "/llms.txt": "/en-llms.txt",
  "/llms-full.txt": "/en-llms.txt",
};
const EN_ORIGIN = "https://en.lojademoveismarilia.com.br";
const EN_GRAPH = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${EN_ORIGIN}/#organization`,
      name: "Cozy Home Furniture Finds",
      url: `${EN_ORIGIN}/`,
      founder: { "@type": "Person", name: "Francisco Carlos Santana" },
    },
    {
      "@type": "WebSite",
      "@id": `${EN_ORIGIN}/#website`,
      name: "Cozy Home Furniture Finds",
      url: `${EN_ORIGIN}/`,
      description:
        "Furniture buying guides for real homes, curated by a Brazilian furniture specialist with 27 years of experience assembling furniture.",
      inLanguage: "en-US",
      publisher: { "@id": `${EN_ORIGIN}/#organization` },
    },
  ],
});

function canonicalPath(pathname) {
  // /en/cozy-home-furniture-finds is the hub; its canonical URL is /
  let p = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  if (p === "/cozy-home-furniture-finds") p = "/";
  return p;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isEnHost = url.hostname.startsWith("en.");
  const isEnPath = url.pathname === "/en" || url.pathname.startsWith("/en/");
  if (!isEnHost && !isEnPath) return context.next();

  // Canonical redirects: any external /en/* URL (on either host) goes
  // 301 to the canonical URL on the en. host without the /en prefix.
  // Hub duplicate: /cozy-home-furniture-finds on the en. host is the
  // same page as / — 301 to the canonical root.
  if (isEnHost && (url.pathname === "/cozy-home-furniture-finds" || url.pathname === "/cozy-home-furniture-finds/")) {
    const target = new URL(EN_ORIGIN + "/");
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }
  if (isEnPath) {
    const target = new URL(EN_ORIGIN + canonicalPath(url.pathname));
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }

  if (EN_FILES[url.pathname]) {
    url.pathname = EN_FILES[url.pathname];
    return context.env.ASSETS.fetch(new Request(url, context.request));
  }
  if (url.pathname.includes(".")) return context.next();

  // Internal rewrite only: canonical path -> static /en/* asset.
  url.pathname =
    url.pathname === "/"
      ? "/en/cozy-home-furniture-finds"
      : `/en${url.pathname}`;
  const res = await context.env.ASSETS.fetch(new Request(url, context.request));
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;

  let ldBuffer = "";
  return new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("lang", "en-US"); } })
    .on('link[rel="canonical"]', {
      element(el) {
        if (el.getAttribute("href") === EN_ORIGIN) {
          el.setAttribute("href", `${EN_ORIGIN}/`);
        }
      },
    })
    .on('script[type="application/ld+json"]', {
      text(chunk) {
        ldBuffer += chunk.text;
        if (chunk.lastInTextNode) {
          // Replace only the Portuguese global graph from the root layout.
          chunk.replace(
            ldBuffer.includes("Loja de Móveis Marília") ? EN_GRAPH : ldBuffer,
            { html: true }
          );
          ldBuffer = "";
        } else {
          chunk.remove();
        }
      },
    })
    .transform(res);
}
