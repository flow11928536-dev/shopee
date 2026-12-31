import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/products";
import { BANNER_GELADEIRAS } from "./banner";

const URL = `${SITE.url}/geladeira-inverter-frost-free`;

export const metadata: Metadata = {
  title: "Melhores geladeiras frost free e inverter por perfil",
  description:
    "Qual a melhor geladeira frost free? Escolha por perfil: custo-benefício, inverter, família, cozinha pequena e premium, com Brastemp ou Consul comparado.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Geladeira inverter frost free: 4 modelos comparados",
    description: "Consumo, capacidade, medidas e prós e contras de Electrolux, Midea e Brastemp inverter frost free.",
    url: URL, siteName: SITE.name, type: "article", locale: "pt_BR",
  },
};

type Modelo = {
  nome: string; selo: string; link: string; foto: string; destaque?: boolean; economia?: boolean;
  specs: [string, string][]; pros: string[]; contras: string[]; veredito: string;
};

const modelos: Modelo[] = [
  {
    nome: "Geladeira Electrolux Frost Free Inverter 380L AutoSense Inox Look IF41S",
    selo: "Melhor para apartamento pequeno", destaque: true,
    link: "https://s.shopee.com.br/8VBVe3poMI", foto: "https://fastshopbr.vtexassets.com/arquivos/ids/4231436/17709775438004.jpg?v=639082247939470000",
    specs: [["Capacidade", "380L (286L refrigerador + 94L freezer)"], ["Consumo", "24,9 kWh/mês"], ["Largura", "≈60,4 cm — cabe em nicho de 60 cm"], ["Tipo", "Duplex frost free, AutoSense, Turbo Freezer"]],
    pros: ["Cabe em nicho estreito de apartamento", "Um dos menores consumos da faixa", "AutoSense ajusta a temperatura sozinho"],
    contras: ["Freezer de 94L é pequeno para quem congela muito", "Interior simples, sem painel externo"],
    veredito: "Para 2 a 3 pessoas em apartamento pequeno, é a escolha mais equilibrada: geladeira electrolux frost free inverter sem ocupar a cozinha inteira.",
  },
  {
    nome: "Geladeira Midea Frost Free Duplex Inverter 394L Inox MDRT533",
    selo: "Maior freezer da faixa",
    link: "https://meli.la/2jqqU6v", foto: "https://mideabr.vtexassets.com/arquivos/ids/185117-1440-auto/01-Geladeira-Frost-Free-Duplex-394L-Inverter-Cor-Prata-Frente.webp?v=639136914081630000&quality=9",
    specs: [["Capacidade", "394L (295L refrigerador + 99L freezer)"], ["Consumo", "25,4 kWh/mês"], ["Medidas", "172 × 59,5 × 71,8 cm"], ["Garantia", "Compressor com 10 anos (fabricante)"], ["Preço conferido", "R$ 3.199,00 em 30/12/2026 — confirme no anúncio"]],
    pros: ["Freezer de 99L, o maior entre os modelos de ~390L", "Largura de 59,5 cm também cabe em nicho de 60 cm", "Boa relação espaço por real gasto"],
    contras: ["Rede de assistência menos capilar que Electrolux e Brastemp — confira na sua cidade", "Marca menos conhecida em geladeiras no Brasil"],
    veredito: "Quem congela marmita, carne do mês e sorvete sente a diferença dos 99L de freezer. Só confirme assistência técnica perto de você antes.",
  },
  {
    nome: "Geladeira Brastemp Frost Free Duplex Inverter 415L Branca BRM51MB",
    selo: "Refrigerador espaçoso", economia: true,
    link: "https://s.shopee.com.br/60UAflwOgy", foto: "https://whirlpool.vteximg.com.br/arquivos/Brastemp_Geladeira_BRM51MB_Imagem_3_4_2.jpg",
    specs: [["Capacidade", "415L"], ["Tipo", "Duplex frost free inverter, branca"], ["Uso", "Família de 4 a 5 pessoas"], ["Voltagem", "127V ou 220V — confira no anúncio"]],
    pros: ["415L atendem família maior sem partir para inverse", "Assistência Brastemp é das mais fáceis de achar", "Branca costuma sair mais barata que inox"],
    contras: ["Freezer menor em proporção ao tamanho total", "Confira altura e profundidade no seu espaço antes"],
    veredito: "Geladeira brastemp frost free de 415 litros para quem quer espaço de refrigerador e assistência fácil, sem pagar pelo acabamento inox.",
  },
  {
    nome: "Geladeira Electrolux Frost Free Inverse Inverter 490L Inox Look IB51S",
    selo: "Freezer gigante e ergonomia",
    link: "https://s.shopee.com.br/1W1lJYCSC9", foto: "https://fastshopbr.vtexassets.com/arquivos/ids/3896130/17622935764247.jpg?v=639059191770100000",
    specs: [["Capacidade", "490L (323L refrigerador + 167L freezer)"], ["Medidas", "189,5 × 69,9 × 74,9 cm"], ["Tipo", "Inverse: freezer embaixo, AutoSense"], ["Consumo", "Confira a etiqueta no anúncio (fontes divergem)"]],
    pros: ["Freezer de 167L: compra do mês inteira cabe", "Inverse deixa o refrigerador na altura dos olhos", "490L para família grande que cozinha em casa"],
    contras: ["Grande: quase 70 cm de largura e 190 cm de altura", "Preço bem acima dos modelos de 380–415L"],
    veredito: "A geladeira inverse 490 litros é para quem tem espaço e usa freezer de verdade. Meça porta, elevador e nicho antes de fechar.",
  },
];

const faqs: [string, string][] = [
  ["Geladeira inverter vale a pena?", "Vale se a diferença de preço para um modelo comum for pequena e você for ficar anos com ela. Compare o consumo em kWh/mês da etiqueta, não só a palavra inverter no nome."],
  ["Inverter e frost free são a mesma coisa?", "Não. Inverter é o compressor de velocidade variável, que economiza energia e faz menos ruído. Frost free é o sistema que evita gelo e degelo manual. Os 4 modelos desta página têm os dois."],
  ["Quantos litros para cada família?", "2 a 3 pessoas: 350 a 400L. 4 a 5 pessoas: 415 a 490L. Quem congela muito deve olhar o tamanho do freezer, não só o total."],
  ["Geladeira inverter é bivolt?", "Não. Esses modelos são 127V ou 220V. Confira a voltagem da sua casa e a opção escolhida no anúncio antes de pagar."],
  ["Cabe em nicho de 60 cm?", "A Electrolux IF41S (≈60,4 cm) e a Midea MDRT533 (59,5 cm) foram feitas para isso. Meça também profundidade e deixe folga de ventilação nas laterais e atrás."],
  ["Geladeira Brastemp ou Consul, qual a melhor?", "Depende do modelo, não só da marca: as duas são do mesmo grupo (Whirlpool). No comparativo desta página, a Consul CRM53MK de 455L atende quem quer duplex inverter espaçosa; a Brastemp BRE66AK inverse de 500L atende quem quer freezer embaixo e mais capacidade. Compare litros do freezer, medidas, voltagem e assistência na sua cidade."],
  ["Qual a melhor geladeira frost free custo-benefício?", "Para a maioria das casas, um duplex inverter de 380 a 415 litros equilibra preço, consumo e espaço. Nesta página, a Midea 394L se destaca pelo freezer de 99L e a Brastemp 415L pelo refrigerador espaçoso; confirme preço e voltagem no anúncio."],
  ["Inverter dá mais defeito?", "Tem placa eletrônica, então prefira marca com assistência na sua cidade e, se a rede elétrica oscila muito, considere um protetor de surto."],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ItemList", name: "Geladeiras inverter frost free comparadas", url: URL,
      itemListElement: modelos.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.nome })) },
    { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function GeladeiraInverterFrostFreePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#241E19]">
      <style>{`
        @keyframes destaque-neon { 0%,100% { box-shadow: 0 0 0 2px #22c55e, 0 0 18px rgba(34,197,94,.55); } 50% { box-shadow: 0 0 0 3px #4ade80, 0 0 34px rgba(74,222,128,.9); } }
        .card-destaque { border-color: #22c55e !important; animation: destaque-neon 1.8s ease-in-out infinite; }
        @keyframes destaque-laranja { 0%,100% { box-shadow: 0 0 0 2px #f97316, 0 0 18px rgba(249,115,22,.5); } 50% { box-shadow: 0 0 0 3px #fb923c, 0 0 34px rgba(251,146,60,.85); } }
        .card-economia { border-color: #f97316 !important; animation: destaque-laranja 1.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .card-destaque { animation: none; box-shadow: 0 0 0 3px #22c55e, 0 0 22px rgba(34,197,94,.6); } .card-economia { animation: none; box-shadow: 0 0 0 3px #f97316, 0 0 22px rgba(249,115,22,.55); } }
      `}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="border-b border-[#E5DDD3] bg-[#F1E9DE]">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-[#817466]">
            <Link href="/" className="hover:underline">Início</Link><span className="mx-2">/</span>
            <Link href="/categoria/cozinhas" className="hover:underline">Cozinhas</Link><span className="mx-2">/</span>
            <span aria-current="page">Geladeira inverter frost free</span>
          </nav>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#A08055]">Guia de compra</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-light leading-tight md:text-5xl">
            Geladeira inverter frost free: 4 modelos comparados sem enrolação
          </h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-[#62584E] md:text-lg">
            Resposta rápida: apartamento pequeno, Electrolux 380L. Freezer grande sem gastar muito,
            Midea 394L. Família de 4 a 5, Brastemp 415L. Espaço e freezer de verdade, Electrolux
            inverse 490L. Abaixo, consumo, medidas, prós e contras de cada uma — análise da ficha
            técnica e de reclamações públicas, sem testar os produtos pessoalmente.
          </p>
          <p className="mt-4 max-w-3xl text-sm text-[#817466]">
            Divulgação: alguns links são de afiliado. Podemos ganhar comissão se você comprar por
            eles, sem custo adicional para você. Preço, frete e prazo mudam — confirme no anúncio.
          </p>
          <p className="mt-3 text-sm text-[#817466]">Página atualizada em 31 de dezembro de 2026.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BANNER_GELADEIRAS} alt="Geladeira frost free inox em cozinha moderna com armários de madeira" className="mt-8 aspect-[8/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <h2 className="font-serif text-3xl font-light">Escolha rápida por perfil</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#E5DDD3] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-[#E5DDD3] bg-[#F7F1E9]"><th className="p-4">Perfil</th><th className="p-4">Modelo indicado</th><th className="p-4">Serve para você se</th><th className="p-4">Ponto de atenção</th><th className="p-4">Oferta</th></tr></thead>
            <tbody>
              {[
                ["Cozinha pequena", "Electrolux IF41S 380L", "Seu nicho tem cerca de 60 cm e são 2 a 3 pessoas", "Freezer de 94L", modelos[0].link],
                ["Custo-benefício / freezer maior", "Midea MDRT533 394L", "Você congela marmita e compra do mês", "Confira assistência na sua cidade", modelos[1].link],
                ["Família 4 a 5 pessoas", "Brastemp BRM51MB 415L", "Você quer refrigerador espaçoso e assistência fácil", "Confira altura e profundidade", modelos[2].link],
                ["Família grande / inverse", "Electrolux IB51S 490L", "Você tem espaço e usa freezer de verdade", "Quase 70 cm de largura e 190 cm de altura", modelos[3].link],
                ["Premium side by side", "Samsung Family Hub 608L", "Você quer geladeira grande e conectada para família grande", "Meça porta, elevador e nicho; confira voltagem", "https://link.amazon/B0fRQ2Ypr"],
                ["Premium multidoor", "Electrolux Multidoor 590L IM8B", "Você quer multidoor espaçosa com AutoSense", "Confira voltagem (127V no cadastro) e medidas", "https://link.amazon/B0gxPCiBc"],
              ].map(([perfil, modelo, serve, atencao, link]) => (
                <tr key={perfil} className="border-b border-[#EFE8DD] last:border-0">
                  <td className="p-4 font-medium">{perfil}</td><td className="p-4">{modelo}</td><td className="p-4">{serve}</td><td className="p-4">{atencao}</td>
                  <td className="p-4"><a href={link} target="_blank" rel="sponsored nofollow noopener noreferrer" className="font-semibold text-[#8B6A43] hover:underline">Ver preço atual</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[#817466]">Modelos premium do catálogo: veja também as fichas da <Link href="/produto/geladeira-samsung-side-by-side-family-hub-rs58t5561b1-608-litros" className="font-semibold text-[#8B6A43] hover:underline">Samsung Family Hub 608L</Link> e da <Link href="/produto/geladeira-electrolux-multidoor-efficient-autosense-590-litros-im8b" className="font-semibold text-[#8B6A43] hover:underline">Electrolux Multidoor 590L</Link>. Preço final é o do anúncio.</p>

        <h2 className="mt-12 font-serif text-3xl font-light">Tabela comparativa</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#E5DDD3] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-[#E5DDD3] bg-[#F7F1E9]">
              <th className="p-4">Modelo</th><th className="p-4">Capacidade</th><th className="p-4">Destaque</th><th className="p-4">Oferta</th>
            </tr></thead>
            <tbody>
              {modelos.map((m) => (
                <tr key={m.nome} className="border-b border-[#EFE8DD] last:border-0">
                  <td className="p-4 font-medium">{m.nome}</td>
                  <td className="p-4">{m.specs[0][1]}</td>
                  <td className="p-4">{m.selo}</td>
                  <td className="p-4"><a href={m.link} target="_blank" rel="sponsored nofollow noopener noreferrer" className="font-semibold text-[#8B6A43] hover:underline">Aproveitar oferta</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {modelos.map((m) => (
            <article key={m.nome} className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white p-6 ${m.destaque ? "card-destaque" : m.economia ? "card-economia" : "border-[#E5DDD3] shadow-[0_5px_20px_rgba(38,29,20,0.03)]"}`}>
              <a href={m.link} target="_blank" rel="sponsored nofollow noopener noreferrer" aria-label={`Aproveitar oferta: ${m.nome}`} className="-mx-6 -mt-6 mb-5 block bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.foto} alt={m.nome} loading="lazy" className="aspect-square w-full object-contain" />
              </a>
              {m.destaque && (<span className="absolute left-4 top-4 z-10 rounded-full bg-green-500 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">★ Melhor opção no momento</span>)}
              {m.economia && (<span className="absolute left-4 top-4 z-10 rounded-full bg-orange-500 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">💰 Se você quer economizar</span>)}
              <span className="w-fit rounded-full bg-[#241E19] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">{m.selo}</span>
              <h2 className="mt-4 text-xl font-semibold leading-snug">{m.nome}</h2>
              <dl className="mt-4 space-y-1.5 text-sm text-[#51483F]">
                {m.specs.map(([k, v]) => (<div key={k} className="flex gap-2"><dt className="font-semibold">{k}:</dt><dd>{v}</dd></div>))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {m.pros.map((p) => (<span key={p} className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800">✓ {p}</span>))}
                {m.contras.map((c) => (<span key={c} className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-800">✕ {c}</span>))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#62584E]">{m.veredito}</p>
              <a href={m.link} target="_blank" rel="sponsored nofollow noopener noreferrer"
                 className="mt-5 inline-flex items-center justify-center rounded-full bg-[#241E19] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#A08055]">
                Aproveitar oferta
              </a>
            </article>
          ))}
        </div>

        <section id="brastemp-ou-consul" className="mt-14 rounded-3xl border border-[#E5DDD3] bg-white p-6 md:p-8">
          <h2 className="font-serif text-3xl font-light">Geladeira Brastemp ou Consul, qual a melhor?</h2>
          <p className="mt-4 leading-relaxed text-[#51483F]">Resposta direta: não existe marca vencedora em todos os modelos, porque Brastemp e Consul pertencem ao mesmo grupo, a Whirlpool. A escolha certa compara o modelo: capacidade total e do freezer, medidas do nicho, voltagem, consumo em kWh/mês e assistência técnica na sua cidade. No comparativo que mantemos aqui, a <strong>Consul CRM53MK duplex inverter de 455 litros</strong> serve para quem quer geladeira espaçosa no formato tradicional, com freezer em cima; a <strong>Brastemp BRE66AK inverse de 500 litros</strong> serve para quem quer mais capacidade e o freezer embaixo, deixando o refrigerador na altura dos olhos. Se o seu nicho é estreito, nenhuma das duas é a primeira opção: volte aos modelos de 380 a 394 litros da tabela acima.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="https://s.shopee.com.br/115RSAuEVC" target="_blank" rel="sponsored nofollow noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#241E19] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#A08055]">Ver preço atual — Consul 455L</a>
            <a href="https://link.amazon/B0hgI3cGx" target="_blank" rel="sponsored nofollow noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#241E19] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#A08055]">Ver preço atual — Brastemp 500L</a>
          </div>
          <p className="mt-4 text-sm text-[#817466]">Fichas completas: <Link href="/produto/geladeira-consul-frost-free-455l-inox-duplex-inverter-crm53mk" className="font-semibold text-[#8B6A43] hover:underline">Consul CRM53MK 455L</Link> e <Link href="/produto/geladeira-brastemp-b-smart-frost-free-inverse-500-litros-bre66ak" className="font-semibold text-[#8B6A43] hover:underline">Brastemp BRE66AK 500L</Link>. Confirme medidas, voltagem, preço e prazo no anúncio.</p>
        </section>

        <section className="mt-14 rounded-3xl border border-[#E5DDD3] bg-white p-6 md:p-8">
          <h2 className="font-serif text-3xl font-light">Como escolher sem errar</h2>
          <div className="mt-5 grid gap-5 text-sm leading-relaxed text-[#51483F] md:grid-cols-3">
            <p><strong>Meça o nicho.</strong> Largura, altura, profundidade e o caminho até a cozinha (porta, corredor, elevador). Deixe folga para ventilação e abertura das portas.</p>
            <p><strong>Confira a voltagem.</strong> Nenhum desses modelos é bivolt. Escolher 127V numa casa 220V é o erro mais comum — e o mais caro.</p>
            <p><strong>Olhe o freezer.</strong> Litro total engana. Quem faz compra do mês precisa de freezer grande; quem compra toda semana, de refrigerador espaçoso.</p>
          </div>
          <p className="mt-6 text-sm text-[#51483F]">
            Montando a cozinha? Veja também nossas{" "}
            <Link href="/categoria/cozinhas" className="font-semibold text-[#8B6A43] hover:underline">cozinhas compactas e moduladas</Link>{" "}
            e o comparativo de{" "}
            <Link href="/categoria/geladeiras" className="font-semibold text-[#8B6A43] hover:underline">todas as geladeiras do catálogo</Link>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-3xl font-light">Perguntas frequentes</h2>
          <div className="mt-5 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-[#E5DDD3] bg-white p-5">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-[#62584E]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm text-[#817466]">
          Curadoria de Francisco Carlos Santana, com 27 anos de experiência montando móveis em
          Marília-SP. Não testamos cada geladeira pessoalmente: comparamos ficha técnica do
          fabricante e relatos públicos. Confirme medidas, voltagem, preço e prazo no anúncio.
        </p>
      </div>
    </main>
  );
}
