import Link from "next/link";
import {INFO_PRODUCTS,INFO_CATEGORIES,PROFESSIONS} from "@/data/informatica";
import {Disclosure,Grid,CategoryLinks,GamerExisting,Faq,INFO_FAQ,JsonLd} from "@/components/Informatica";
import {FilterBar} from "@/components/InformaticaFilter";

export const PAGE_SIZE=40;
export const TOTAL_PAGES=Math.ceil(INFO_PRODUCTS.length/PAGE_SIZE);
export const hubUrl=(page:number)=>page<=1?"https://www.lojademoveismarilia.com.br/informatica-e-setup":`https://www.lojademoveismarilia.com.br/informatica-e-setup/pagina/${page}`;
const hubPath=(page:number)=>page<=1?"/informatica-e-setup":`/informatica-e-setup/pagina/${page}`;

function Pagination({page}:{page:number}){
 const pages=Array.from({length:TOTAL_PAGES},(_,i)=>i+1);
 const base="rounded-xl border px-4 py-2 font-bold";
 return <nav aria-label="Páginas de produtos de informática" className="mt-10 flex flex-wrap items-center gap-2">
  {page>1?<Link href={hubPath(page-1)} rel="prev" className={`${base} bg-white hover:bg-neutral-100`}>← Anterior</Link>:null}
  {pages.map(n=>n===page
   ?<span key={n} aria-current="page" className={`${base} bg-neutral-900 text-white`}>{n}</span>
   :<Link key={n} href={hubPath(n)} className={`${base} bg-white hover:bg-neutral-100`}>{n}</Link>)}
  {page<TOTAL_PAGES?<Link href={hubPath(page+1)} rel="next" className={`${base} bg-white hover:bg-neutral-100`}>Próxima →</Link>:null}
  <span className="ml-2 text-sm font-semibold text-neutral-600">Página {page} de {TOTAL_PAGES}</span>
 </nav>;
}

export function InformaticaHub({page}:{page:number}){
 const start=(page-1)*PAGE_SIZE;
 const items=INFO_PRODUCTS.slice(start,start+PAGE_SIZE);
 const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
  {"@type":"ListItem",position:1,name:"Início",item:"https://www.lojademoveismarilia.com.br/"},
  {"@type":"ListItem",position:2,name:"Informática e Setup",item:hubUrl(1)},
  ...(page>1?[{"@type":"ListItem",position:3,name:`Página ${page}`,item:hubUrl(page)}]:[])]};
 return <main className="mx-auto max-w-7xl px-4 py-10">
  <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage",name:page>1?`Informática e Setup - página ${page}`:"Informática e Setup",url:hubUrl(page)}}/>
  <JsonLd data={breadcrumb}/>
  <p className="font-bold text-emerald-700">Informática, PC gamer, home office e setup</p>
  <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-3">{page>1?`Informática e setup: mais produtos (página ${page} de ${TOTAL_PAGES})`:"Informática e setup para montar sem comprar peça errada"}</h1>
  <p className="text-lg text-neutral-700 mt-5 max-w-4xl">Placa-mãe, processador Ryzen, placa de vídeo RTX, monitor gamer, headset, mouse sem fio, suporte de monitor, mousepad grande, hub USB-C, mesa gamer e cadeira gamer em uma seleção simples, com compatibilidade explicada em português claro.</p>
  {page===1?<section className="mt-8 max-w-4xl space-y-4 text-neutral-700">
   <h2 className="text-2xl font-extrabold text-neutral-900">Como usar esta seleção sem comprar peça errada</h2>
   <p>Esta página é para quem vai montar ou melhorar um computador para jogo, trabalho, estudo ou home office e quer comparar opções sem cair em incompatibilidade. Comece pelo uso: PC gamer pede placa de vídeo, fonte com margem e monitor condizente; computador de escritório prioriza processador com vídeo integrado, SSD e memória em dual channel; setup de trabalho pede mesa, cadeira, suporte de monitor e periféricos confortáveis.</p>
   <p>Antes de pagar, confira compatibilidade peça a peça: soquete do processador com a placa-mãe, memória DDR4 ou DDR5, tamanho da placa de vídeo e do cooler dentro do gabinete, potência e conectores da fonte, tipo de SSD (NVMe ou SATA) e conexões do monitor. Compare preço final com frete, ficha técnica do anúncio e avaliações de quem comprou, e desconfie de preço muito abaixo do mercado. Cada card abaixo traz ponto forte, ponto de atenção e compatibilidade para ajudar nessa conferência.</p>
  </section>:null}
  <div className="mt-6"><Disclosure/></div>
  <div className="mt-8"><CategoryLinks/></div>
  {page===1?<section className="mt-12 grid gap-5 md:grid-cols-3">{INFO_CATEGORIES.map(c=><Link key={c.slug} href={`/informatica/${c.slug}`} className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow"><h2 className="text-xl font-extrabold">{c.title}</h2><p className="mt-2 text-neutral-700">{c.meta}</p></Link>)}</section>:null}
  <section className="mt-14">
   <h2 className="text-3xl font-extrabold mb-3">Produtos de informática e periféricos selecionados{page>1?` - página ${page}`:""}</h2>
   <p className="mb-6 text-neutral-700">São {INFO_PRODUCTS.length} produtos reais com links de afiliado conferidos: placa-mãe, processador, memória RAM, SSD, placa de vídeo, fonte, gabinete, cooler, pasta térmica, monitor, teclado, mouse, headset, notebook, impressora, rede Wi-Fi, nobreak e móveis para setup. Mostrando {start+1} a {start+items.length} de {INFO_PRODUCTS.length}. Use a busca nesta página, navegue pelas páginas ou entre direto na categoria para ver todos os produtos daquele tipo.</p>
   <FilterBar categories={INFO_CATEGORIES}/>
   <Grid items={items}/>
   <Pagination page={page}/>
  </section>
  {page===1?<GamerExisting/>:null}
  {page===1?<section className="mt-14"><h2 className="text-3xl font-extrabold mb-5">Mesas por profissão e uso</h2><div className="flex flex-wrap gap-3">{PROFESSIONS.map(p=><Link key={p.slug} href={`/guia/${p.slug}`} className="rounded-full border bg-white px-5 py-3 font-bold">{p.title}</Link>)}</div></section>:null}
  <Faq items={INFO_FAQ}/>
 </main>;
}
