"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "country-card-dismissed-v1";

const OPTIONS = [
  {
    flag: "🇺🇸",
    label: "Estados Unidos",
    href: "https://en.lojademoveismarilia.com.br/?utm_source=site-br&utm_medium=country-card&utm_campaign=troca-pais",
    lang: "en",
  },
  {
    flag: "🇵🇹",
    label: "Portugal",
    href: "https://es.lojademoveismarilia.com.br/?utm_source=site-br&utm_medium=country-card&utm_campaign=troca-pais",
    lang: "pt-PT",
  },
  {
    flag: "🇧🇷",
    label: "Brasil",
    href: null,
    lang: "pt-BR",
  },
] as const;

/**
 * Floating country card for the Brazilian site: flag + country only.
 * Analytics showed visitors from the USA/France landing on Portuguese
 * pages and leaving without clicking affiliate links. This card points
 * them to the English (USA) or European Portuguese (Portugal) storefront
 * instead of force-redirecting. Dismissal is remembered.
 */
export default function CountryCard() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode: just hide for this page */
    }
    setVisible(false);
  };

  const rowClassName =
    "flex min-h-11 items-center gap-3 rounded-xl border border-black/10 bg-white px-3 py-2 transition hover:border-black/30 hover:bg-[#F8F6F1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1614]";

  return (
    <aside
      aria-label="Choose your country / Escolha seu país"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-sm rounded-2xl border border-black/10 bg-white/95 p-3 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:mx-0 sm:w-64"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Fechar / Close"
        className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full text-lg leading-none text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1614]"
      >
        ×
      </button>

      <p className="mb-2 pr-10 text-sm font-bold leading-snug text-[#1A1614]">
        Shopping from another country? / Comprando de outro país?
      </p>

      <nav aria-label="Lojas por país" className="grid gap-1.5 pr-8">
        {OPTIONS.map((option) =>
          option.href ? (
            <a
              key={option.label}
              href={option.href}
              hrefLang={option.lang}
              className={rowClassName}
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                {option.flag}
              </span>
              <span className="text-sm font-bold text-[#1A1614]">
                {option.label}
              </span>
            </a>
          ) : (
            <button
              key={option.label}
              type="button"
              onClick={dismiss}
              className={`${rowClassName} text-left`}
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                {option.flag}
              </span>
              <span className="text-sm font-bold text-[#1A1614]">
                {option.label}
              </span>
            </button>
          ),
        )}
      </nav>
    </aside>
  );
}
