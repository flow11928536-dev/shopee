import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/products";

// ============================================================
// CORREÇÃO: canonical removido — página 404 não deve ter
// canonical apontando para /404. Sem canonical, o Google
// entende que é uma página sem indexação (robots: noindex).
// ============================================================
export const metadata: Metadata = {
  title: "404 - Página não encontrada | Móveis Marília SP",
  description:
    "Página não encontrada em Móveis Marília. Volte para a loja de Móveis em Marília SP e encontre sofás, cozinhas planejadas e home office com frete grátis.",
  robots: {
    index: false,
    follow: true,
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    title: "404 - Página não encontrada | Móveis Marília SP",
    description:
      "Página não encontrada. Volte para a loja de Móveis em Marília SP e encontre sofás, cozinhas planejadas e home office com frete grátis.",
    url: `${SITE.url}/404`,
    siteName: SITE.name,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: `${SITE.url}/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png`,
        secureUrl: `${SITE.url}/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png`,
        width: 512,
        height: 512,
        alt: "Móveis Marília - Loja de Móveis em Marília SP",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "404 - Página não encontrada | Móveis Marília SP",
    description:
      "Página não encontrada. Volte para a loja de Móveis em Marília SP e encontre ofertas exclusivas.",
    images: [`${SITE.url}/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png`],
  },
  other: {
    "geo.region": "BR-SP",
    "geo.placename": "Marília",
  },
};

export default function NotFound() {
  /* O schema JSON-LD foi removido: páginas 404 não devem ser elegíveis para resultados enriquecidos.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/404#webpage`,
    url: `${SITE.url}/404`,
    name: "Página não encontrada - Móveis Marília",
    description:
      "Página não encontrada. Volte para a loja de Móveis em Marília SP e encontre sofás, cozinhas planejadas e home office com frete grátis.",
    inLanguage: "pt-BR",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.url}/404`,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: SITE.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Página não encontrada",
          item: `${SITE.url}/404`,
        },
      ],
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "p"],
      xpath: ["/html/head/title"],
    },
  };
  */

  return (
    <>

      <div className="site-container flex min-h-[65vh] max-w-2xl flex-col items-center justify-center py-20 text-center">
        {/*
          CORREÇÃO: <meta httpEquiv="status" content="404" /> removido.
          Esta tag não define o status HTTP real — é ignorada por todos os
          servidores e bots. O status 404 real é controlado pelo Cloudflare
          Pages (ver arquivo public/_redirects).
        */}

        <p className="font-serif text-8xl font-medium tracking-[-0.08em] text-[#e66f51]" aria-hidden="true">
          404
        </p>
        <h1 className="section-title mt-4 text-3xl">
          Página não encontrada
        </h1>
        <p className="section-copy mt-3">
          O produto ou guia que você procura pode ter saído de linha ou mudado de endereço.
        </p>

        {/* Links úteis para navegação */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            prefetch={false}
            className="rounded-full bg-[#e66f51] px-6 py-3 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-[#b84b34]"
            aria-label="Voltar para a página inicial da Móveis Marília"
          >
            Voltar ao início
          </Link>
          <Link
            href="/guias"
            prefetch={false}
            className="rounded-full border border-[#e5eaed] bg-white px-6 py-3 text-sm font-extrabold text-[#34414d] transition-all hover:border-[#e66f51]"
            aria-label="Ver guias de compra de Móveis em Marília"
          >
            Ver guias
          </Link>
          <Link
            href="/contato"
            prefetch={false}
            className="rounded-full border border-[#e5eaed] bg-white px-6 py-3 text-sm font-extrabold text-[#34414d] transition-all hover:border-[#e66f51]"
            aria-label="Entrar em contato com a Móveis Marília"
          >
            Fale conosco
          </Link>
        </div>

        {/* Sugestões de busca para AEO/GEO */}
        <div className="mt-10 w-full border-t border-[#e5eaed] pt-6">
          <p className="eyebrow">
            Você pode estar procurando por:
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Link
              href="/categoria/sofas"
              className="rounded-full border border-[#e5eaed] bg-white px-3 py-1.5 text-xs font-bold text-[#34414d] transition-colors hover:border-[#e66f51]"
            >
              Sofás em Marília
            </Link>
            <Link
              href="/categoria/cozinhas"
              className="rounded-full border border-[#e5eaed] bg-white px-3 py-1.5 text-xs font-bold text-[#34414d] transition-colors hover:border-[#e66f51]"
            >
              Cozinhas Planejadas
            </Link>
            <Link
              href="/categoria/guarda-roupas"
              className="rounded-full border border-[#e5eaed] bg-white px-3 py-1.5 text-xs font-bold text-[#34414d] transition-colors hover:border-[#e66f51]"
            >
              Guarda-roupas
            </Link>
            <Link
              href="/moveis-para-estudantes"
              className="rounded-full border border-[#e5eaed] bg-white px-3 py-1.5 text-xs font-bold text-[#34414d] transition-colors hover:border-[#e66f51]"
            >
              Móveis para Estudantes
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
