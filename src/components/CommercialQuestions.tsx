import { SITE } from "@/data/products";

export interface CommercialQuestion {
  question: string;
  answer: string;
}

/**
 * Bloco de perguntas comerciais no topo da página (ajuste Search Console
 * 01/01/2027): responde preço, entrega, montagem e parcelamento com
 * critério, sem inventar valor, estoque, prazo ou condição. A compra é
 * no marketplace/vendedor do anúncio atual; aqui é curadoria.
 */
export default function CommercialQuestions({
  title,
  items,
  whatsappText,
}: {
  title: string;
  items: CommercialQuestion[];
  whatsappText: string;
}) {
  if (items.length === 0) return null;
  return (
    <section
      aria-label={title}
      className="mt-8 rounded-3xl border border-[#eadbc9] bg-[#fffaf3] p-5 sm:p-6"
    >
      <h2 className="text-xl font-extrabold tracking-tight text-[#17212b] sm:text-2xl">
        {title}
      </h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.question}>
            <dt className="font-extrabold text-[#17212b]">{item.question}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[#51483f]">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm text-[#51483f]">
        Quer ajuda para escolher pelo tamanho do seu ambiente?{" "}
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-extrabold text-[#b84b34] hover:underline"
        >
          Chame no WhatsApp →
        </a>
      </p>
    </section>
  );
}
