"use client";
import { usePathname } from "next/navigation";
import { isIntlSite } from "./HideOnEnglish";
export default function PtTopBar() {
  const pathname = usePathname();
  if (isIntlSite(pathname)) return null;
  return (
    <>
      <div className="sticky top-0 z-50 border-b border-white/20 bg-gradient-to-r from-[#1A1614] via-[#2D2925] to-[#1A1614] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs text-[#F5F0E8]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="font-mono font-semibold tracking-wide">LOJA DE MÓVEIS MARÍLIA • FRANCISCO CARLOS SANTANA, MONTADOR HÁ 27 ANOS</span>
            <span className="hidden sm:inline text-[#F5F0E8]/70"> | Compra online • Consulte frete e prazo no marketplace</span>
          </div>
        </div>
      </div>

      {/* SKIP LINK ACESSÍVEL */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[999] focus:rounded-2xl focus:bg-[#1A1614] focus:px-6 focus:py-4 focus:text-sm focus:font-bold focus:text-white focus:shadow-2xl focus:outline-none focus:ring-4 focus:ring-amber-500/50"
      >
        ⚡ Pular para conteúdo principal
      </a>
    </>
  );
}
