import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@/app/globals.css";
import { SITE } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HideOnEnglish from "@/components/HideOnEnglish";
import PtTopBar from "@/components/PtTopBar";
import CountryCard from "@/components/CountryCard";
import { Inter, Fraunces, JetBrains_Mono, Rajdhani } from "next/font/google";

/* ============================================================
   FONTES MODERNAS 2026 (COMBINAÇÃO EDITORIAL PREMIUM)
   - Inter: corpo do texto
   - Fraunces: títulos editoriais
   - JetBrains Mono: tags, preços e botões
   ============================================================ */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Loja de Móveis Marília | Curadoria de montador",
    template: "%s | Loja de Móveis Marília",
  },
  description:
    "Curadoria de Francisco, 27 anos montando móveis em Marília-SP. Compare medidas e materiais antes de comprar.",
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    siteName: "Loja de Móveis Marília",
    locale: "pt_BR",
    url: SITE.url,
    title: "Loja de Móveis Marília | Curadoria de montador",
    description: "Francisco Carlos Santana, montador em Marília-SP com 27 anos de experiência, indica móveis com medidas, materiais e pontos de atenção antes de você abrir o anúncio.",
    images: [
      {
        url: `${SITE.url}/banners/og-image.jpg`,
        secureUrl: `${SITE.url}/banners/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Loja de Móveis Marília - Móveis indicados por montador profissional",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Loja de Móveis Marília | Curadoria de montador',
    description: 'Curadoria de Francisco Carlos Santana, montador em Marília-SP há 27 anos: medidas, materiais, montagem e pontos de atenção antes de comprar.',
    images: [`${SITE.url}/banners/og-image.jpg`],
  },
  other: {
    "theme-color": "#1A1614",
    "facebook-domain-verification": "a56bel0tvf5eikuno4jxeqm7onhgqc",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFCFA" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0E0D" },
  ],
};

// ============================================================
// SCHEMAS GLOBAIS - Organization e WebSite em @graph
// ============================================================
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: "Loja de Móveis Marília",
  url: SITE.url,
  logo: `${SITE.url}/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png`,
  description: "Portal independente de curadoria de móveis criado por Francisco Carlos Santana, montador de móveis em Marília-SP com 27 anos de experiência. Alguns links podem gerar comissão sem custo adicional para o comprador.",
  founder: { "@id": `${SITE.url}/sobre/#person` },
  sameAs: ["https://www.youtube.com/@lojademoveismarilia", "https://www.instagram.com/lojademoveismarilia", "https://www.facebook.com/lojademoveismarilia", "https://br.pinterest.com/lojademoveismarilia/"],
  areaServed: {
    "@type": "Country",
    name: "Brasil"
  }
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/sobre/#person`,
  name: "Francisco Carlos Santana",
  jobTitle: "Montador de móveis",
  description: "Francisco Carlos Santana, de Marília-SP, com 27 anos de experiência montando móveis. Curadoria de móveis com medidas, materiais e pontos de atenção antes da compra.",
  address: { "@type": "PostalAddress", addressLocality: "Marília", addressRegion: "SP", addressCountry: "BR" },
  knowsAbout: ["montagem de móveis", "guarda-roupa", "cozinha modulada", "MDF", "MDP", "ferragens de móveis", "sofá retrátil", "painel ripado"],
  worksFor: { "@id": `${SITE.url}/#organization` },
  sameAs: ["https://www.instagram.com/lojademoveismarilia", "https://www.facebook.com/lojademoveismarilia", "https://www.youtube.com/@lojademoveismarilia", "https://br.pinterest.com/lojademoveismarilia/"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: "Loja de Móveis Marília",
  url: SITE.url,
  description: "Compare dados disponíveis e pontos de atenção de móveis e eletrodomésticos antes de confirmar as condições no marketplace.",
  inLanguage: "pt-BR",
  publisher: {
    "@id": `${SITE.url}/#organization`,
  },
};

const graphSchema = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, personSchema, websiteSchema],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} ${rajdhani.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="lomadee" content="2324685" />

        {/* SCHEMAS GLOBAIS COMBINADOS - Organization e WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema).replace(/</g, "\\u003c") }}
        />
        <meta name="msvalidate.01" content="9D0C9A63B6A0E74283A1A541CEDAAB61"/>
        <meta name="p:domain_verify" content="880750888dee14eafd9092943bb81f49"/>
        <meta name="p:domain_verify" content="718e748777b16c73469a7a9858630d84"/>
        {/* META PIXEL - ID 1568286774780420 */}
        <Script id="fb-pixel" strategy="lazyOnload">
          {`
         !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1568286774780420');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>

      <body className="bg-gradient-to-br from-[#FDFCFA] via-[#F8F6F1] to-[#F0EDE5] text-[#1A1614] antialiased">

        {/* ============================================================
             BARRA SUPERIOR - COMUNICAÇÃO CLARA E DIRETA
             ============================================================ */}
        <PtTopBar />

        <div className="flex min-h-screen flex-col">
          <HideOnEnglish><Header /></HideOnEnglish>

          <main id="main" className="flex-1">
            {children}
          </main>

          <HideOnEnglish><Footer /></HideOnEnglish>
        </div>

        {/* Transparência editorial: não representa uma avaliação própria. */}
        <HideOnEnglish>
        <aside
          className="fixed bottom-6 right-6 z-40 hidden max-w-xs rounded-2xl border border-white/20 bg-white/90 p-4 text-sm shadow-xl backdrop-blur-xl lg:block"
          aria-label="Transparência da curadoria"
        >
          <p className="font-bold text-[#1A1614]">Curadoria independente</p>
          <p className="mt-1 text-xs leading-5 text-gray-600">
            Compare medidas, materiais e avaliações no marketplace antes de comprar.
          </p>
        </aside>
        </HideOnEnglish>

        {/* Card de país: tráfego EUA/Portugal cai nas páginas BR e sai
            sem clicar; aponta para en./es. sem redirecionar à força. */}
        <HideOnEnglish>
          <CountryCard />
        </HideOnEnglish>

        {/* ANALYTICS */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-TB069RRN2W" strategy="lazyOnload" />
        <Script id="ga" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TB069RRN2W', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `}
        </Script>

        {/* RASTREAMENTO DOS CLIQUES AFILIADOS */}
        <Script id="affiliate-click-tracking" strategy="afterInteractive">
          {`
            (function () {
              // Loja de destino pelo domínio do link. Inclui os encurtadores
              // oficiais de cada programa (meli.la, link.amazon, CJ), senão
              // o clique sai sem registro e o Analytics não sabe o que vendeu.
              function getAffiliatePlatform(hostname) {
                if (hostname.includes('shopee')) return 'shopee';
                if (hostname.includes('mercadolivre') || hostname.includes('mercadolibre') || hostname === 'meli.la') return 'mercado_livre';
                if (hostname.includes('amazon.') || hostname === 'link.amazon' || hostname.startsWith('amzn.')) return 'amazon';
                if (hostname.includes('anrdoezrs') || hostname.includes('tkqlhce') || hostname.includes('kqzyfj') || hostname.includes('dpbolvw') || hostname.includes('jdoqocy')) return 'cj_affiliate';
                return null;
              }

              function clean(value) {
                return (value || '').replace(/\s+/g, ' ').trim().slice(0, 100);
              }

              function findProductName(link) {
                var named = link.closest('[data-product-name]');
                if (named) return clean(named.getAttribute('data-product-name'));
                var card = link.closest('article, li, section, div');
                if (card) {
                  var heading = card.querySelector('h2, h3');
                  if (heading && clean(heading.textContent)) return clean(heading.textContent);
                }
                var label = clean(link.getAttribute('aria-label'));
                if (label) return label.replace(/^(ver oferta( atual)?( de)?|check today's price( on amazon)?( for)?|ver preço e disponibilidade( de)?)\s*/i, '');
                var img = link.querySelector('img[alt]');
                if (img && clean(img.getAttribute('alt'))) return clean(img.getAttribute('alt'));
                return clean(document.title);
              }

              function sendAffiliateEvent(link) {
                var href = link.getAttribute('href');
                if (!href) return;

                var destination;
                try {
                  destination = new URL(href, window.location.href);
                } catch (error) {
                  return;
                }
                var platform = getAffiliatePlatform(destination.hostname.toLowerCase());
                if (!platform) return;

                var slugHolder = link.closest('[data-product-slug]');
                var productSlug = (slugHolder && slugHolder.getAttribute('data-product-slug')) || window.location.pathname.split('/').filter(Boolean).pop() || 'desconhecido';
                var productName = findProductName(link);

                // Posição do botão: nome dado no código (data-cta-position)
                // ou a ordem do link de afiliado na página, mais a zona
                // (topo/meio/fim) pela altura do documento.
                var affiliateLinks = Array.prototype.filter.call(
                  document.querySelectorAll('a[href]'),
                  function (candidate) {
                    try {
                      return !!getAffiliatePlatform(new URL(candidate.getAttribute('href'), window.location.href).hostname.toLowerCase());
                    } catch (error) {
                      return false;
                    }
                  }
                );
                var ctaIndex = affiliateLinks.indexOf(link) + 1;
                var positionHolder = link.closest('[data-cta-position]');
                var ctaPosition = (positionHolder && positionHolder.getAttribute('data-cta-position')) || ('link-' + ctaIndex);
                var docHeight = Math.max(document.documentElement.scrollHeight, 1);
                var linkTop = link.getBoundingClientRect().top + window.scrollY;
                var ctaZone = linkTop < docHeight / 3 ? 'topo' : (linkTop < (docHeight * 2) / 3 ? 'meio' : 'fim');

                var eventData = {
                  platform: platform,
                  store_name: platform,
                  destination_domain: destination.hostname.toLowerCase(),
                  item_id: clean(productSlug),
                  item_name: productName,
                  product_slug: clean(productSlug),
                  product_name: productName,
                  source_page: window.location.pathname,
                  page_path: window.location.pathname,
                  page_title: clean(document.title),
                  link_url: href.slice(0, 500),
                  cta_text: clean(link.textContent) || clean(link.getAttribute('aria-label')),
                  cta_position: clean(ctaPosition),
                  cta_index: ctaIndex,
                  cta_zone: ctaZone,
                  outbound: true,
                  transport_type: 'beacon'
                };

                if (typeof window.gtag === 'function') {
                  window.gtag('event', 'affiliate_click', eventData);
                }

                if (typeof window.fbq === 'function') {
                  window.fbq('trackCustom', 'AffiliateClick', eventData);
                }
              }

              document.addEventListener('click', function (event) {
                var target = event.target;
                if (!(target instanceof Element)) return;

                var link = target.closest('a[href]');
                if (link) sendAffiliateEvent(link);
              }, { passive: true });
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
