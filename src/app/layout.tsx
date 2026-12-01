import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Fraunces, JetBrains_Mono, Rajdhani } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/data/products";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", style: ["normal", "italic"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const rajdhani = Rajdhani({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Móveis para comprar online com mais segurança", template: "%s" },
  description: "Curadoria independente de móveis e eletrodomésticos para comparar medidas, materiais, avaliações e condições antes de comprar online.",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  manifest: "/manifest.json",
  openGraph: { type: "website", siteName: SITE.name, locale: "pt_BR", url: SITE.url, title: "Móveis para comprar online com mais segurança", description: "Compare antes de abrir a oferta atual.", images: [{ url: `${SITE.url}/banners/og-image.jpg`, width: 1024, height: 1536, alt: "Curadoria de móveis e eletrodomésticos" }] },
  twitter: { card: "summary_large_image", title: "Móveis para comprar online com mais segurança", description: "Compare antes de abrir a oferta atual.", images: [`${SITE.url}/banners/og-image.jpg`] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17212b" };

const graphSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png`, description: "Portal independente de curadoria de móveis e eletrodomésticos. Alguns links podem gerar comissão sem custo adicional para o comprador.", areaServed: { "@type": "Country", name: "Brasil" } },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url, description: SITE.description, inLanguage: "pt-BR", publisher: { "@id": `${SITE.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} ${rajdhani.variable}`} suppressHydrationWarning>
      <head>
        <meta name="lomadee" content="2324685" />
        <meta name="p:domain_verify" content="880750888dee14eafd9092943bb81f49" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#17212b] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white">Pular para o conteúdo principal</a>
        <div className="flex min-h-screen flex-col">
          <Header />
          <div id="main" className="flex-1">{children}</div>
          <Footer />
        </div>

        <Script src="https://www.googletagmanager.com/gtag/js?id=G-TB069RRN2W" strategy="lazyOnload" />
        <Script id="ga" strategy="lazyOnload">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-TB069RRN2W', { page_path: window.location.pathname, send_page_view: true });`}</Script>
        <Script id="fb-pixel" strategy="lazyOnload">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '1568286774780420'); fbq('track', 'PageView');`}</Script>
        <Script id="affiliate-click-tracking" strategy="afterInteractive">{`(function(){function platform(url){try{var host=new URL(url,window.location.href).hostname.toLowerCase();if(host.includes('shopee'))return'shopee';if(host.includes('mercadolivre')||host.includes('mercadolibre'))return'mercado_livre';if(host.includes('amazon.'))return'amazon';return null}catch(e){return null}}function send(link){var href=link.getAttribute('href');if(!href)return;var source=platform(href);if(!source)return;var data={platform:source,product_slug:link.getAttribute('data-product-slug')||window.location.pathname.split('/').filter(Boolean).pop()||'desconhecido',product_name:link.getAttribute('data-product-name')||document.title,source_page:window.location.pathname};if(typeof window.gtag==='function')window.gtag('event','affiliate_click',data);if(typeof window.fbq==='function')window.fbq('trackCustom','AffiliateClick',data)}document.addEventListener('click',function(event){var target=event.target;if(!(target instanceof Element))return;var link=target.closest('a[href]');if(link)send(link)},{passive:true})})()`}</Script>
      </body>
    </html>
  );
}
