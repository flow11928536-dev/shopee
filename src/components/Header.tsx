"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const primaryLinks = [
  { href: "/categoria/sofas", label: "Sala" },
  { href: "/categoria/guarda-roupas", label: "Quarto" },
  { href: "/categoria/cozinhas", label: "Cozinha" },
  { href: "/categoria/eletrodomesticos", label: "Eletro" },
  { href: "/categoria/gamer", label: "Gamer" },
];

const secondaryLinks = [
  { href: "/guias", label: "Guias de compra" },
  { href: "/comparativos", label: "Comparativos" },
  { href: "/reviews", label: "Reviews" },
  { href: "/como-avaliamos-os-produtos", label: "Nossa metodologia" },
  { href: "/sobre", label: "Sobre a curadoria" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5eaed] bg-white/95 shadow-[0_5px_25px_rgba(23,33,43,0.05)] backdrop-blur-xl">
      <div className="bg-[#17212b] text-white">
        <div className="site-container flex min-h-8 items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.1em]">
          <p className="truncate uppercase">Curadoria independente para comprar com mais contexto</p>
          <p className="hidden shrink-0 font-normal tracking-normal text-white/65 sm:block">Amazon · Mercado Livre · Shopee</p>
        </div>
      </div>

      <div className="site-container flex min-h-[72px] items-center gap-3">
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dce3e7] text-[#17212b] lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>

        <Link href="/" className="group flex min-w-0 items-center gap-2.5" aria-label="Loja de Móveis Marília — página inicial">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f6eee4] ring-1 ring-[#eadbc9] transition-transform group-hover:-rotate-3 sm:h-11 sm:w-11">
            <Image
              src="/loja-moveis-jardim-esmeralda-marilia-moveis-de-alto-padrao-marilia-logo.png"
              alt=""
              width={44}
              height={44}
              priority
              className="h-full w-full object-contain p-1"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-[16px] font-semibold tracking-[-0.03em] text-[#17212b] sm:text-[18px]">Loja de Móveis Marília</span>
            <span className="mt-0.5 block truncate text-[9px] font-bold uppercase tracking-[0.13em] text-[#b84b34]">Escolha melhor. Compre no lugar certo.</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-5 lg:flex" aria-label="Categorias principais">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-6 text-[12px] font-bold transition-colors ${isActive(link.href) ? "text-[#b84b34]" : "text-[#5e6c76] hover:text-[#17212b]"}`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
              {isActive(link.href) && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#e66f51]" />}
            </Link>
          ))}
        </nav>

        <Link href="/guias" className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e66f51] px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_8px_18px_rgba(230,111,81,0.22)] transition hover:bg-[#b84b34] lg:ml-5">
          <span className="hidden sm:inline">Começar por um guia</span>
          <span className="sm:hidden">Guias</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="hidden border-t border-[#eef1f3] bg-[#fbfcfc] lg:block">
        <div className="site-container flex h-11 items-center justify-between">
          <div className="flex items-center gap-5">
            {secondaryLinks.slice(0, 3).map((link) => (
              <Link key={link.href} href={link.href} className={`text-[11px] font-semibold transition-colors ${isActive(link.href) ? "text-[#b84b34]" : "text-[#6f7c86] hover:text-[#17212b]"}`}>
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/politicas" className="text-[11px] font-semibold text-[#6f7c86] transition-colors hover:text-[#17212b]">Como usamos os links</Link>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100vh-104px)] overflow-y-auto border-t border-[#e5eaed] bg-white shadow-2xl lg:hidden">
          <nav className="site-container py-5" aria-label="Menu mobile">
            <p className="eyebrow px-1">Escolha um caminho</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {primaryLinks.map((link) => (
                <Link key={link.href} href={link.href} className="rounded-xl bg-[#f5f7f8] px-4 py-3 text-sm font-bold text-[#17212b]">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-6 border-t border-[#e5eaed] pt-5">
              <p className="eyebrow px-1">Conteúdo e confiança</p>
              <div className="mt-2 divide-y divide-[#eef1f3]">
                {secondaryLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="flex items-center justify-between py-3 text-sm font-semibold text-[#34414d]">
                    {link.label}
                    <ArrowRight size={15} className="text-[#e66f51]" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-[#17212b] p-4 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#ffc5b6]">Transparência</p>
              <p className="mt-2 text-sm leading-6 text-white/70">Alguns links podem gerar comissão, sem custo adicional. A compra acontece diretamente no marketplace.</p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
