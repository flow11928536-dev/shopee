import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, getAllProducts, SITE, CATEGORY_LABELS } from "@/data/products";
import { notasMontador } from "@/data/notas-montador";
import ProductDescription from "@/components/ProductDescription";
import FbViewContent from "../../../components/FbViewContent";
import { cleanProductDescription } from "@/utils/product-text";

const FONT_DISPLAY = "Georgia, 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', serif";
const FONT_MONO = "'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace";
const INK = "#221D17";
const BRASS = "#9C7A3C";
const SAGE = "#4B5D4C";
const SURFACE = "#F5F2EA";
const BORDER = "#DCD3BE";
const FALLBACK_IMAGE = "/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png";

function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function buildMetaDescription(product: {
  name: string;
  marca?: string;
  seoDescription?: string;
  descricao?: string;
  caracteristicas?: string[];
  category?: string;
}) {
  const rawSource = product.seoDescription || [product.name, product.marca, ...(product.caracteristicas || [])].filter(Boolean).join(". ");
  const source = cleanProductDescription(rawSource.replace(/\s\+\s/g, " PLUSSIGNTOKEN "))
    .replace(/PLUSSIGNTOKEN/g, "+")
    .replace(/\b\d+%\s*(?:OFF|de desconto)\b/gi, "")
    .replace(/\.\s*e\s+frete/gi, ". Frete")
    .replace(/\s*([.!?])\s*(?:\.|$)/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (source.length <= 155) return source;
  const words = source.split(/\s+/);
  let result = "";
  for (const word of words) {
    const next = result ? `${result} ${word}` : word;
    if (next.length > 152) break;
    result = next;
  }
  return `${result.replace(/[,:;\s]+$/, "")}...`;
}

function getMarketplaceLabel(link: string | null | undefined, platform: string | null | undefined) {
  const value = `${link ?? ""} ${platform ?? ""}`.toLowerCase();
  if (value.includes("amazon")) return "Amazon";
  if (value.includes("shopee")) return "Shopee";
  if (value.includes("mercadolivre") || value.includes("mercadolibre")) return "Mercado Livre";
  return platform || "marketplace";
}

// Guia canônico por categoria do produto (link interno direto, sem redirect)
const CATEGORY_GUIDE: Record<string, { href: string; title: string }> = {
  "guarda-roupas": { href: "/guia/como-escolher-guarda-roupa-ideal", title: "Como escolher o guarda-roupa ideal" },
  cozinhas: { href: "/guia/moveis-cozinha-pequena", title: "Móveis para cozinha pequena" },
  sofas: { href: "/guia/sofa-retratil-vale-a-pena", title: "Sofá retrátil vale a pena?" },
  mesas: { href: "/guias/como-escolher-mesa", title: "Como escolher mesa de jantar" },
  paineis: { href: "/guia/guia-instalacao-painel-tv", title: "Como instalar painel de TV" },
  "home-office": { href: "/guia/moveis-home-office-barato", title: "Móveis para home office barato" },
  comodas: { href: "/guia/moveis-quarto-casal", title: "Móveis para quarto de casal" },
  quartos: { href: "/guia/moveis-quarto-casal", title: "Móveis para quarto de casal" },
  cadeiras: { href: "/guia/moveis-home-office-barato", title: "Móveis para home office barato" },
  poltronas: { href: "/guia/melhores-poltronas", title: "Melhores poltronas para sala" },
  penteadeiras: { href: "/guia/moveis-quarto-casal", title: "Móveis para quarto de casal" },
  sapateiras: { href: "/guia/moveis-quarto-casal", title: "Móveis para quarto de casal" },
  banquetas: { href: "/guias/como-escolher-mesa", title: "Como escolher mesa de jantar" },
  cabeceiras: { href: "/guia/colchao-cama-box-densidade", title: "Colchão e cama box: densidade e base" },
  gamer: { href: "/moveis-gamer", title: "Móveis gamer" },
  "air-fryers": { href: "/guia/duvidas-frequentes-air-fryer", title: "Dúvidas frequentes sobre air fryer" },
  geladeiras: { href: "/comparativos/melhores-geladeiras-frost-free", title: "Melhores geladeiras frost free" },
  eletrodomesticos: { href: "/comparativos", title: "Comparativos de eletrodomésticos" },
  microondas: { href: "/categoria/eletrodomesticos", title: "Eletrodomésticos" },
  liquidificadores: { href: "/categoria/eletrodomesticos", title: "Eletrodomésticos" },
  "ar-condicionado": { href: "/categoria/eletrodomesticos", title: "Eletrodomésticos" },
  "area-externa": { href: "/guia/moveis-area-externa", title: "Móveis para área externa" },
};

function getInternalGuide(product: { category: string }) {
  return (
    CATEGORY_GUIDE[product.category] ?? {
      href: `/categoria/${product.category}`,
      title: `Ver produtos de ${CATEGORY_LABELS[product.category as keyof typeof CATEGORY_LABELS] || product.category}`,
    }
  );
}

function getPriorityEditorialVariant(product: { slug: string }) {
  const priority = getAllProducts()
    .slice()
    .sort((a, b) => (b.reviews || 0) - (a.reviews || 0) || (b.rating || 0) - (a.rating || 0))
    .slice(0, 30)
    .some((candidate) => candidate.slug === product.slug);
  if (!priority) return null;
  const index = [...product.slug].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 3;
  return index;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const pageUrl = `${SITE.url}/produto/${product.slug}`;
  const productImage = product.displayImage || product.imageFile || FALLBACK_IMAGE;
  const baseTitle = (product.name || product.seoTitle || "Produto")
    .replace(/\s*\|?\s*Oferta\s*Imperdível\s*/gi, " ")
    .replace(/\s*\|?\s*Oferta\s*$/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  // O template do layout acrescenta " | Loja de Móveis Marília".
  // Corta por palavra inteira e nunca termina em hífen, preposição ou conjunção.
  const titleBudget = 65 - " | Loja de Móveis Marília".length;
  const truncated = (() => {
    if (baseTitle.length <= titleBudget) return baseTitle;
    let acc = "";
    for (const word of baseTitle.split(" ")) {
      const next = acc ? `${acc} ${word}` : word;
      if (next.length > titleBudget) break;
      acc = next;
    }
    return acc;
  })();
  const titleTokens = truncated.split(" ");
  if (/^[0-9]+$/.test(titleTokens[titleTokens.length - 1] || "")) titleTokens.pop();
  const title = titleTokens.join(" ")
    .replace(/[\s\-–—,:;|]+$/, "")
    .replace(/\s+(de|da|do|das|dos|com|para|por|em|e|a|o)$/i, "")
    .replace(/[\s\-–—,:;|]+$/, "");
  const baseDescription = buildMetaDescription(product);
  const cleanDescription = cleanProductDescription(baseDescription);
  const marketplace = getMarketplaceLabel(product.affiliateLink, product.platform);
  const proof = product.rating && product.reviews
    ? ` Nota ${product.rating.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} em ${product.reviews.toLocaleString("pt-BR")} avaliações na ${marketplace}.`
    : ` Veja a oferta atual na ${marketplace}.`;
  const enriched = cleanDescription.length + proof.length <= 158 ? `${cleanDescription.replace(/[.!?\s]+$/, "")}.${proof}` : cleanDescription;
  const description = enriched.length > 155 ? `${enriched.substring(0, 152).trimEnd()}...` : enriched;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: SITE.name,
      locale: "pt_BR",
      images: [{ url: productImage, width: 800, height: 800, alt: product.alt || product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [productImage],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const pageUrl = `${SITE.url}/produto/${product.slug}`;
  const productImage = product.displayImage || product.imageFile || FALLBACK_IMAGE;
  const price = typeof product.price === "number" && Number.isFinite(product.price) ? product.price : null;
  const notaMontador = notasMontador[product.slug] || product.notaMontador;
  const hasReviews = typeof product.rating === "number" && product.rating > 0 && typeof product.reviews === "number" && product.reviews > 0;
  const categorySlug = product.category || "moveis";
  const categoryLabel = CATEGORY_LABELS[product.category] || product.category || "Móveis";
  const marketplaceLabel = getMarketplaceLabel(product.affiliateLink, product.platform);
  const sameCategoryProducts = getAllProducts().filter((candidate) => candidate.slug !== product.slug && candidate.category === product.category);
  const relatedProducts = [...sameCategoryProducts]
    .sort((a, b) => (b.rating || 0) * Math.log10((b.reviews || 0) + 10) - (a.rating || 0) * Math.log10((a.reviews || 0) + 10))
    .slice(0, 4);
  const comparableProducts = getAllProducts()
    .filter((candidate) => candidate.slug !== product.slug && candidate.category === product.category && candidate.marca && product.marca && candidate.marca !== product.marca && price !== null && typeof candidate.price === "number" && candidate.price >= price * 0.6 && candidate.price <= price * 1.4)
    .sort((a, b) => Math.abs((a.price || 0) - price!) - Math.abs((b.price || 0) - price!))
    .slice(0, 3);
  const relevantGuide = getInternalGuide(product);
  const priorityEditorialVariant = getPriorityEditorialVariant(product);

  const productSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}/#product`,
    name: product.name,
    description: cleanProductDescription(product.descricao || product.seoDescription || product.name),
    image: [productImage],
    sku: product.slug,
    brand: { "@type": "Brand", name: product.marca || SITE.name },
    ...(price !== null
      ? {
          offers: {
            "@type": "Offer",
            url: pageUrl,
            priceCurrency: "BRL",
            price: price.toFixed(2),
            seller: { "@type": "Organization", name: marketplaceLabel },
          },
        }
      : {}),
    ...(hasReviews
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating!.toString(),
            reviewCount: product.reviews!.toString(),
            bestRating: "5",
            worstRating: "1",
          },
        }
      : {}),
  };

  const faqItems = [
    {
      question: "O preço desta página é o preço final?",
      answer: `Não necessariamente: o valor exibido é o preço de referência do catálogo. Preço, frete, prazo e estoque mudam no anúncio da ${marketplaceLabel} — confirme tudo antes de finalizar a compra.`,
    },
    {
      question: "A montagem está inclusa?",
      answer: "Depende do anúncio: em marketplaces, o comum é o preço ser só do móvel, com montagem contratada à parte. Em Marília e região, indicamos montadores parceiros — veja a página de montadores indicados.",
    },
    {
      question: "Como sei se este móvel cabe no meu ambiente?",
      answer: "Meça o espaço do cômodo e o caminho de entrega (porta, corredor, escada ou elevador) e compare com as medidas completas do anúncio, incluindo a maior caixa. Em caso de dúvida na escolha, chame no WhatsApp do site.",
    },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}/#faq`,
    mainEntity: faqItems.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
      { "@type": "ListItem", position: 2, name: categoryLabel, item: `${SITE.url}/categoria/${categorySlug}` },
      { "@type": "ListItem", position: 3, name: product.name, item: pageUrl },
    ],
  };

  return (
    <>
      <head><meta property="og:type" content="product" /></head>
      {price !== null && <FbViewContent id={product.id} price={price} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />

      <main className="marketplace-shell py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="site-container mb-6 text-xs sm:mb-8" style={{ fontFamily: FONT_MONO, color: "#918466" }}>
          <ol className="flex flex-wrap items-center gap-1.5 uppercase tracking-wide">
            <li><Link href="/" className="transition hover:underline" style={{ color: "#918466" }}>Início</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/categoria/${categorySlug}`} className="transition hover:underline" style={{ color: "#918466" }}>{categoryLabel}</Link></li>
            <li aria-hidden="true">/</li>
            <li className="max-w-full font-medium normal-case sm:max-w-xl" style={{ color: INK }} aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="site-container overflow-hidden rounded-[2rem] border border-[#e5eaed] bg-white shadow-[0_20px_60px_rgba(23,33,43,0.08)]" style={{ border: `1px solid ${BORDER}` }}>
          <div className="grid gap-0 md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden bg-[var(--canvas)]">
              <Image src={productImage} alt={product.alt || product.name} fill className="object-contain p-6 sm:p-8" sizes="(max-width: 768px) 100vw, 50vw" priority />
              {product.badge && <span className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase text-white shadow" style={{ backgroundColor: BRASS, fontFamily: FONT_MONO }}>{product.badge}</span>}
            </div>

            <div className="flex flex-col p-6 sm:p-10">
              {product.marca && <span className="font-semibold uppercase tracking-[0.2em] sm:text-xs" style={{ fontFamily: FONT_MONO, color: "#918466" }}>{product.marca}</span>}
              <h1 className="mt-2 text-xl italic leading-snug sm:text-3xl" style={{ fontFamily: FONT_DISPLAY, color: INK }}>{product.name}</h1>

              {hasReviews && (
                <div className="mt-3 flex items-center gap-2" aria-label={`Avaliação ${product.rating!.toFixed(1)} de 5, ${product.reviews} avaliações`}>
                  <span className="text-base font-bold" style={{ color: INK }}>{product.rating!.toFixed(1)}</span>
                  <span style={{ color: BRASS }} aria-hidden="true">★</span>
                  <span className="text-sm text-stone-500">({product.reviews!.toLocaleString("pt-BR")} avaliações)</span>
                </div>
              )}

              <p className="mt-3 text-xs uppercase tracking-wide text-stone-400" style={{ fontFamily: FONT_MONO }}>Confirme os dados atuais no anúncio antes de comprar</p>

              <div className="mt-5 rounded-2xl p-4 text-center" style={{ backgroundColor: SURFACE }}>
                {price !== null ? (
                  <>
                    <p className="text-2xl font-bold" style={{ color: INK }}>{formatPrice(price)}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider" style={{ color: SAGE }}>Preço de referência do catálogo</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-500">O preço pode variar no anúncio.</p>
                  </>
                ) : (
                  <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: SAGE }}>Consulte a oferta atual</p>
                )}
                <p className="mt-1 text-xs leading-relaxed text-stone-500">Preço, frete, prazo, estoque e condições podem variar. Confira tudo diretamente na {marketplaceLabel}.</p>
              </div>

              {product.affiliateLink ? (
                <a
                  href={product.affiliateLink}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-bold text-white shadow-md transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C7A3C] focus-visible:ring-offset-2"
                  style={{ backgroundColor: INK }}
                  aria-label={`Ver oferta de ${product.name} na ${marketplaceLabel}`}
                >
                  Ver oferta na {marketplaceLabel}
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link
                  href={`/produto/${product.slug}`}
                  className="mt-6 flex min-h-14 w-full items-center justify-center rounded-full px-6 py-4 text-base font-bold text-white shadow-md"
                  style={{ backgroundColor: INK }}
                >
                  Ver detalhes do produto
                </Link>
              )}
              {product.affiliateLink && (
                <p className="mt-3 text-center text-xs leading-relaxed text-stone-500">
                  Link afiliado da {marketplaceLabel}: podemos receber comissão, sem custo adicional para você. A compra, o pagamento, o frete, a entrega e a garantia são tratados pelo vendedor.
                </p>
              )}
              <p className="mt-2 text-center text-xs leading-relaxed text-stone-400">Você será encaminhado à {marketplaceLabel} para consultar o preço e concluir a compra.</p>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Olá! Vim pelo site e tenho dúvida para escolher este móvel: ${product.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full border px-6 py-3 text-sm font-bold transition hover:bg-stone-50"
                style={{ borderColor: BORDER, color: INK }}
              >
                Dúvida na escolha? Pergunte no WhatsApp
              </a>
              <Link href="/" className="mt-3 text-center text-xs uppercase tracking-wide hover:underline" style={{ fontFamily: FONT_MONO, color: "#918466" }}>← Continuar comprando</Link>
            </div>
          </div>

          {notaMontador && (
            <div className="border-t p-6 sm:p-8" style={{ borderColor: BORDER, backgroundColor: "#FAF8F3" }}>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: BRASS }}>
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Análise do montador</h2>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "#4A4238" }}>{notaMontador}</p>
                  <p className="mt-3 text-xs italic" style={{ color: "#918466" }}>Observação técnica baseada na experiência com este tipo de móvel. Confirme as especificações no anúncio atual.</p>
                  <Link href="/sobre" className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider hover:underline" style={{ color: BRASS }}>Conheça o método de análise →</Link>
                </div>
              </div>
            </div>
          )}

          {(product.caracteristicas?.length || product.contras?.length || product.recomendacao) && (
            <div className="grid gap-6 border-t p-6 sm:grid-cols-2 sm:p-8" style={{ borderColor: BORDER }}>
              {product.recomendacao && (
                <div className="sm:col-span-2 rounded-2xl p-5" style={{ backgroundColor: SURFACE }}>
                  <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Para quem este móvel pode fazer sentido</h2>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "#4A4238" }}>{product.recomendacao}</p>
                </div>
              )}
              {product.caracteristicas?.length ? (
                <div>
                  <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Pontos para conferir</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: "#4A4238" }}>
                    {product.caracteristicas.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
              {product.contras?.length ? (
                <div>
                  <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Limitações e cuidados</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: "#4A4238" }}>
                    {product.contras.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : null}
            </div>
          )}

          <div className="border-t p-6 sm:p-8" style={{ borderColor: BORDER }}>
            {priorityEditorialVariant !== null && (
              <section className="mb-8 rounded-2xl border p-5" style={{ borderColor: BORDER, backgroundColor: SURFACE }} aria-label="Leitura editorial prioritária">
                {priorityEditorialVariant === 0 ? (
                  <>
                    <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Para quem este produto não serve</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">O cadastro de <strong>{product.name}</strong> não informa todos os dados necessários para qualquer ambiente ou rotina. Se medidas, material, capacidade, voltagem ou instalação forem decisivos, confirme esses campos no anúncio antes de considerar a compra.</p>
                    <h2 className="mt-6 text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>O limite da informação disponível</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">A página permite comparar o nome, a marca, o preço, a categoria e os atributos preenchidos. O que não aparece no registro permanece não informado; não é tratado como uma característica presumida.</p>
                  </>
                ) : priorityEditorialVariant === 1 ? (
                  <>
                    <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Compare o material antes do preço</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">Para comparar <strong>{product.name}</strong>, comece pelo material, acabamento e medidas efetivamente publicados. O preço e a aparência ajudam na triagem, mas não substituem a ficha técnica do anúncio.</p>
                    <h2 className="mt-6 text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>O que ainda precisa ser conferido</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">Confira os campos que não aparecem no cadastro, além de frete, prazo, vendedor, garantia e condições de entrega. Esta página não completa lacunas com especificações inventadas.</p>
                  </>
                ) : (
                  <>
                    <h2 className="text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>O que conferir antes de comprar</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">Compare as medidas, o material, a montagem e as condições atuais do anúncio. Esta página não transforma informação ausente em especificação presumida.</p>
                    <h2 className="mt-6 text-lg font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Perguntas que ficam para o anúncio</h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">Confirme a compatibilidade com o ambiente, os itens incluídos e as regras de entrega e garantia na oferta atual.</p>
                  </>
                )}
              </section>
            )}
            <ProductDescription content={product.descricaoMarkdown || product.descricao} />
          </div>

          <div className="border-t p-6 sm:p-8" style={{ borderColor: BORDER, backgroundColor: "#FAF8F3" }}>
            <div className="flex items-center gap-4">
              <Image
                src="/montadores/francisco-marilia.jpg"
                alt="Francisco Carlos Santana, curador da Loja de Móveis Marília"
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold" style={{ color: INK }}>Curadoria de Francisco Carlos Santana, que montou móveis por 27 anos em Marília/SP e hoje indica móveis e montadores parceiros.</p>
                <Link href="/sobre" className="mt-1 inline-block text-xs font-semibold uppercase tracking-wider hover:underline" style={{ color: BRASS }}>Conheça o autor e os critérios técnicos →</Link>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <section className="border-t p-6 sm:p-8" style={{ borderColor: BORDER }} aria-labelledby="related-products-title">
              <h2 id="related-products-title" className="text-xl font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Produtos da mesma categoria</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((related) => (
                  <Link key={related.slug} href={`/produto/${related.slug}`} className="rounded-xl border p-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow" style={{ borderColor: BORDER, color: INK }}>
                    {related.name}
                    <span className="mt-2 block text-xs font-normal text-stone-500">
                      {related.rating ? `Nota ${related.rating.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} (${(related.reviews || 0).toLocaleString("pt-BR")} avaliações)` : "Sem avaliação no catálogo"}
                      {typeof related.price === "number" ? ` · ${formatPrice(related.price)} (referência)` : ""}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {comparableProducts.length > 0 && (
            <section className="border-t p-6 sm:p-8" style={{ borderColor: BORDER }} aria-labelledby="compare-products-title">
              <h2 id="compare-products-title" className="text-xl font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Compare com</h2>
              <div className="mt-3 flex flex-wrap gap-3">
                {comparableProducts.map((candidate) => <Link key={candidate.slug} href={`/produto/${candidate.slug}`} className="rounded-full border px-4 py-2 text-sm hover:bg-stone-50" style={{ borderColor: BORDER, color: INK }}>{candidate.name}</Link>)}
              </div>
            </section>
          )}

          <section className="border-t p-6 sm:p-8" style={{ borderColor: BORDER }} aria-labelledby="product-faq-title">
            <h2 id="product-faq-title" className="text-xl font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Perguntas antes de comprar</h2>
            <div className="mt-4 space-y-3">
              {faqItems.map((item) => (
                <details key={item.question} className="rounded-xl border p-4" style={{ borderColor: BORDER }}>
                  <summary className="cursor-pointer text-sm font-bold" style={{ color: INK }}>{item.question}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-5 rounded-2xl p-4 text-sm leading-relaxed" style={{ backgroundColor: SURFACE, color: "#4A4238" }}>
              Comprou e precisa montar em Marília ou região? Francisco não atende mais montagem pessoalmente, mas indica profissionais parceiros:{" "}
              <Link href="/montadores/marilia" className="font-bold hover:underline" style={{ color: BRASS }}>ver montadores indicados →</Link>
            </p>
          </section>

          <section className="border-t p-6 sm:p-8" style={{ borderColor: BORDER }} aria-labelledby="guide-link-title">
            <h2 id="guide-link-title" className="text-xl font-bold" style={{ fontFamily: FONT_DISPLAY, color: INK }}>Leia antes de comprar</h2>
            <Link href={relevantGuide.href} className="mt-3 inline-block text-sm font-semibold hover:underline" style={{ color: BRASS }}>{relevantGuide.title} →</Link>
          </section>
        </div>
      </main>
    </>
  );
}
