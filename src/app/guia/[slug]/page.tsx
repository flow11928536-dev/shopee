import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getGuide, getAllGuidesMeta } from "@/data/guides";
import { getProductBySlug, getProductsByCategory, SITE } from "@/data/products";
import type { GuideBlock } from "@/types";
import ProductGrid from "@/components/ProductGrid";
import FranciscoBadge from "@/components/FranciscoBadge";

interface Props {
  params: Promise<{ slug: string }>;
}

interface RelatedGuide {
  slug: string;
  h1: string;
  description?: string;
  intro?: string;
}

const GUIDE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "por-que-moveis-estalam": {
    title: "Guarda-roupa estalando à noite: causas e solução",
    description: "Guarda-roupa ou móvel estalando de madrugada? Resposta direta: dilatação, montagem frouxa ou umidade, como parar o estalo e quando chamar um montador.",
  },
  "guarda-roupa-casal-mdf-ou-mdp": {
    title: "Guarda-roupa MDF ou MDP: qual dura mais?",
    description: "MDF ou MDP no guarda-roupa de casal: resistência, umidade, ferragens e custo comparados por quem montou móveis por 27 anos.",
  },
  "sofa-retratil-vale-a-pena": {
    title: "Sofá retrátil vale a pena? Prós e contras",
    description: "Sofá retrátil, reclinável ou de canto: espaço com o assento aberto, espuma, mecanismo e durabilidade comparados antes de você comprar o seu.",
  },
  "moveis-cozinha-pequena": {
    title: "Móveis para cozinha pequena: guia de compra",
    description: "Como medir, aproveitar a vertical e escolher cozinha compacta ou modulada conferindo tampo, cuba, esquadro da parede e ferragens antes de comprar.",
  },
  "colchao-cama-box-densidade": {
    title: "Colchão e cama box: densidade e base certas",
    description: "Densidade da espuma por faixa de peso, base box, baú e altura do conjunto: o que conferir para não errar no colchão e na cama box.",
  },
  "melhores-lojas-moveis-online": {
    title: "Onde comprar móveis online com segurança",
    description: "Marketplace ou loja própria: troca, frete, custo total com montagem e sinais de alerta para comprar móveis online sem dor de cabeça.",
  },
  "mdf-vs-mdp-diferenca": {
    title: "MDF ou MDP: qual é melhor para móveis?",
    description: "Diferença real entre MDF e MDP em resistência, umidade, acabamento e preço, explicada por quem montou móveis por 27 anos em Marília-SP.",
  },
  "moveis-shopee-sao-bons": {
    title: "Móveis da Shopee são bons? Veredito e riscos",
    description: "Móvel da Shopee é bom mesmo? Veredito em uma frase, riscos de material, montagem, frete e devolução, e quando comprar local sai mais barato no custo final.",
  },
  "como-restaurar-moveis-madeira": {
    title: "Como restaurar móveis de madeira sem estragar",
    description: "Restaurar móvel de madeira em casa: limpeza, lixa, massa, verniz e os erros que mancham a peça, explicados por quem montou móveis por 27 anos.",
  },
  "sofa-9-lugares": {
    title: "Sofá 9 lugares: medidas e para quem serve",
    description: "Sofá de 9 lugares cabe na sua sala? Veja medidas reais, formato em U ou canto, passagem na porta e o que conferir antes de comprar.",
  },
};


// Resposta direta no topo dos guias com mais impressão e pouco clique
// (Search Console 01/01/2027): responder a pergunta do cliente antes
// dos concorrentes, sem inventar preço, teste ou estatística.
const DIRECT_ANSWERS: Record<string, { heading: string; answer: string; bullets: string[] }> = {
  "por-que-moveis-estalam": {
    heading: "Resposta direta: por que o guarda-roupa estala à noite?",
    answer:
      "Na maioria dos casos é dilatação e contração da madeira e do MDF com a queda de temperatura da madrugada, somada ao silêncio da casa. Móvel novo estala mais nos primeiros meses, enquanto se acomoda. Não é cupim: cupim come em silêncio e deixa pó fino e madeira oca.",
    bullets: [
      "É normal se o estalo é ocasional, à noite, sem porta empenando nem gaveta travando.",
      "É sinal de problema se estala durante o dia ao usar, balança, ou tem tábua soltando: confira aperto, nivelamento no piso e umidade na parede.",
      "Para reduzir hoje: reaperte ferragens sem espanar a chapa, nivele o móvel e mantenha a umidade do ambiente estável.",
      "Chame um montador ou troque a peça se houver empeno, inchamento por umidade ou estrutura cedendo.",
    ],
  },
  "moveis-shopee-sao-bons": {
    heading: "Resposta direta: móvel da Shopee é bom mesmo?",
    answer:
      "Depende do vendedor, não da plataforma: a Shopee é marketplace, então o mesmo modelo pode vir de loja séria ou de anúncio fraco. Com vendedor bem avaliado, material conferido e frete somado, costuma valer a pena; sem esse filtro, o barato sai caro na montagem e na troca.",
    bullets: [
      "Confira vendedor, nota, fotos reais de compradores e avaliações negativas antes do preço.",
      "Some o custo final: produto + frete + montagem. É esse número que compara com a loja local.",
      "Confira material e espessura da chapa, medidas da caixa e política de devolução do anúncio.",
      "Comprar local em Marília vence quando frete, prazo e montagem apagam a diferença de preço.",
    ],
  },
  "mdf-vs-mdp-diferenca": {
    heading: "Resposta direta: MDF ou MDP, qual é melhor?",
    answer:
      "Nenhum dos dois vence em tudo. MDF tem miolo uniforme, aceita usinagem, friso e pintura e segura parafuso com mais firmeza. MDP é feito de partículas, costuma custar menos e funciona bem em peça reta, como lateral e prateleira. O que decide a durabilidade é o conjunto: espessura da chapa, borda bem vedada, ferragem e montagem nivelada.",
    bullets: [
      "Porta com detalhe, ripado ou pintura: MDF leva vantagem pelo acabamento.",
      "Peça reta e orçamento apertado: MDP bem especificado resolve sem pagar a mais.",
      "Cozinha e área úmida: vedação da borda importa mais que o nome da chapa.",
      "Confira o material por parte do móvel: estrutura, portas e gavetas podem ser diferentes no mesmo produto.",
    ],
  },
  "melhores-cozinhas-moduladas-baratas": {
    heading: "Resposta direta: como achar cozinha modulada barata sem cair em armadilha?",
    answer:
      "Compare o custo total, não o preço da foto: módulos mais tampo, cuba, frete e montagem quando forem à parte. Cozinha barata boa é a que fecha com a sua parede, com o ponto de água e com o que está incluso declarado no anúncio. Sem medida da parede e lista de itens inclusos, o menor preço costuma ser o que falta peça.",
    bullets: [
      "Meça a parede em três alturas e marque água, esgoto e tomadas antes de comparar.",
      "Confira na descrição se tampo, cuba e ferragens acompanham ou são vendidos à parte.",
      "Some frete e montagem ao preço do conjunto para comparar modelos de verdade.",
      "Borda vedada e pés que afastam do piso molhado protegem o móvel da umidade.",
    ],
  },
  "como-escolher-guarda-roupa-ideal": {
    heading: "Resposta direta: como escolher o guarda-roupa ideal?",
    answer:
      "Comece pela medida, não pelo número de portas: largura e altura da parede, profundidade útil para cabides e espaço livre na frente para abrir as portas com a cama no lugar. Porta de correr economiza espaço de abertura; porta de abrir mostra o interior inteiro. Depois confira divisão interna, corrediça das gavetas e o caminho de entrega até o quarto.",
    bullets: [
      "Marque no chão a área do móvel e teste a abertura das portas antes de comprar.",
      "Profundidade curta amassa cabide: confira a medida útil declarada na ficha.",
      "Divisão interna precisa acompanhar o que você guarda: cabideiro, prateleira e gaveta.",
      "Caixa maior que a porta, a escada ou o elevador é problema antes da montagem.",
    ],
  },
};

// Checklist do montador e data de revisão dos guias dinheiro revisados em
// 01/01/2027. Data só onde houve revisão real nesta rodada.
const GUIDE_CHECKLISTS: Record<string, { title: string; items: string[] }> = {
  "mdf-vs-mdp-diferenca": {
    title: "Checklist do montador: MDF e MDP sem erro",
    items: [
      "O anúncio declara o material por parte do móvel ou só diz madeira?",
      "Qual é a espessura das chapas nas prateleiras longas e nas laterais?",
      "A fita de borda está bem colada, principalmente perto de pia e piso?",
      "Ferragens e parafusos são compatíveis com a chapa, sem espanar na montagem?",
      "Para quem não serve: quem espera acabamento usinado pagando preço de peça reta, ou quem vai molhar a borda todo dia sem vedação.",
    ],
  },
  "melhores-cozinhas-moduladas-baratas": {
    title: "Checklist do montador: cozinha modulada barata",
    items: [
      "Parede medida em três alturas, com água, esgoto e tomadas marcados.",
      "Lista de itens inclusos conferida: módulos, tampo, cuba e ferragens.",
      "Folga para abrir portas e gavetas sem bater em geladeira, fogão ou parede.",
      "Custo total somado com frete e montagem, sem confiar em preço antigo.",
      "Para quem não serve: parede muito fora de esquadro ou ponto hidráulico longe do módulo de pia sem adaptação prevista.",
    ],
  },
  "como-escolher-guarda-roupa-ideal": {
    title: "Checklist do montador: guarda-roupa ideal",
    items: [
      "Parede, altura livre e área de abertura das portas medidas com a cama no lugar.",
      "Profundidade útil para cabides conferida na ficha do anúncio.",
      "Corrediça das gavetas, dobradiças ou trilho da porta de correr declarados.",
      "Caminho de entrega medido: porta, corredor, escada e elevador.",
      "Para quem não serve: quarto onde a caixa maior não entra ou onde a porta aberta trava a circulação toda vez.",
    ],
  },
};

const GUIDE_UPDATED: Record<string, string> = {
  "mdf-vs-mdp-diferenca": "2027-01-01",
  "melhores-cozinhas-moduladas-baratas": "2027-01-01",
  "como-escolher-guarda-roupa-ideal": "2027-01-01",
};

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function generateStaticParams() {
  return getAllGuidesMeta().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const path = `/guia/${guide.slug}`;
  // Os guias não têm data de publicação/revisão nos dados: não inventar.
  // TODO(dono): registrar datePublished/dateModified reais por guia em src/data/guides.ts.
  const seoOverride = GUIDE_SEO_OVERRIDES[slug];
  const baseTitle = seoOverride?.title || guide.seoTitle;
  const optimizedTitle = baseTitle.length > 60
    ? `${baseTitle.substring(0, 57).replace(/\s+\S*$/, "").replace(/[\s\-–—,;:]+$/, "")}...`
    : baseTitle.replace(/[\s\-–—,;:]+$/, "");

  const baseDescription = seoOverride?.description || guide.seoDescription;
  const optimizedDescription = baseDescription.length > 155
    ? `${baseDescription.substring(0, 152).trimEnd()}...`
    : baseDescription;

  return {
    title: optimizedTitle,
    description: optimizedDescription,
    keywords: (guide as unknown as Record<string, unknown>).keywords as string || guide.keyword,
    alternates: {
      canonical: `${SITE.url}${path}`,
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: optimizedTitle,
      description: optimizedDescription,
      url: `${SITE.url}${path}`,
      type: "article",
      authors: ["Francisco Carlos Santana"],
      siteName: SITE.name,
      locale: "pt_BR",
      images: [
        {
          url: guide.heroImage,
          secureUrl: guide.heroImage,
          width: 1200,
          height: 627,
          alt: guide.h1,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: optimizedTitle,
      description: optimizedDescription,
      images: [guide.heroImage],
      creator: "@moveisbrasil",
      site: "@moveisbrasil",
    },
    other: {
      "article:author": "Francisco Carlos Santana",
      "article:section": guide.keyword || "Móveis",
    },
  };
}

function Breadcrumbs({ keyword }: { keyword: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="transition-colors hover:text-stone-900 hover:underline underline-offset-4">
            Início
          </Link>
        </li>
        <li aria-hidden="true" className="select-none">/</li>
        <li>
          <Link href="/guias" className="transition-colors hover:text-stone-900 hover:underline underline-offset-4">
            Guias
          </Link>
        </li>
        <li aria-hidden="true" className="select-none">/</li>
        <li className="font-medium text-stone-700 truncate max-w-xs sm:max-w-xs" aria-current="page">
          {keyword}
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents({ blocks }: { blocks: GuideBlock[] }) {
  const headings = blocks
   .filter((b) => b.type === "text" && b.heading)
   .map((b) => ({
      id: slugifyHeading((b as Extract<GuideBlock, { type: "text" }>).heading!),
      text: (b as Extract<GuideBlock, { type: "text" }>).heading!,
      level: (b as Extract<GuideBlock, { type: "text" }>).level || 2,
    }));

  if (headings.length < 2) return null;

  return (
    <nav aria-labelledby="toc-heading" className="rounded-2xl border border-stone-200 bg-stone-50/50 p-5">
      <h2 id="toc-heading" className="text-sm font-semibold uppercase tracking-wider text-stone-500">
        Neste guia
      </h2>
      <ul className="mt-3 space-y-1.5">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3? "ml-3" : ""}>
            <a
              href={`#${h.id}`}
              className="text-sm text-stone-600 transition-colors hover:text-stone-900 hover:underline underline-offset-4"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function TextBlock({ block }: { block: Extract<GuideBlock, { type: "text" }> }) {
  const Heading = block.level === 3? "h3" : "h2";
  const headingId = block.heading ? slugifyHeading(block.heading) : undefined;

  return (
    <div className="space-y-4">
      {block.heading && (
        <Heading
          id={headingId}
          className={
            block.level === 3
             ? "text-xl font-semibold tracking-tight text-stone-900 scroll-mt-24"
              : "text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl scroll-mt-24"
          }
        >
          {block.heading}
        </Heading>
      )}
      {block.paragraphs?.map((p, i) => (
        <p key={i} className="text-base leading-relaxed text-stone-700">
          {p}
        </p>
      ))}
      {block.bullets && (
        <ul className="space-y-2.5" role="list">
          {block.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-stone-700">
              <span
                className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-stone-900"
                aria-hidden="true"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {block.table && (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm" role="table" aria-label={block.heading || "Tabela comparativa"}>
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-stone-900 text-white">
              <tr>
                {block.table.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-semibold first:rounded-tl-2xl last:rounded-tr-2xl">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 bg-white">
              {block.table.rows.map((row, ri) => (
                <tr key={ri} className="transition-colors hover:bg-stone-50">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-3 ${
                        ci === 0? "font-medium text-stone-800" : "text-stone-600"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Callout({ block }: { block: Extract<GuideBlock, { type: "callout" }> }) {
  const isDica = block.variant === "dica";
  return (
    <aside
      className={`rounded-2xl border-l-4 p-5 shadow-sm ${
        isDica? "border-emerald-500 bg-emerald-50/80" : "border-amber-500 bg-amber-50/80"
      }`}
      role={isDica? "note" : "alert"}
    >
      <p className={`font-semibold ${isDica? "text-emerald-800" : "text-amber-800"}`}>
        {isDica? "💡 " : "⚠ "}{block.title}
      </p>
      <p
        className={`mt-1.5 text-sm leading-relaxed ${
          isDica? "text-emerald-900/80" : "text-amber-900/80"
        }`}
      >
        {block.text}
      </p>
    </aside>
  );
}

function VideoBlock({ block }: { block: Extract<GuideBlock, { type: "video" }> }) {
  let embedUrl = block.videoUrl;
  if (block.videoUrl.includes("watch?v=")) {
    const videoId = block.videoUrl.split("watch?v=")[1]?.split("&")[0];
    embedUrl = `https://www.youtube.com/embed/${videoId}`;
  } else if (block.videoUrl.includes("youtu.be/")) {
    const videoId = block.videoUrl.split("youtu.be/")[1]?.split("?")[0];
    embedUrl = `https://www.youtube.com/embed/${videoId}`;
  }

  return (
    <div className="space-y-3">
      {block.title && (
        <h3 className="text-xl font-semibold tracking-tight text-stone-900">{block.title}</h3>
      )}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-stone-200 shadow-sm">
        <iframe
          src={embedUrl}
          title={block.title || "Vídeo explicativo do guia"}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const ctaProduct = getProductBySlug(guide.ctaSlug);
  const relatedGuides: RelatedGuide[] = getAllGuidesMeta()
    .filter((related) => related.slug !== guide.slug)
    .sort((a, b) => Number(b.cluster === guide.cluster) - Number(a.cluster === guide.cluster))
    .slice(0, 3)
    .map((related) => getGuide(related.slug))
    .filter((related): related is NonNullable<ReturnType<typeof getGuide>> => Boolean(related))
    .map((related) => ({
      slug: related.slug,
      h1: related.h1,
      description: related.seoDescription,
      intro: related.intro,
    }));
  const path = `/guia/${guide.slug}`;

  const mainKeyword = guide.keyword || "Móveis";

  const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${SITE.url}${path}/#article`,
      headline: guide.h1,
      description: guide.seoDescription,
      image: {
        "@type": "ImageObject",
        url: guide.heroImage,
        width: 1200,
        height: 627,
        caption: guide.h1,
      },
      url: `${SITE.url}${path}`,
      inLanguage: "pt-BR",
        author: {
      "@type": "Person",
      "@id": `${SITE.url}/sobre/#person`,
      name: "Francisco Carlos Santana",
      url: `${SITE.url}/sobre/#person`
         },
      ...(GUIDE_UPDATED[slug] ? { dateModified: GUIDE_UPDATED[slug] } : {}),
      publisher: {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png`,
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${SITE.url}${path}`,
      },
      isPartOf: {
        "@id": `${SITE.url}/#website`,
      },
      about: {
        "@type": "Thing",
        name: guide.keyword || guide.h1,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".speakable-summary"],
      },
      wordCount: guide.blocks
       ? guide.blocks.reduce((count, block) => {
            if (block.type === "text") {
              const text = [
                block.heading || "",
               ...(block.paragraphs || []),
               ...(block.bullets || []),
              ].join(" ");
              return count + text.split(" ").length;
            }
            return count;
          }, 0)
        : 0,
    };

  const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Guias de Compra", item: `${SITE.url}/guias` },
        { "@type": "ListItem", position: 3, name: guide.keyword, item: `${SITE.url}${path}` },
      ],
    };

  const faqSchema = guide.faq && guide.faq.length > 0? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE.url}${path}/#faq`,
      mainEntity: guide.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    } : null;

  const jsonLd = faqSchema? [articleSchema, breadcrumbSchema, faqSchema] : [articleSchema, breadcrumbSchema];

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}

      <header className="relative overflow-hidden border-b border-stone-200">
        <div className="absolute inset-0">
          <Image
            src={guide.heroImage}
            alt={guide.heroAlt || guide.h1}
            width={1600}
            height={900}
            className="h-full w-full object-cover"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/65 to-stone-900/40" />
        </div>
        <FranciscoBadge />
        <div className="relative mx-auto max-w-3xl scroll-mt-40 px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:pb-24">
          <div className="mb-4 [&_a]:text-stone-300 [&_a:hover]:text-white">
            <Breadcrumbs keyword={guide.keyword} />
          </div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {guide.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-200">
            {guide.intro}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-stone-300">
            <span>
              Por{" "}
              <Link href="/sobre" className="font-semibold text-white underline-offset-4 hover:underline">
                Francisco Carlos Santana
              </Link>
              , de Marília-SP, com 27 anos de experiência montando móveis
            </span>
            {GUIDE_UPDATED[slug] && (
              <>
                <span aria-hidden="true">·</span>
                <span>Atualizado em 1º de janeiro de 2027</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>
              {Math.ceil(
                guide.blocks
                 ? guide.blocks.reduce((count, block) => {
                      if (block.type === "text") {
                        const text = [
                          block.heading || "",
                         ...(block.paragraphs || []),
                         ...(block.bullets || []),
                        ].join(" ");
                        return count + text.split(" ").length;
                      }
                      return count;
                    }, 0) / 200
                  : 5
              )}{" "}
              min de leitura
            </span>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6">
        <TableOfContents blocks={guide.blocks} />
        {DIRECT_ANSWERS[slug] && (
          <section aria-label="Resposta direta" className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
            <h2 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
              {DIRECT_ANSWERS[slug].heading}
            </h2>
            <p className="mt-3 leading-relaxed text-stone-800">{DIRECT_ANSWERS[slug].answer}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700">
              {DIRECT_ANSWERS[slug].bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>
        )}


        {GUIDE_CHECKLISTS[slug] && (
          <section aria-label={GUIDE_CHECKLISTS[slug].title} className="rounded-3xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
            <h2 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
              {GUIDE_CHECKLISTS[slug].title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {GUIDE_CHECKLISTS[slug].items.map((item) => (
                <li key={item} className="flex gap-2.5 text-stone-700">
                  <span aria-hidden="true" className="font-extrabold text-emerald-700">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-stone-500">
              Curadoria de afiliado: alguns links podem gerar comissão, sem custo adicional para você. Preço, frete, prazo e estoque confira no anúncio atual; não testamos os produtos citados.
            </p>
          </section>
        )}


        {(() => {
          // Escolha rápida por intenção a partir do primeiro bloco de
          // produtos do guia: dados reais do catálogo, sem preço fixo.
          const grid = guide.blocks.find((b) => b.type === "grid");
          if (!grid || grid.type !== "grid") return null;
          const produtos = (
            grid.slugs && grid.slugs.length > 0
              ? grid.slugs.map((s) => getProductBySlug(s)).filter(Boolean)
              : grid.category
                ? getProductsByCategory(
                    Array.isArray(grid.category) ? grid.category[0] : grid.category,
                  )
                : []
          ).slice(0, 4);
          if (produtos.length < 2) return null;
          return (
            <section aria-labelledby="escolha-rapida" className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6">
              <h2 id="escolha-rapida" className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
                Escolha rápida: qual serve para você
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Resumo dos produtos citados neste guia. Preço, frete e prazo mudam no anúncio: confira o valor atual antes de decidir.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-500">
                      <th className="py-2 pr-3 font-semibold">Produto</th>
                      <th className="py-2 pr-3 font-semibold">Serve para você se</th>
                      <th className="py-2 pr-3 font-semibold">Não serve se / atenção</th>
                      <th className="py-2 font-semibold">Conferir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {produtos.map((produto) =>
                      produto ? (
                        <tr key={produto.slug} className="border-b border-stone-100 align-top">
                          <td className="py-3 pr-3 font-medium text-stone-900">{produto.name}</td>
                          <td className="py-3 pr-3 text-stone-600">
                            {produto.recomendacao ||
                              produto.caracteristicas?.[0] ||
                              "Confira medidas, material e capacidade na ficha do anúncio atual."}
                          </td>
                          <td className="py-3 pr-3 text-stone-600">
                            {produto.contras?.[0] ||
                              "Confira medidas do espaço, frete e prazo no anúncio atual antes de comprar."}
                          </td>
                          <td className="py-3">
                            <Link href={`/produto/${produto.slug}`} className="font-semibold text-emerald-700 underline">
                              Ver preço atual
                            </Link>
                          </td>
                        </tr>
                      ) : null,
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })()}

        {guide.blocks.map((block, i) => {
          if (block.type === "text") return <TextBlock key={i} block={block} />;
          if (block.type === "callout") return <Callout key={i} block={block} />;
          if (block.type === "video") return <VideoBlock key={i} block={block} />;
          return (
            <div key={i} className="-mx-4 sm:mx-0">
              <div className="px-4 sm:px-0">
                <ProductGrid
                  title={block.title}
                  subtitle={block.subtitle}
                  category={block.category}
                  slugs={block.slugs}
                  limit={block.limit}
                  gridClassName="grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3"
                />
              </div>
            </div>
          );
        })}

        {guide.faq && guide.faq.length > 0 && (
          <section aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Perguntas frequentes
            </h2>
            <div className="mt-6 space-y-4">
              {guide.faq.map((item, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-stone-200 bg-white transition-all hover:border-stone-300"
                >
                  <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-semibold text-stone-800 marker:content-none group-open:rounded-b-none">
                    {item.question}
                    <svg
                      className="h-4 w-4 shrink-0 text-stone-400 transition-transform group-open:rotate-180"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-4 text-sm leading-relaxed text-stone-600">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="continue-heading" className="rounded-3xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
          <h2 id="continue-heading" className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">Continue sua escolha</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">Depois do guia, compare as ofertas atuais com o olhar de quem montou móveis por 27 anos em Marília-SP.</p>
          <nav aria-label="Categorias e ofertas" className="mt-5 flex flex-wrap gap-2">
            {[["Sofás em oferta","/categoria/sofas"],["Loja de móveis em Marília","/loja-de-moveis-marilia"],["Guarda-roupas em oferta","/categoria/guarda-roupas"],["Cozinhas em oferta","/categoria/cozinhas"],["Geladeiras Frost Free","/categoria/geladeiras"],["Painéis e racks para TV","/categoria/paineis"],["Móveis da Shopee valem a pena?","/guia/moveis-shopee-sao-bons"],["Móveis baratos","/moveis-baratos"]].map(([label,href])=>(
              <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition hover:border-stone-900 hover:text-stone-950">{label}</Link>
            ))}
          </nav>
        </section>

        {relatedGuides.length > 0 && (
          <section aria-labelledby="related-heading" className="border-t border-stone-200 pt-12">
            <h2
              id="related-heading"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Guias relacionados
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {relatedGuides.map((related: RelatedGuide) => (
                <Link
                  key={related.slug}
                  href={`/guia/${related.slug}`}
                  className="group rounded-2xl border border-stone-200 bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="text-sm font-semibold text-stone-800 group-hover:text-stone-950">
                    {related.h1}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-stone-500">
                    {related.description || related.intro}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {ctaProduct?.affiliateLink && (
          <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 to-stone-800 p-8 text-center shadow-2xl sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Próximo passo</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Compare este modelo antes de decidir
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-stone-300">
              Confira o preço, as avaliações, o vendedor, o frete e o prazo diretamente no {ctaProduct.platform || "marketplace"}. As condições podem mudar conforme o CEP e a disponibilidade.
            </p>
            <a
              href={ctaProduct.affiliateLink}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-stone-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
              aria-label={`Ver oferta atual de ${ctaProduct.name}`}
              data-product-slug={ctaProduct.slug}
              data-product-name={ctaProduct.name}
              data-cta-position="guia-final"
            >
              Ver oferta atual
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  d="M4 10h12M11 5l5 5-5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <p className="mt-3 text-xs text-stone-400">Podemos receber comissão, sem custo adicional para você.</p>
          </section>
        )}
      </article>
    </>
  );
}
