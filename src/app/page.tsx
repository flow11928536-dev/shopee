import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import QuemSomosVideo from "@/components/QuemSomosVideo";
import FranciscoBadge from "@/components/FranciscoBadge";
import CommercialQuestions from "@/components/CommercialQuestions";
import { ELETRO_CATEGORIES, SITE, products } from "@/data/products";

const HERO_IMAGE = "/banners/banner-meio.jpg";

const categorySpots = [
  { slug: "sofas", label: "Sofás", note: "conforto para a sala", image: "/banners/sofa-canto-luna-organico-265cm-bege-claro-celflex.webp" },
  { slug: "guarda-roupas", label: "Guarda-roupas", note: "organização no quarto", image: "/banners/banner_guarda-roupas.avif" },
  { slug: "cozinhas", label: "Cozinhas", note: "módulos e praticidade", image: "/banners/cozinhas.avif" },
  { slug: "paineis", label: "Painéis e racks", note: "uma sala mais leve", image: "/banners/Rack-com-Painel-Ripado-para-TV-ata-75-Polegadas-com-LED-100-MDF.webp" },
  { slug: "quartos", label: "Quartos", note: "conjuntos completos", image: "/banners/quarto-completo_desk-400px.avif" },
  { slug: "mesas", label: "Mesas", note: "jantar sem aperto", image: "/banners/COMO-ESCOLHER-MESA-DE-JANTAR.jpeg" },
];

const editorialLinks = [
  { href: "/guia/sofa-retratil-vale-a-pena", tag: "Sala", title: "Sofá retrátil vale a pena?", copy: "Retrátil, reclinável ou de canto: o formato certo para a sua sala e o que conferir no mecanismo." },
  { href: "/guia/guarda-roupa-casal-mdf-ou-mdp", tag: "Quarto", title: "Guarda-roupa MDF ou MDP?", copy: "Qual material dura mais, o que olhar nas ferragens e como não errar na profundidade." },
  { href: "/categoria/mesas", tag: "Jantar", title: "Mesas de jantar em oferta", copy: "Medida com cadeiras afastadas, tampo de vidro ou madeira e firmeza da base antes de comprar." },
  { href: "/categoria/eletrodomesticos", tag: "Cozinha e lavanderia", title: "Eletrodomésticos em oferta", copy: "Voltagem, capacidade, consumo e medidas do nicho conferidos antes do anúncio atual." },
  { href: "/guia/moveis-cozinha-pequena", tag: "Cozinha", title: "Móveis para cozinha pequena", copy: "Como medir, aproveitar a vertical e conferir tampo e cuba antes de fechar a compra." },
  { href: "/guia/melhores-lojas-moveis-online", tag: "Compra segura", title: "Onde comprar móveis online", copy: "Marketplace ou loja própria: troca, frete, custo total e os sinais de alerta antes do checkout." },
];

const faqItems = [
  { question: "O site vende os móveis diretamente?", answer: "Não. A Loja de Móveis Marília é um portal independente de curadoria. Ao clicar em uma oferta, você vai para o marketplace ou vendedor indicado, onde a compra, o pagamento, a entrega e a garantia são tratados." },
  { question: "Como vocês escolhem os produtos?", answer: "A curadoria é de Francisco Carlos Santana, montador de móveis em Marília-SP com 27 anos de experiência. Organizamos os itens por categoria e usamos medidas, materiais, avaliações, marca, pontos de atenção e contexto de uso. Quando há uma nota técnica do montador, ela aparece na página do produto." },
  { question: "O preço mostrado é definitivo?", answer: "Não necessariamente. Preço, frete, estoque, prazo, vendedor, voltagem e condições podem variar. Por isso, os CTAs levam ao anúncio atual para você confirmar os dados antes de finalizar." },
  { question: "Onde fica a loja em Marília? Qual o horário?", answer: "Não temos loja física: somos um site de curadoria que atende online 24 horas, de Marília-SP para todo o Brasil. Você compara aqui e compra no marketplace ou vendedor do anúncio, sem sair de casa." },
  { question: "Vocês entregam e montam em Marília e região?", answer: "A entrega é do vendedor de cada anúncio, com frete e prazo calculados pelo seu CEP. Francisco não monta mais pessoalmente depois de 27 anos de experiência montando móveis: indicamos montadores de confiança em Marília e região." },
  { question: "Aceitam Pix e cartão? Parcelam?", answer: "Pagamento e parcelamento são condições do marketplace de cada anúncio e mudam por campanha. Confira Pix, parcelas e valor final na página do produto antes de fechar; aqui não prometemos condição que não controlamos." },
];

function getFeaturedProducts() {
  const ranked = products
    .filter(
      (product) =>
        Boolean(product.affiliateLink && product.displayImage) &&
        !ELETRO_CATEGORIES.includes(product.category) &&
        product.mainCategory !== "eletrodomesticos",
    )
    .sort(
      (a, b) =>
        (b.rating || 0) * Math.log10((b.reviews || 0) + 10) -
        (a.rating || 0) * Math.log10((a.reviews || 0) + 10),
    );
  const seenCategories = new Set<string>();
  const featured = [];
  for (const product of ranked) {
    if (seenCategories.has(product.category)) continue;
    seenCategories.add(product.category);
    featured.push(product);
    if (featured.length === 8) break;
  }
  return featured;
}

export const metadata: Metadata = {
  title: { absolute: "Loja de Móveis em Marília | Sofás, cozinhas e ofertas" },
  description: "Loja de móveis em Marília com curadoria de Francisco, 27 anos de experiência montando móveis: compare sofás, cozinhas, guarda-roupas e geladeiras antes de comprar.",
  keywords: ["montador de móveis em Marília", "móveis online", "comprar móveis", "ofertas de móveis", "guia de móveis", "móveis para casa"],
  alternates: {
    canonical: SITE.url,
    languages: {
      "pt-BR": "https://www.lojademoveismarilia.com.br/",
      "en-US": "https://en.lojademoveismarilia.com.br/",
      "pt-PT": "https://es.lojademoveismarilia.com.br/",
      "x-default": "https://www.lojademoveismarilia.com.br/",
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    url: SITE.url,
    title: "Loja de Móveis em Marília | Sofás, cozinhas e ofertas",
    description: "Curadoria de Francisco Carlos Santana, 27 anos de experiência montando móveis em Marília-SP, para comparar medidas, materiais e condições antes do checkout.",
    siteName: SITE.name,
    locale: "pt_BR",
    images: [{ url: `${SITE.url}${HERO_IMAGE}`, width: 1568, height: 672, alt: "Ambiente com móveis selecionados pela Loja de Móveis Marília" }],
  },
  twitter: { card: "summary_large_image", title: "Loja de Móveis Marília | Curadoria de montador", description: "Indicações de Francisco Carlos Santana, montador em Marília-SP com 27 anos de experiência.", images: [`${SITE.url}${HERO_IMAGE}`] },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Produtos em destaque",
  itemListElement: getFeaturedProducts().map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: `${SITE.url}/produto/${product.slug}` })),
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const catalogCount = products.length;
  const linkedCount = products.filter((product) => Boolean(product.affiliateLink)).length;

  return (
    <div className="marketplace-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }} />

      <main>
        <section className="site-container pt-4 sm:pt-6" aria-labelledby="home-title">
          <div className="relative isolate flex min-h-[92svh] items-end overflow-hidden rounded-[2rem] bg-[#17212b] shadow-[0_30px_80px_rgba(23,33,43,0.28)] sm:min-h-[86svh]">
            <Image src={HERO_IMAGE} alt="Ambiente com móveis selecionados pela Loja de Móveis Marília" fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/95 via-[#101820]/45 to-transparent" />
            <FranciscoBadge />
            <div className="relative z-10 w-full p-6 pb-8 text-white sm:p-10 lg:p-14">
              <p className="inline-flex rounded-full bg-white/15 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] backdrop-blur">Francisco Carlos Santana · 27 anos de experiência montando móveis</p>
              <h1 id="home-title" className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">Loja de móveis em Marília: sofás, guarda-roupas e cozinhas <em className="not-italic text-[#ffb59f]">selecionados por quem montou móveis por 27 anos</em></h1>
              <p className="mt-4 font-serif text-2xl text-white/90">Sua casa nova começa com a escolha certa.</p>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg">Curadoria de quem montou móveis por 27 anos em Marília: medidas, materiais e pontos de atenção antes de você conferir a oferta atual. <Link href="/sobre" className="font-bold text-white underline decoration-[#ffb59f] decoration-2 underline-offset-4">Conheça quem indica</Link>.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#ofertas" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#e66f51] px-8 text-base font-extrabold text-white shadow-[0_16px_35px_rgba(230,111,81,0.45)] transition hover:bg-[#b84b34]">Ver ofertas em destaque <ArrowRight size={19} /></Link>
                <Link href="#categorias" className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-8 text-base font-extrabold text-[#17212b] transition hover:bg-[#fff1ec]">Escolher por ambiente</Link>
              </div>
              <nav aria-label="Categorias em alta" className="mt-5 flex flex-wrap gap-2">{[["Sofás","/categoria/sofas"],["Cozinhas","/categoria/cozinhas"],["Guarda-roupas","/categoria/guarda-roupas"],["Geladeiras","/categoria/geladeiras"],["Racks e painéis","/categoria/paineis"],["Informática e setup","/informatica-e-setup"]].map(([label,href])=>(<Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full bg-white/15 px-4 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/30">{label}</Link>))}</nav>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-white/80">
                <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#8fe3c0]" /> Sem preço inventado</span>
                <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#8fe3c0]" /> Link afiliado identificado</span>
                <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#8fe3c0]" /> Confira preço e frete no anúncio atual</span>
              </div>
            </div>
          </div>
        </section>

        <section className="site-container" aria-label="Números da curadoria">
          <div className="signal-strip">
            <div className="signal-item"><strong>{catalogCount} itens organizados</strong><span>Catálogo editorial por ambiente, tipo e intenção de compra.</span></div>
            <div className="signal-item"><strong>{linkedCount} ofertas para conferir</strong><span>Links direcionam ao anúncio atual, sem promessa de preço fixo.</span></div>
            <div className="signal-item"><strong>Contexto antes do clique</strong><span>Dados disponíveis, limitações e o que ainda precisa ser conferido.</span></div>
          </div>
        </section>


        <section className="site-container" aria-label="Perguntas comerciais">
          <CommercialQuestions
            title="Perguntas de quem compra móveis em Marília"
            whatsappText="Olá! Vim pelo site e quero ajuda para escolher um móvel em Marília."
            items={[
              { question: "Onde fica a loja e qual o horário?", answer: "Não temos loja física: é curadoria online 24 horas, de Marília-SP. Você compara medidas, materiais e pontos de atenção aqui e compra no anúncio atual do vendedor." },
              { question: "Entregam e montam em Marília e região?", answer: "Entrega é do vendedor, com frete e prazo pelo CEP no anúncio. Montagem costuma ser à parte; indicamos montadores em Marília e região, porque móvel bem nivelado dura mais e não estala." },
              { question: "Quais categorias vale olhar primeiro?", answer: "Sofás, guarda-roupas, cozinhas, racks e painéis, mesas e geladeiras concentram a curadoria. Comece pelo ambiente, compare o critério de cada categoria e só depois abra o anúncio." },
              { question: "Aceitam Pix e cartão? Parcelam?", answer: "Pagamento é condição do marketplace de cada produto. Confira Pix, parcelas, frete e valor final no anúncio atual antes de fechar, sem preço inventado por aqui." },
            ]}
          />
        </section>

        <section id="categorias" className="site-container scroll-mt-32 pt-20" aria-labelledby="categories-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="eyebrow">Navegue por intenção</p><h2 id="categories-title" className="section-title mt-3">Comece pelo ambiente.</h2><p className="section-copy mt-3 max-w-xl">Uma seleção visual para você chegar mais rápido ao tipo de móvel que procura.</p></div>
            <Link href="/categoria/sofas" className="inline-flex items-center gap-2 text-sm font-extrabold text-[#b84b34]">Ver todas as categorias <ArrowRight size={15} /></Link>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categorySpots.map((category) => (
              <Link key={category.slug} href={`/categoria/${category.slug}`} className="category-card group min-h-[250px] sm:min-h-[215px]" aria-label={`Ver ${category.label}`}>
                <Image src={category.image} alt={`${category.label} — ${category.note}`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="category-card-content"><strong>{category.label}</strong><span>{category.note}</span></span>
              </Link>
            ))}
          </div>
        </section>

        <section id="ofertas" className="site-container scroll-mt-32 pt-20" aria-labelledby="offers-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="eyebrow">Curadoria em destaque</p><h2 id="offers-title" className="section-title mt-3">Produtos para olhar primeiro.</h2><p className="section-copy mt-3 max-w-xl">As escolhas abaixo combinam avaliação disponível no catálogo e informação suficiente para você continuar a pesquisa com mais segurança.</p></div>
            <Link href="/reviews" className="inline-flex items-center gap-2 text-sm font-extrabold text-[#b84b34]">Ver reviews <ArrowRight size={15} /></Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => <ProductCard key={product.id} {...product} />)}
          </div>
        </section>

        <section id="quem-somos" className="site-container scroll-mt-32 pt-20" aria-labelledby="quem-somos-title">
          <div className="grid items-center gap-8 rounded-[2rem] border border-[#eadbc9] bg-[#f6eee4] p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
            <div>
              <p className="eyebrow">Quem somos</p>
              <h2 id="quem-somos-title" className="section-title mt-3">Prazer, eu sou o Francisco.</h2>
              <p className="section-copy mt-4 max-w-xl">Sou Francisco Carlos Santana, de Marília-SP. Foram 27 anos de experiência montando móveis — guarda-roupa, cozinha, rack, painel — e hoje uso esse olhar prático na curadoria do que vale a pena comprar online: medidas, materiais, ferragens e os pontos de atenção que só aparecem na hora de montar.</p>
              <p className="section-copy mt-4 max-w-xl">Não monto mais pessoalmente: indico montadores de confiança em Marília e região. Aqui no site, meu trabalho é ajudar você a escolher bem antes de clicar na oferta.</p>
              <Link href="/sobre" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#b84b34]">Conhecer a história completa <ArrowRight size={15} /></Link>
            </div>
            <QuemSomosVideo />
          </div>
        </section>

        <section className="site-container pt-20" aria-labelledby="trust-title">
          <div className="dark-panel grid gap-8 p-6 sm:p-9 lg:grid-cols-[0.82fr_1.18fr] lg:p-12">
            <div><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ffc5b6]">Não somos o marketplace</p><h2 id="trust-title" className="mt-3">A decisão fica mais leve quando a informação aparece antes da oferta.</h2><p className="mt-5 max-w-md">Nosso papel é organizar a pesquisa. A compra acontece no vendedor, com preço, frete, prazo e garantia confirmados por você no anúncio atual.</p><Link href="/politicas" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#ffc5b6]">Ler a política de transparência <ArrowRight size={15} /></Link></div>
            <div className="grid gap-3 sm:grid-cols-3 lg:content-center">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><Ruler size={20} className="text-[#ffc5b6]" /><h3 className="mt-5 font-extrabold text-white">Medidas</h3><p className="mt-2 text-xs leading-6 text-white/60">O que conferir para o móvel caber no ambiente e no caminho até ele.</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><ShieldCheck size={20} className="text-[#ffc5b6]" /><h3 className="mt-5 font-extrabold text-white">Pontos de atenção</h3><p className="mt-2 text-xs leading-6 text-white/60">Limitações, voltagem, materiais e condições que merecem uma segunda olhada.</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><Sparkles size={20} className="text-[#ffc5b6]" /><h3 className="mt-5 font-extrabold text-white">Contexto</h3><p className="mt-2 text-xs leading-6 text-white/60">Conteúdo editorial para conectar a dúvida certa ao produto certo.</p></div>
            </div>
          </div>
        </section>

        <section className="site-container pt-20" aria-labelledby="editorial-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Conteúdo que ajuda</p><h2 id="editorial-title" className="section-title mt-3">Antes de comprar, leia o essencial.</h2></div><Link href="/guias" className="inline-flex items-center gap-2 text-sm font-extrabold text-[#b84b34]">Abrir hub de guias <ArrowRight size={15} /></Link></div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{editorialLinks.map((card) => <Link key={card.href} href={card.href} className="editorial-card"><span className="eyebrow">{card.tag}</span><h3 className="mt-5">{card.title}</h3><p className="mt-3">{card.copy}</p><span className="mt-auto pt-7 text-sm font-extrabold text-[#b84b34]">Ler conteúdo <ArrowRight size={14} className="ml-1 inline" /></span></Link>)}</div>
        </section>

        <section className="site-container pt-20" aria-labelledby="montador-title"><div className="rounded-[2rem] border border-[#eadbc9] bg-[#f6eee4] p-6 sm:p-9"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Indicação local em Marília-SP</p><h2 id="montador-title" className="section-title mt-3">Comprou o móvel? A montagem faz diferença.</h2><p className="section-copy mt-3 max-w-2xl">Francisco Carlos Santana não atende mais montagem pessoalmente: depois de 27 anos montando móveis, ele faz a curadoria deste site e indica profissionais em Marília e região. Móvel bem nivelado, fixado e ajustado dura mais, não estala e não entorta porta.</p></div><Link href="/montadores/marilia" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#17212b] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#34414d]">Montadores indicados em Marília <ArrowRight size={15} /></Link></div></div></section>

        <section className="site-container pt-20" aria-labelledby="how-title"><div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]"><div><p className="eyebrow">Como funciona</p><h2 id="how-title" className="section-title mt-3">Três passos antes do checkout.</h2><p className="section-copy mt-4 max-w-md">A jornada é simples: informação primeiro, oferta depois.</p></div><div className="grid gap-3 sm:grid-cols-3"><div className="rounded-2xl border border-[#e5eaed] bg-white p-5"><span className="font-mono text-3xl font-bold text-[#e66f51]">01</span><h3 className="mt-5 font-extrabold text-[#17212b]">Escolha o ambiente</h3><p className="mt-2 text-sm leading-6 text-[#6f7c86]">Comece por uma categoria ou por um guia de compra.</p></div><div className="rounded-2xl border border-[#e5eaed] bg-white p-5"><span className="font-mono text-3xl font-bold text-[#e66f51]">02</span><h3 className="mt-5 font-extrabold text-[#17212b]">Leia a análise</h3><p className="mt-2 text-sm leading-6 text-[#6f7c86]">Confira medidas, avaliações, contexto e limitações.</p></div><div className="rounded-2xl border border-[#e5eaed] bg-white p-5"><span className="font-mono text-3xl font-bold text-[#e66f51]">03</span><h3 className="mt-5 font-extrabold text-[#17212b]">Confira a oferta</h3><p className="mt-2 text-sm leading-6 text-[#6f7c86]">Valide preço, frete, estoque e condições no anúncio atual.</p></div></div></div></section>

        <section className="site-container pt-20" aria-labelledby="faq-title"><div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]"><div><p className="eyebrow">Transparência sem rodeios</p><h2 id="faq-title" className="section-title mt-3">Dúvidas frequentes.</h2><p className="section-copy mt-4 max-w-sm">Se a sua dúvida não estiver aqui, fale com a gente pelo contato do site.</p><Link href="/contato" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#b84b34]">Entrar em contato <ArrowRight size={15} /></Link></div><div className="faq-list">{faqItems.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

        <section className="site-container pb-4 pt-20"><div className="rounded-[1.75rem] bg-[#dff4ed] p-6 text-center sm:p-10"><p className="eyebrow">Pronto para pesquisar?</p><h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.04em] text-[#17212b] sm:text-4xl">Comece pelo cômodo que você quer transformar.</h2><Link href="#categorias" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#17212b] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#34414d]">Explorar categorias <ArrowRight size={16} /></Link></div></section>
      </main>
    </div>
  );
}
