import Link from "next/link";
import { CATEGORY_LABELS, SITE, allCategories } from "@/data/products";

const contentLinks = [
  { href: "/guias", label: "Guias de compra" },
  { href: "/comparativos", label: "Comparativos" },
  { href: "/reviews", label: "Reviews" },
  { href: "/como-avaliamos-os-produtos", label: "Como avaliamos" },
  { href: "/sobre", label: "Sobre a curadoria" },
  { href: "/politicas", label: "Políticas e transparência" },
  { href: "/contato", label: "Contato" },
];

export default function Footer() {
  const whatsappLink = `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[#e5eaed] bg-white" role="contentinfo">
      <div className="site-container py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1.1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-[#17212b]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17212b] text-white" aria-hidden="true">⌂</span>
              <span className="font-serif text-lg font-semibold tracking-[-0.03em]">Loja de Móveis Marília</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#6f7c86]">Portal independente de curadoria. Organizamos informações úteis para você comparar móveis e eletrodomésticos antes de abrir uma oferta no marketplace.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#dff4ed] px-3.5 py-2 text-xs font-extrabold text-[#276c5b] transition hover:bg-[#c9eee2]">Falar no WhatsApp</a>
              <a href={`mailto:${SITE.email}`} className="rounded-full border border-[#d8e0e4] px-3.5 py-2 text-xs font-extrabold text-[#34414d] transition hover:border-[#e66f51]">Enviar e-mail</a>
            </div>
          </div>

          <nav aria-labelledby="footer-categories">
            <h2 id="footer-categories" className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#b84b34]">Categorias</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
              {allCategories.slice(0, 12).map((category) => (
                <li key={category}><Link href={`/categoria/${category}`} className="text-sm text-[#6f7c86] transition hover:text-[#17212b]">{CATEGORY_LABELS[category]}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-content">
            <h2 id="footer-content" className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#b84b34]">Conteúdo</h2>
            <ul className="mt-4 space-y-3">
              {contentLinks.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-[#6f7c86] transition hover:text-[#17212b]">{link.label}</Link></li>)}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#b84b34]">Transparência</h2>
            <p className="mt-4 text-sm leading-7 text-[#6f7c86]">Alguns links são de afiliado e podem gerar comissão para o portal, sem custo adicional para você. A venda, o pagamento, o frete, a entrega e a garantia são tratados diretamente pelo vendedor.</p>
            <p className="mt-4 text-sm leading-7 text-[#6f7c86]">Base editorial em {SITE.city} — {SITE.region}. Atendimento: <a href={`mailto:${SITE.email}`} className="font-semibold text-[#34414d] underline decoration-[#e66f51]/40 underline-offset-4">{SITE.email}</a>.</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#e5eaed] pt-6 text-xs text-[#8a969e] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {SITE.name}. Conteúdo editorial independente.</p>
          <div className="flex gap-4"><Link href="/sitemap.xml" className="transition hover:text-[#17212b]">Sitemap</Link><Link href="/robots.txt" className="transition hover:text-[#17212b]">Robots</Link><Link href="/politicas" className="transition hover:text-[#17212b]">Políticas</Link></div>
        </div>
      </div>
    </footer>
  );
}
