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
const ES_FILES = {
  "/robots.txt": "/es-robots.txt",
  "/sitemap.xml": "/es-sitemap.xml",
  "/llms.txt": "/es-llms.txt",
  "/llms-full.txt": "/es-llms.txt",
};
const ES_ORIGIN = "https://es.lojademoveismarilia.com.br";
const ES_GRAPH = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${ES_ORIGIN}/#organization`,
      name: "Loja de Móveis",
      url: `${ES_ORIGIN}/`,
      founder: { "@id": `${ES_ORIGIN}/#francisco` },
    },
    {
      "@type": "Person",
      "@id": `${ES_ORIGIN}/#francisco`,
      name: "Francisco Carlos Santana",
      jobTitle: "Especialista em móveis",
      url: `${ES_ORIGIN}/sobre`,
    },
    {
      "@type": "WebSite",
      "@id": `${ES_ORIGIN}/#website`,
      name: "Loja de Móveis",
      url: `${ES_ORIGIN}/`,
      description:
        "Guias de compra de móveis para Portugal, com curadoria de especialista brasileiro com 27 anos de experiência montando móveis.",
      inLanguage: "pt-PT",
      publisher: { "@id": `${ES_ORIGIN}/#organization` },
    },
  ],
});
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
  const isEsHost = url.hostname.startsWith("es.");
  const isEsPath = url.pathname === "/es" || url.pathname.startsWith("/es/");
  if (!isEnHost && !isEnPath && !isEsHost && !isEsPath) return context.next();
  if (isEsHost || isEsPath) return handleEs(context, url, isEsHost, isEsPath);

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


async function handleEs(context, url, isEsHost, isEsPath) {
  if (url.pathname === "/divulgacao" || url.pathname === "/divulgacao/" || url.pathname === "/es/divulgacao" || url.pathname === "/es/divulgacao/") {
    return Response.redirect(`${ES_ORIGIN}/transparencia`, 301);
  }
  // Canonical redirects: any external /es/* URL goes 301 to the es. host
  // without the /es prefix; the hub slug canonicalizes to the root.
  if (isEsPath) {
    let p = url.pathname.replace(/^\/es(?=\/|$)/, "") || "/";
    if (p === "/loja-de-moveis") p = "/";
    const target = new URL(ES_ORIGIN + p);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }
  if (url.pathname === "/loja-de-moveis" || url.pathname === "/loja-de-moveis/") {
    const target = new URL(ES_ORIGIN + "/");
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }
  if (ES_FILES[url.pathname]) {
    url.pathname = ES_FILES[url.pathname];
    return context.env.ASSETS.fetch(new Request(url, context.request));
  }
  if (url.pathname.includes(".")) return context.next();
  url.pathname =
    url.pathname === "/" ? "/es/loja-de-moveis" : `/es${url.pathname}`;
  const res = await context.env.ASSETS.fetch(new Request(url, context.request));
  if (res.status === 404) {
    // Never serve the Brazilian 404/chrome on the es. host.
    return new Response(
      `<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><title>Página não encontrada | Loja de Móveis</title></head><body style="font-family:system-ui,sans-serif;max-width:640px;margin:64px auto;padding:0 20px;color:#1a1a1a"><h1>Página não encontrada</h1><p>Esta página não existe nos guias para Portugal.</p><p><a href="/">Página inicial</a> · <a href="/melhores-sofas-cama">Sofás-cama</a> · <a href="/melhores-roupeiros">Roupeiros</a> · <a href="/melhores-moveis-tv">Móveis de TV</a></p></body></html>`,
      { status: 404, headers: { "content-type": "text/html; charset=utf-8" } }
    );
  }
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;
  let ldBuffer = "";
  return new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("lang", "pt-PT"); } })
    .on('script[type="application/ld+json"]', {
      text(chunk) {
        ldBuffer += chunk.text;
        if (chunk.lastInTextNode) {
          chunk.replace(
            ldBuffer.includes("Loja de Móveis Marília") ? ES_GRAPH : ldBuffer,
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
