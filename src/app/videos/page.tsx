import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { SITE } from "@/data/products";

const CHANNEL_URL = "https://www.youtube.com/@lojademoveismarilia";

const videos = [
  {
    id: "jQ6gpNKxYBY",
    uploadDate: "2026-11-24T08:50:49-08:00",
    isoDuration: "PT4M55S",
    title: "Móveis da Shopee prestam? Vale a pena comprar?",
    description: "Dicas para avaliar móveis online, vendedor, medidas e custo-benefício antes da compra.",
    duration: "4:55",
  },
  {
    id: "vMsyFy2-BSU",
    uploadDate: "2026-05-01T07:03:11-07:00",
    isoDuration: "PT23M10S",
    title: "Como escolher mesas na Shopee",
    description: "Critérios de montagem, medidas e cuidados para escolher uma mesa pela internet.",
    duration: "23:10",
  },
  {
    id: "FAHI1scB6u4",
    uploadDate: "2026-04-27T16:24:20-07:00",
    isoDuration: "PT10M35S",
    title: "Como escolher um guarda-roupa bom online",
    description: "O que conferir para evitar erros de medida, material e montagem.",
    duration: "10:35",
  },
  {
    id: "ud9Ix5txgME",
    uploadDate: "2026-11-27T03:27:51-08:00",
    isoDuration: "PT20S",
    title: "Penteadeira com espelho e luz de LED",
    description: "Veja os detalhes do produto e os pontos para conferir antes de abrir a oferta.",
    duration: "0:21",
  },
  {
    id: "N9_4ddBGINE",
    uploadDate: "2026-11-18T11:58:24-08:00",
    isoDuration: "PT1M16S",
    title: "Mesa de escritório para home office e estudos",
    description: "Uma análise rápida de medidas e uso para escritório, estudo e quarto.",
    duration: "1:17",
  },
  {
    id: "AZOd5pzwPJY",
    uploadDate: "2026-11-18T11:48:44-08:00",
    isoDuration: "PT37S",
    title: "Escrivaninha Alaska com 3 gavetas",
    description: "Conheça a proposta da escrivaninha e saiba o que comparar no anúncio.",
    duration: "0:38",
  },
];

export const metadata: Metadata = {
  title: "Vídeos sobre móveis e compras online",
  description:
    "Assista aos vídeos da Loja de Móveis Marília sobre móveis, montagem, medidas e compras seguras em marketplaces.",
  alternates: { canonical: `${SITE.url}/videos` },
  openGraph: {
    title: "Vídeos sobre móveis e compras online",
    description:
      "Vídeos com dicas práticas para escolher móveis, conferir medidas e comprar online com mais segurança.",
    url: `${SITE.url}/videos`,
    type: "website",
    siteName: SITE.name,
    locale: "pt_BR",
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Vídeos da Loja de Móveis Marília",
  itemListElement: videos.map((video, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: video.title,
    url: `https://www.youtube.com/watch?v=${video.id}`,
  })),
};

const videoSchemas = videos.map((video) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: video.title,
  description: video.description,
  thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hq720.jpg`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
  uploadDate: video.uploadDate,
  duration: video.isoDuration,
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
  },
}));

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#241E19]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }}
      />
      {videoSchemas.map((schema) => (
        <script
          key={schema.contentUrl}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}

      <section className="border-b border-[#E8E0D7] bg-[#241E19] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7B98E]">
            Conteúdo em vídeo
          </p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl font-light leading-tight sm:text-5xl">
                Vídeos para comprar móveis com mais segurança
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                Dicas de montagem, medidas, materiais e compras em marketplaces diretamente do canal Loja de Móveis Marília.
              </p>
            </div>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#D7B98E] px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#241E19] transition hover:bg-white"
            >
              Abrir canal no YouTube <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A08055]">Seleção do canal</p>
            <h2 className="mt-2 font-serif text-3xl font-light sm:text-4xl">Assista aos vídeos</h2>
          </div>
          <p className="text-sm text-[#756A5F]">Novos vídeos são publicados no canal oficial.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <article key={video.id} className="overflow-hidden rounded-2xl border border-[#E8E0D7] bg-white shadow-[0_5px_20px_rgba(38,29,20,0.04)] transition hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(38,29,20,0.1)]">
              <div className="relative aspect-video bg-[#1E1B18]">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur"
                >
                  <Play size={11} fill="currentColor" aria-hidden="true" /> YouTube · {video.duration}
                </a>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold leading-snug text-[#241E19]">{video.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#756A5F]">{video.description}</p>
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#8B6A43] hover:text-[#241E19]"
                >
                  Ver no YouTube <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E3D7C8] bg-[#F5EFE7] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-light">Quer acompanhar todos os vídeos?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#756A5F]">
            Inscreva-se no canal para receber novos conteúdos sobre móveis, montagem e compras online. Os vídeos abrem diretamente no YouTube.
          </p>
          <Link href="/guias" className="mt-5 inline-flex rounded-full bg-[#241E19] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#A08055]">
            Ler guias de compra
          </Link>
        </div>
      </section>
    </main>
  );
}
