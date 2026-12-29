export default function FranciscoBadge({
  label = "Indicado por",
}: {
  label?: string;
}) {
  return (
    <figure
      aria-label={`${label} Francisco Carlos Santana`}
      className="pointer-events-none absolute right-4 top-4 z-20 flex max-w-[11rem] items-center gap-2.5 rounded-full border border-white/35 bg-black/45 py-1.5 pl-1.5 pr-4 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md sm:right-6 sm:top-6"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/montadores/francisco-marilia.jpg"
        alt="Francisco Carlos Santana"
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-full border-2 border-white/80 object-cover object-[50%_18%]"
      />
      <figcaption className="min-w-0 leading-tight">
        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-white/75">
          {label}
        </span>
        <span className="block text-[13px] font-extrabold">
          Francisco Carlos Santana
        </span>
      </figcaption>
    </figure>
  );
}
