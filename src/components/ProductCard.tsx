import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  price?: number | null;
  originalPrice?: number | null;
  discount?: number | null;
  badge?: string;
  platform?: string;
  rating?: number | null;
  reviews?: number | null;
  displayImage: string;
  imageHover?: string;
  imageFile?: string;
  affiliateLink: string;
}

export default function ProductCard({
  slug,
  name,
  badge,
  platform,
  rating,
  reviews,
  displayImage,
  affiliateLink,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-[#e5eaed] bg-white transition duration-200 hover:-translate-y-1 hover:border-[#e66f51]/45 hover:shadow-[0_18px_42px_rgba(23,33,43,0.1)]">
      <Link href={`/produto/${slug}`} className="relative block aspect-[4/3] overflow-hidden bg-[#f5f7f8]" aria-label={`Ler a análise de ${name}`}>
        <Image src={displayImage} alt={name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-contain p-5 transition duration-500 group-hover:scale-[1.04]" />
        {badge?.trim() ? <span className="absolute left-3 top-3 rounded-full bg-[#17212b] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-white">{badge}</span> : null}
        {platform ? <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#6f7c86] shadow-sm backdrop-blur">{platform}</span> : null}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {rating != null && rating > 0 ? (
          <p className="flex items-center gap-1.5 text-[11px] text-[#6f7c86]" aria-label={`Nota ${rating.toFixed(1)} de 5${reviews ? ` em ${reviews} avaliações` : ""}`}>
            <span className="text-[#bd8a45]" aria-hidden="true">★</span>
            <span className="font-extrabold text-[#34414d]">{rating.toFixed(1)}</span>
            {reviews ? <span>({reviews.toLocaleString("pt-BR")})</span> : null}
          </p>
        ) : null}

        <Link href={`/produto/${slug}`} className="mt-2">
          <h3 className="line-clamp-2 min-h-[2.65rem] text-[14px] font-extrabold leading-[1.3] tracking-[-0.015em] text-[#17212b] transition-colors group-hover:text-[#b84b34]">{name}</h3>
        </Link>

        <div className="mt-4 rounded-xl bg-[#dff4ed] px-3 py-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#276c5b]">Confira a oferta atual</p>
          <p className="mt-1 text-[10px] leading-4 text-[#4d8174]">Preço, frete, estoque e prazo são confirmados no marketplace.</p>
        </div>

        <div className="mt-auto grid gap-2 pt-4 sm:grid-cols-[0.85fr_1.15fr]">
          <Link href={`/produto/${slug}`} className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d8e0e4] px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#34414d] transition hover:border-[#e66f51] hover:bg-[#fff7f4]">Ler análise</Link>
          <a href={affiliateLink} target="_blank" rel="sponsored nofollow noopener noreferrer" data-product-slug={slug} data-product-name={name} data-cta-position="card-produto" className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#e66f51] px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.08em] text-white transition hover:bg-[#b84b34]">Ver oferta <span aria-hidden="true">↗</span></a>
        </div>
        <p className="mt-3 text-[10px] leading-4 text-[#8a969e]">Link afiliado identificado. Podemos receber comissão, sem custo extra.</p>
      </div>
    </article>
  );
}
