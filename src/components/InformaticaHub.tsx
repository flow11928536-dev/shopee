import type {Metadata} from "next";
import Link from "next/link";
import {INFO_PRODUCTS,INFO_CATEGORIES,PROFESSIONS} from "@/data/informatica";
import {Disclosure,Grid,CategoryLinks,GamerExisting,Faq,INFO_FAQ,JsonLd} from "@/components/Informatica";
import {FilterBar} from "@/components/InformaticaFilter";

export const PAGE_SIZE=40;
export const TOTAL_PAGES=Math.ceil(INFO_PRODUCTS.length/PAGE_SIZE);
export const hubUrl=(page:number)=>page<=1?"https://www.lojademoveismarilia.com.br/informatica-e-setup":`https://www.lojademoveismarilia.com.br/informatica-e-setup/pagina/${page}`;
const hubPath=(page:number)=>page<=1?"/informatica-e-setup":`/informatica-e-setup/pagina/${page}`;


const OG_IMAGE={url:"https://www.lojademoveismarilia.com.br/banners/b_ultra_realistic_gami.jpeg",width:3136,height:1344,alt:"Setup gamer com mesa, cadeira e computador - informática e setup na Loja de Móveis Marília",type:"image/jpeg"};
export function hubMetadata(page:number):Metadata{
 const title=page>1?`Informática e Setup: produtos selecionados - página ${page}`:"Informática e setup: peças e periféricos";
 const description=page>1?`Página ${page} da seleção de informática e setup: peças de computador, periféricos, monitores, notebooks e móveis para setup com compatibilidade explicada.`:"Peças de computador, periféricos, monitores e notebooks com compatibilidade explicada por categoria. Confira preço e garantia no anúncio atual.";
 return{title,description,keywords:"informática, setup gamer, montar computador, peças de computador, periféricos gamer, PC gamer, home office",alternates:{canonical:hubUrl(page)},
 openGraph:{type:"website",siteName:"Loja de Móveis Marília",locale:"pt_BR",url:hubUrl(page),title:`${title} | Loja de Móveis Marília`,description,images:[OG_IMAGE]},
 twitter:{card:"summary_large_image",title:`${title} | Loja de Móveis Marília`,description,images:[OG_IMAGE.url]}};
}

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
  <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage",name:page>1?`Informática e Setup - página ${page}`:"Informática e Setup",description:"Seleção de peças de computador, periféricos, monitores, notebooks e móveis para setup com compatibilidade explicada e links de afiliado.",url:hubUrl(page),inLanguage:"pt-BR",datePublished:"2026-12-30",dateModified:"2026-12-30",author:{"@type":"Organization",name:"Loja de Móveis Marília",url:"https://www.lojademoveismarilia.com.br/"},publisher:{"@type":"Organization",name:"Loja de Móveis Marília",url:"https://www.lojademoveismarilia.com.br/"},about:["informática","setup gamer","peças de computador","periféricos","home office"],isPartOf:{"@type":"WebSite",name:"Loja de Móveis Marília",url:"https://www.lojademoveismarilia.com.br/"}}}/>
  <JsonLd data={breadcrumb}/>
  {page===1?<JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:INFO_FAQ.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}}/>:null}
  <nav aria-label="Você está aqui" className="mb-4 text-sm font-semibold text-neutral-600"><Link href="/" className="underline">Início</Link> <span aria-hidden="true">›</span> {page>1?<><Link href="/informatica-e-setup" className="underline">Informática e Setup</Link> <span aria-hidden="true">›</span> <span aria-current="page">Página {page}</span></>:<span aria-current="page">Informática e Setup</span>}</nav>
  <p className="font-bold text-emerald-700">Informática, PC gamer, home office e setup</p>
  <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-3">{page>1?`Informática e setup: mais produtos (página ${page} de ${TOTAL_PAGES})`:"Informática e setup para montar sem comprar peça errada"}</h1>
  <p className="text-lg text-neutral-700 mt-5 max-w-4xl">Placa-mãe, processador Ryzen, placa de vídeo RTX, monitor gamer, headset, mouse sem fio, suporte de monitor, mousepad grande, hub USB-C, mesa gamer e cadeira gamer em uma seleção simples, com compatibilidade explicada em português claro.</p>
  {page===1?<>
  <p className="mt-5 max-w-4xl rounded-2xl border bg-white p-5 text-neutral-800"><strong>Resposta direta:</strong> nesta página você encontra peças de computador, periféricos, monitores, notebooks e móveis para setup gamer e home office, selecionados com critério de compatibilidade explicada em português claro. Serve para quem vai montar ou melhorar o PC sem comprar peça errada: cada produto traz ponto forte, ponto de atenção e o que conferir antes de pagar.</p>
  <p className="mt-3 text-sm font-semibold text-neutral-600">Página atualizada em 30 de dezembro de 2026.</p>
  <nav aria-label="Atalhos por objetivo" className="mt-6 grid gap-3 sm:grid-cols-3">
   <Link href="/moveis-gamer" className="rounded-2xl bg-neutral-900 p-5 text-white hover:bg-neutral-700"><span className="block text-lg font-extrabold">Setup Gamer</span><span className="text-sm text-neutral-200">Mesa, cadeira e peças para jogar</span></Link>
   <Link href="/informatica/moveis-setup" className="rounded-2xl bg-emerald-700 p-5 text-white hover:bg-emerald-600"><span className="block text-lg font-extrabold">Home Office</span><span className="text-sm text-emerald-50">Mesa, cadeira e conforto para trabalhar</span></Link>
   <Link href="/informatica/perifericos-setup" className="rounded-2xl border bg-white p-5 hover:bg-neutral-100"><span className="block text-lg font-extrabold">Periféricos</span><span className="text-sm text-neutral-600">Teclado, mouse, headset e suportes</span></Link>
  </nav>
  <section className="mt-10 max-w-4xl">
   <h2 className="text-2xl font-extrabold">Critério de compra por categoria</h2>
   <div className="mt-4 space-y-4 text-neutral-700">
    <p><strong>Escrivaninha e mesa de setup:</strong> para 2 monitores, tampo a partir de 120cm de largura e estrutura firme, porque tampo fino empena no centro com o peso. Meça largura, profundidade e altura livre para as pernas antes de comprar.</p>
    <p><strong>Cadeira gamer e ergonômica:</strong> confira pistão, rodízios, apoio lombar e regulagem de braços e altura. Para o dia todo de trabalho, regulagem vale mais que visual; cadeira sem ajuste cansa em poucas horas.</p>
    <p><strong>Monitor para trabalho e jogo:</strong> 24 a 27 polegadas atendem a maioria dos setups; confira entradas HDMI ou DisplayPort e furação VESA se for usar suporte articulado. Taxa de atualização alta só faz sentido se a placa de vídeo acompanhar.</p>
    <p><strong>Teclado, mouse e headset:</strong> priorize conforto e conexão estável. Mouse sem fio bom não falha no meio do uso, teclado confortável evita dor no pulso e headset com microfone claro importa para reunião e jogo em equipe.</p>
    <p><strong>Peças de PC:</strong> compatibilidade manda. Soquete do processador com a placa-mãe, memória DDR4 ou DDR5, fonte com margem e conectores certos e espaço no gabinete para placa de vídeo e cooler.</p>
   </div>
  </section>
  </>:null}
  {page===1?<section className="mt-8 max-w-4xl space-y-4 text-neutral-700">
   <h2 className="text-2xl font-extrabold text-neutral-900">Como usar esta seleção sem comprar peça errada</h2>
   <p>Esta página é para quem vai montar ou melhorar um computador para jogo, trabalho, estudo ou home office e quer comparar opções sem cair em incompatibilidade. Comece pelo uso: PC gamer pede placa de vídeo, fonte com margem e monitor condizente; computador de escritório prioriza processador com vídeo integrado, SSD e memória em dual channel; setup de trabalho pede mesa, cadeira, suporte de monitor e periféricos confortáveis.</p>
   <p>Antes de pagar, confira compatibilidade peça a peça: soquete do processador com a placa-mãe, memória DDR4 ou DDR5, tamanho da placa de vídeo e do cooler dentro do gabinete, potência e conectores da fonte, tipo de SSD (NVMe ou SATA) e conexões do monitor. Compare preço final com frete, ficha técnica do anúncio e avaliações de quem comprou, e desconfie de preço muito abaixo do mercado. Cada card abaixo traz ponto forte, ponto de atenção e compatibilidade para ajudar nessa conferência.</p>
  </section>:null}
  <div className="mt-6"><Disclosure/></div>
  {page===1?<section className="mt-10 max-w-4xl">
   <h2 className="text-2xl font-extrabold">Resumo rápido: qual produto escolher em cada situação</h2>
   <ul className="mt-4 space-y-2 text-neutral-700 list-disc pl-5">
    <li><strong>PC para estudo e escritório:</strong> processador com vídeo integrado, SSD e 16GB de RAM em dual channel resolvem sem placa de vídeo no começo.</li>
    <li><strong>PC gamer Full HD:</strong> placa de vídeo dedicada, fonte com margem de potência e monitor de 24 a 27 polegadas com boa taxa de atualização.</li>
    <li><strong>Home office confortável:</strong> cadeira com regulagem, suporte de monitor na altura dos olhos, teclado e mouse sem fio e um hub USB-C para organizar os cabos.</li>
    <li><strong>Notebook lento:</strong> antes de trocar o aparelho, veja se SSD e mais memória RAM resolvem; confira se o modelo aceita upgrade.</li>
    <li><strong>Setup pequeno:</strong> mesa compacta, suporte articulado de monitor e organizadores de cabo liberam espaço sem trocar tudo.</li>
   </ul>
   <h2 className="text-2xl font-extrabold mt-10">O que verificar antes de comprar</h2>
   <ul className="mt-4 space-y-2 text-neutral-700 list-disc pl-5">
    <li>Compatibilidade entre processador e placa-mãe: soquete e versão de BIOS.</li>
    <li>Memória DDR4 ou DDR5, conforme a placa-mãe; não são intercambiáveis.</li>
    <li>Tamanho do gabinete para a placa-mãe, altura do cooler e comprimento da placa de vídeo.</li>
    <li>Fonte: potência com margem, certificação e conectores que a placa de vídeo pede.</li>
    <li>Monitor: entradas HDMI ou DisplayPort compatíveis e suporte VESA se for usar braço articulado.</li>
    <li>Mesa do setup: largura, profundidade e altura para monitor, teclado e cadeira caberem com conforto.</li>
    <li>Notebook: conexões disponíveis (USB, HDMI, rede) e possibilidade de upgrade de SSD e RAM.</li>
    <li>Garantia, reputação do vendedor e preço final com frete antes de fechar.</li>
   </ul>
   <p className="mt-4 text-sm text-neutral-600">Esta seleção organiza produtos e pontos de atenção a partir das fichas dos anúncios; não é teste prático de laboratório. Confira sempre a ficha completa do anúncio antes de pagar.</p>
  </section>:null}
  <div className="mt-8"><CategoryLinks/></div>
  {page===1?<section className="mt-12 grid gap-5 md:grid-cols-3">{INFO_CATEGORIES.map(c=><Link key={c.slug} href={`/informatica/${c.slug}`} className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow"><h2 className="text-xl font-extrabold">{c.title}</h2><p className="mt-2 text-neutral-700">{c.meta}</p></Link>)}</section>:null}
  {page===1?<section className="mt-14" aria-labelledby="picks-intencao">
   <h2 id="picks-intencao" className="text-3xl font-extrabold mb-3">Escolha pelo seu objetivo</h2>
   <p className="mb-6 max-w-4xl text-neutral-700">Em vez de rolar 200 produtos, comece pela sua intenção. A seleção é feita a partir das fichas técnicas e das informações dos anúncios, com compatibilidade explicada — não é teste de laboratório e não é assinada como curadoria de montagem de móveis.</p>
   <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    {[
     {titulo:"Montar o PC do zero, sem incompatibilidade",serve:"Serve para você se ainda não comprou nenhuma peça e quer a ordem certa de escolha.",atencao:"Não serve se você já tem placa-mãe ou processador: comece conferindo soquete e DDR4/DDR5.",href:"/guia/como-montar-computador-sem-erro",cta:"Ver o passo a passo"},
     {titulo:"PC gamer para Full HD",serve:"Serve para você se o foco é jogar em 1080p e a placa de vídeo é a peça principal do orçamento.",atencao:"Confira fonte com margem, conectores e espaço no gabinete para a placa escolhida.",href:"/informatica/placas-de-video",cta:"Ver placas de vídeo"},
     {titulo:"Estudo e escritório sem placa de vídeo",serve:"Serve para você se o uso é aula, planilha, navegador e reunião: processador com vídeo integrado, SSD e RAM em dual channel.",atencao:"Não serve para jogo pesado ou edição de vídeo frequente.",href:"/informatica/processadores",cta:"Ver processadores"},
     {titulo:"Home office confortável o dia todo",serve:"Serve para você se trabalha sentado por horas: mesa firme, cadeira com regulagem e monitor na altura dos olhos.",atencao:"Meça largura e profundidade da mesa e o espaço para reclinar a cadeira.",href:"/informatica/moveis-setup",cta:"Ver móveis de setup"},
     {titulo:"Setup pequeno que não vira bagunça",serve:"Serve para você se o quarto é apertado: suporte articulado, hub USB-C e periféricos sem fio liberam a mesa.",atencao:"Confira furação VESA do monitor e portas do notebook antes de comprar o hub.",href:"/informatica/perifericos-setup",cta:"Ver periféricos"},
     {titulo:"Notebook para estudar e trabalhar",serve:"Serve para você se precisa de mobilidade e quer conferir conexões e possibilidade de upgrade antes.",atencao:"Confira se aceita SSD e mais RAM; notebook sem upgrade envelhece rápido.",href:"/informatica/notebooks",cta:"Ver notebooks"},
    ].map((pick)=><article key={pick.href} className="flex flex-col rounded-2xl border bg-white p-6 shadow-sm">
     <h3 className="text-lg font-extrabold">{pick.titulo}</h3>
     <p className="mt-3 text-sm text-neutral-700"><strong className="text-emerald-700">Serve para você se:</strong> {pick.serve.replace("Serve para você se ","")}</p>
     <p className="mt-2 text-sm text-neutral-700"><strong className="text-red-700">Ponto de atenção:</strong> {pick.atencao}</p>
     <Link href={pick.href} className="mt-auto pt-4 font-bold text-emerald-700 underline">{pick.cta} →</Link>
    </article>)}
   </div>
  </section>:null}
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
