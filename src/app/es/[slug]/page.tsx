import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Site em português europeu para Portugal (es.lojademoveismarilia.com.br).
// Foco principal: Portugal. Os produtos são vendidos na Amazon.es, que
// entrega em Portugal na maioria dos itens vendidos/enviados pela Amazon;
// confirme sempre entrega, preço e disponibilidade na página do produto.
// Links de afiliado com a tag lojademoveism-21, gerados pelo dono via
// SiteStripe. Preços nunca são mostrados aqui: mudam.
const ES_ORIGIN = "https://es.lojademoveismarilia.com.br";

const DISCLOSURE =
  "Em qualidade de Afiliado de Amazon, obtenho receitas pelas compras adscritas que cumprem os requisitos aplicáveis.";

type Pick = {
  name: string;
  asin: string;
  link: string;
  need: string;
  blurb: string;
  pros: string[];
  cons: string[];
  colorNote: string;
  badge?: string;
};

// Fotos reais dos produtos cujas imagens legadas por ASIN retornavam placeholder.
const PICK_IMAGES: Record<string, string> = {
  B0F9THH7ZD:
    "https://www.galyar.com/cdn/shop/files/S044_Beige_1.jpg?v=1764258378&width=1500",
  B0D2VKWCRX:
    "https://cdn.habitium.com/4486906/mueble-tv-140x40x50-cm-con-2-puertas-y-estantes-ajustables-para-salon-vasagle.jpg?sto=true&width=800",
  B0F5GZWS1H:
    "https://cdn.manomano.com/pim-media/images/medium/7da01f273883956db1ba305ebfe4ccaacec11ace.jpg",
  B08P77RC5Y: "https://m.media-amazon.com/images/I/51+7onWcbxL.jpg",
  B0BKGSBTZ4: "https://m.media-amazon.com/images/I/41MbgqpI8nL._SL500_.jpg",
};

const img = (asin: string) =>
  PICK_IMAGES[asin] ??
  `https://images-eu.ssl-images-amazon.com/images/P/${asin}.01.LZZZZZZZ.jpg`;

type Guide = {
  title: string;
  h1: string;
  category: string;
  intro: string;
  summary: string;
  checklist: string[];
  experience: string;
  picks: Pick[];
  faq: { q: string; a: string }[];
};

const GUIDES: Record<string, Guide> = {
  "melhores-sofas-cama": {
    title: "Melhores sofás-cama para apartamentos pequenos em Portugal",
    h1: "Melhores sofás-cama para apartamentos pequenos",
    category: "Sala · Espaços pequenos",
    intro:
      "Sofá-cama bom é o que abre sem lutar com a sala e fecha sem deixar a almofada torta. Com 27 anos de experiência montando móveis, escolhi modelos compactos vendidos na Amazon.es com entrega para Portugal — confirme sempre medidas, preço atual e prazo de entrega na página do produto antes de comprar.",
    summary:
      "Resumo rápido: para sala pequena de casal, o Nalui Nest de 211 cm é o equilíbrio. Para escritório ou quarto de hóspedes, o de 139 cm entra onde os outros não entram. Para quem prefere evitar montagem, o modular em espuma comprimida chega em caixa e expande; confirme na ficha se dispensa ferramentas.",
    checklist: [
      "Meça a parede livre e deixe pelo menos 10 cm de folga de cada lado do sofá fechado.",
      "Confirme a profundidade com a cama aberta: é aí que a maioria das salas falha.",
      "Meça portas, corredores e escadas: sofá de 211 cm nem sempre vira em escada estreita.",
      "Verifique se o mecanismo é clic-clac ou gaveta e se há espaço para abrir sem mover outros móveis.",
      "Confirme prazo e custo de entrega para o seu código postal em Portugal antes de finalizar.",
    ],
    experience:
      "Exemplo da prática de montagem: em sofá-cama, o erro mais comum que vi em 27 anos não é a largura fechado, é a profundidade com a cama aberta a bater na mesa de centro ou a bloquear a passagem. Por isso cada modelo aqui é julgado pela medida aberto e pelo mecanismo, não só pelo aspeto fechado.",
    picks: [
      {
        name: "Sofá-cama Nalui Nest 3 lugares, 211 cm, cinzento escuro",
        asin: "B0FCSKSTQG",
        link: "https://link.amazon/B0eFtag8T",
        need: "Melhor para sala pequena de casal",
        blurb:
          "Três lugares com 211 cm de largura: é o tamanho que resolve sala de apartamento sem engolir a parede inteira. O cinzento escuro disfarça o uso diário melhor do que tons claros, o que importa num sofá que também é cama de hóspedes.",
        pros: ["211 cm: confirme a parede livre e a profundidade aberto", "Cinzento escuro disfarça manchas"],
        cons: ["Confirme a profundidade aberto antes de comprar"],
        colorNote: "Cor segura para uso diário e visitas.",
        badge: "★ Melhor opção no momento",
      },
      {
        name: "Sofá-cama Nalui Nest 2 lugares, 139 cm, azul-marinho",
        asin: "B0F1NHL776",
        link: "https://link.amazon/B09N1GFv0",
        need: "Melhor para escritório e quarto de hóspedes",
        blurb:
          "Com 139 cm é o modelo para quartos de hóspedes, escritórios e salas muito pequenas. A capacidade para dormir e o conforto dependem das medidas da cama aberta, da espessura e da densidade do enchimento: confirme esses dados na ficha do fabricante antes de comprar.",
        pros: ["139 cm: mais fácil de encaixar em divisões pequenas", "Ideal para escritório/quarto de hóspedes"],
        cons: ["Confirme na ficha se a cama aberta serve para uma ou duas pessoas"],
        colorNote: "Azul-marinho combina com madeira clara e branco.",
      },
      {
        name: "Sofá modular Galyar Cube em espuma comprimida, bege, 2 peças",
        asin: "B0F9THH7ZD",
        link: "https://link.amazon/B0e23tY5A",
        need: "Melhor para quem prefere evitar montagem",
        blurb:
          "Espuma comprimida sem estrutura rígida: chega em caixa e expande; confirme na ficha do produto se a montagem dispensa ferramentas. As duas peças separam-se e viram assentos extra quando há visitas. Por não ter armação, é leve para mudar de divisão.",
        pros: ["Espuma comprimida: confirme a montagem na ficha", "Peças separáveis viram assentos extra"],
        cons: ["Bege claro pede mais cuidado com manchas", "Sem armação: apoio mais macio"],
        colorNote: "Bege luminoso, mas é a cor que mais mostra sujidade.",
      },
    ],
    faq: [
      {
        q: "A Amazon.es entrega sofás em Portugal?",
        a: "Na maioria dos itens vendidos e enviados pela Amazon, sim. Confirme o prazo e o custo de entrega para o seu código postal na página do produto antes de finalizar.",
      },
      {
        q: "Que largura de sofá-cama cabe numa sala pequena?",
        a: "Meça a parede livre e deixe pelo menos 10 cm de folga de cada lado. Para salas estreitas, modelos de 139 a 211 cm costumam ser o ponto certo — e confirme a profundidade com a cama aberta.",
      },
    ],
  },
  "melhores-roupeiros": {
    title: "Melhores roupeiros para quartos em Portugal: 2, 3 e 4 portas",
    h1: "Melhores roupeiros: 2, 3 e 4 portas",
    category: "Quarto · Arrumação",
    intro:
      "Roupeiro é o móvel que mais sofre com montagem mal feita: porta desalinhada e gaveta que prende nascem de estrutura fora de esquadro. Estes modelos Habitdesign vendidos na Amazon.es cobrem do quarto pequeno ao casal — confirme medidas, preço atual e entrega para Portugal na página do produto.",
    summary:
      "Resumo rápido: quarto pequeno, o de 2 portas e 81 cm. Casal compacto, o de 3 portas com 3 gavetas. Parede grande, o de 4 portas com 180 cm. Muita roupa dobrada, o de 3 portas com 4 gavetas.",
    checklist: [
      "Meça largura, altura (pé-direito) e profundidade do espaço, contando rodapés e tomadas.",
      "Some a profundidade das portas abertas: 52 cm de roupeiro + porta aberta precisa de passagem livre.",
      "Meça portas de entrada, corredores e escadas: as caixas são compridas e pesadas.",
      "Monte sobre chão nivelado e fixe o roupeiro à parede com o kit anti-tombo, sobretudo os de 200 cm.",
      "Tenha à mão chave de fendas/Phillips, martelo de borracha e nível; confirme as ferramentas na ficha do produto.",
      "Confirme prazo e custo de entrega para o seu código postal em Portugal antes de finalizar.",
    ],
    experience:
      "Exemplo da prática de montagem: roupeiro montado fora de esquadro ou sobre chão desnivelado nasce com porta desalinhada e gaveta a prender, mesmo sendo novo. Por isso valorizo estrutura, nivelamento e fixação anti-tombo tanto como a largura — e indico confirmar ferramentas e ferragens na ficha.",
    picks: [
      {
        name: "Roupeiro Habitdesign 2 portas, branco mate, 81×180×52 cm",
        asin: "B01J7VXU54",
        link: "https://link.amazon/B05nveR4p",
        need: "Melhor para quarto pequeno",
        blurb:
          "81 cm de largura para quartos pequenos, corredores largos ou como segundo roupeiro. Branco mate não marca dedos como o brilho e combina com qualquer parede.",
        pros: ["81 cm: pensado para quartos pequenos", "Branco mate disfarça marcas de dedos"],
        cons: ["Sem gavetas: organização só com prateleiras/varão"],
        colorNote: "Branco mate é a escolha mais fácil de manter.",
      },
      {
        name: "Roupeiro Habitdesign 3 portas e 3 gavetas, carvalho/branco, 121×180×52 cm",
        asin: "B07FXQ2LWF",
        link: "https://link.amazon/B00fc2kdj",
        need: "Melhor para casal compacto",
        blurb:
          "O equilíbrio para quarto de casal compacto: 121 cm, três portas e três gavetas para o que não vai pendurado. O carvalho com branco aquece o quarto sem escurecer.",
        pros: ["3 gavetas para roupa dobrada", "121 cm: casal compacto bem resolvido"],
        cons: ["180 cm de altura: confirme o pé-direito e a passagem"],
        colorNote: "Carvalho/branco: quente sem pesar no quarto.",
        badge: "★ Melhor opção no momento",
      },
      {
        name: "Roupeiro Habitdesign 4 portas, branco brilho, 180×200×52 cm",
        asin: "B00KKNBBQE",
        link: "https://link.amazon/B0emKgxbP",
        need: "Melhor para quem tem parede grande",
        blurb:
          "180 cm de largura e 200 cm de altura para quem tem parede: é o roupeiro de casal completo. O branco brilho reflete luz e amplia visualmente o quarto, mas pede pano macio para não riscar.",
        pros: ["180×200 cm: arrumação de casal completa", "Brilho amplia visualmente o quarto"],
        cons: ["Branco brilho marca dedos e riscos", "Peça grande: confirme portas e escadas"],
        colorNote: "Brilho bonito, manutenção mais exigente.",
      },
      {
        name: "Roupeiro Habitdesign 3 portas e 4 gavetas, carvalho, 135×200×52 cm",
        asin: "B086J53684",
        link: "https://link.amazon/B0c4dBgyu",
        need: "Melhor para quem precisa de gavetas",
        blurb:
          "135 cm com quatro gavetas e 200 cm de altura: mais gaveta por centímetro do que os irmãos. Bom para quem guarda muita roupa dobrada e pouca pendurada.",
        pros: ["4 gavetas: o melhor para roupa dobrada", "200 cm aproveitam a altura da parede"],
        cons: ["Carvalho escuro pesa em quartos sem luz natural"],
        colorNote: "Carvalho pede quarto com boa luz.",
      },
    ],
    faq: [
      {
        q: "Que profundidade deve ter um roupeiro?",
        a: "Estes modelos têm 52 cm de profundidade exterior. Se isso chega para os seus cabides depende do tipo de cabide, da roupa e do espaço interno útil (a profundidade interior é menor do que a exterior): confirme as medidas internas e do varão na ficha do produto antes de comprar.",
      },
      {
        q: "A Amazon.es entrega roupeiros em Portugal?",
        a: "Na maioria dos itens vendidos e enviados pela Amazon, sim. Confirme prazo e custo para o seu código postal na página do produto, e meça portas e escadas: as caixas são compridas.",
      },
    ],
  },
  "melhores-moveis-tv": {
    title: "Melhores móveis de TV para a sala em Portugal",
    h1: "Melhores móveis de TV para a sala",
    category: "Sala · Arrumação",
    intro:
      "Móvel de TV certo é o que é mais largo do que o televisor e esconde a cablagem sem prender o calor dos aparelhos. Seleção vendida na Amazon.es com entrega para Portugal — confirme medidas, preço atual e prazo na página do produto.",
    summary:
      "Resumo rápido: TV até 60 polegadas, o VASAGLE de 140 cm. Parede da TV completa, o conjunto HOMCOM com estante. Sala comprida, o modular de 190 cm. Sala pequena, o industrial de 120 cm.",
    checklist: [
      "O móvel deve ser mais largo do que o televisor: TV de 55\" mede cerca de 123 cm, a de 65\" cerca de 145 cm.",
      "Confirme a altura e a profundidade das prateleiras para consolas, box e soundbar, com respiro para o calor.",
      "Meça a parede livre e as passagens (portas e escadas) para peças de 150 cm ou mais.",
      "Estante de parede exige fixação em parede sólida com buchas adequadas ao tipo de parede.",
      "Planeie a passagem de cabos antes de encostar o móvel à parede.",
      "Confirme prazo e custo de entrega para o seu código postal em Portugal antes de finalizar.",
    ],
    experience:
      "Exemplo da prática de montagem: móvel de TV bonito mas sem respiro atrás cozinha consolas e boxes, e cabo curto obriga a afastar o móvel da parede. Por isso comparo largura face ao televisor, altura das prateleiras e passagem de cabos antes do acabamento.",
    picks: [
      {
        name: "Móvel de TV VASAGLE 140 cm, 2 portas, carvalho natural/branco",
        asin: "B0D2VKWCRX",
        link: "https://link.amazon/B0g5XGr6l",
        need: "Melhor para TV até 60 polegadas",
        blurb:
          "140 cm com duas portas e prateleiras reguláveis: cobre televisores até cerca de 60 polegadas com margem dos lados. Carvalho natural com branco combina com salas claras e esconde o pó melhor do que preto.",
        pros: ["140 cm: margem real sob TV de 60\"", "Prateleiras reguláveis atrás das portas"],
        cons: ["Confirme a altura dos aparelhos nas prateleiras"],
        colorNote: "Carvalho/branco: o mais fácil de combinar.",
        badge: "★ Melhor opção no momento",
      },
      {
        name: "Conjunto HOMCOM móvel de TV 153,6 cm + estante de parede, preto/castanho",
        asin: "B0F5GZWS1H",
        link: "https://link.amazon/B0b48B45N",
        need: "Melhor para resolver a parede da TV",
        blurb:
          "Móvel baixo mais estante de parede: resolve a parede da TV inteira de uma vez, com arrumação em cima e em baixo. Preto com castanho é o visual de sala de cinema caseira.",
        pros: ["Parede da TV resolvida num conjunto só", "153,6 cm para televisores grandes"],
        cons: ["Preto mostra pó com facilidade", "Estante de parede exige fixação bem feita"],
        colorNote: "Preto/castanho: bonito, mas denuncia o pó.",
      },
      {
        name: "Móvel de sala modular Homely Ibiza Mini, carvalho/branco, 190 cm",
        asin: "B08P77RC5Y",
        link: "https://link.amazon/B051jll3L",
        need: "Melhor para sala comprida",
        blurb:
          "190 cm de parede preenchida: para salas compridas e televisores grandes, com módulos de arrumação dos lados. É a opção de quem quer a sala com cara de móvel planeado sem obra.",
        pros: ["190 cm: parede de sala comprida preenchida", "Módulos laterais de arrumação"],
        cons: ["Peça grande: meça a parede e as passagens"],
        colorNote: "Carvalho/branco mantém a sala luminosa.",
      },
      {
        name: "Móvel de TV industrial tectake 120×40×50,5 cm, madeira escura",
        asin: "B0BKGSBTZ4",
        link: "https://link.amazon/B09Ou0jkr",
        need: "Melhor para sala pequena",
        blurb:
          "120 cm em estilo industrial, madeira escura com estrutura metálica: o mais compacto da seleção, para salas pequenas e televisores até cerca de 55 polegadas.",
        pros: ["120 cm: o mais compacto desta seleção", "Estilo industrial combina com sofá escuro"],
        cons: ["Madeira escura escurece salas sem luz"],
        colorNote: "Madeira escura pede parede clara atrás.",
      },
    ],
    faq: [
      {
        q: "Que largura de móvel para um televisor de 55 ou 65 polegadas?",
        a: "O móvel deve ser mais largo do que o televisor: uma TV de 55\" mede cerca de 123 cm e uma de 65\" cerca de 145 cm. Para 55\", mire 140 cm; para 65\", mire 160 cm ou mais.",
      },
      {
        q: "A Amazon.es entrega móveis de TV em Portugal?",
        a: "Na maioria dos itens vendidos e enviados pela Amazon, sim. Confirme prazo e custo de entrega para o seu código postal na página do produto antes de comprar.",
      },
    ],
  },
};

const PAGES: Record<string, { title: string; body: string[] }> = {
  "loja-de-moveis": {
    title: "Loja de Móveis — guias de compra para Portugal",
    body: [
      "Guias de compra de móveis para casas reais em Portugal, com curadoria de quem tem 27 anos de experiência montando móveis. Os produtos são vendidos na Amazon.es, que entrega em Portugal na maioria dos itens vendidos e enviados pela Amazon.",
      "Comece pelos guias: sofás-cama para apartamentos pequenos, roupeiros de 2 a 4 portas e móveis de TV para a sala.",
    ],
  },
  sobre: {
    title: "Sobre — Francisco Carlos Santana, especialista em móveis",
    body: [
      "Sou Francisco Carlos Santana, especialista brasileiro em móveis com 27 anos de experiência montando móveis. Hoje faço curadoria internacional: comparo fichas técnicas, medidas e construção para indicar móveis que valem o dinheiro, vendidos na Amazon.es com entrega para Portugal.",
      "Não testamos fisicamente cada produto: as comparações baseiam-se nas especificações do fabricante, nas fichas dos anúncios e na experiência prática de montagem. Confirme sempre medidas, preço, disponibilidade e prazo de entrega na Amazon.es antes de comprar.",
      "A experiência vem de 27 anos a montar móveis de todos os tipos — roupeiros, cozinhas, racks e painéis — em Marília e região, no Brasil. Hoje já não monto pessoalmente: indico outros profissionais e dedico-me à curadoria, ajudando a escolher móveis que cabem na casa, passam nas portas e não dão problema na montagem. É esse olhar prático que aplico a cada guia para Portugal.",
    ],
  },
  "como-avaliamos": {
    title: "Como avaliamos os móveis",
    body: [
      "Cada guia compara produtos com base nas especificações do fabricante, nas medidas e materiais declarados na ficha do anúncio e na experiência prática de 27 anos montando móveis: o que costuma desalinhar, partir ou dar trabalho na montagem entra na avaliação.",
      "Não testamos fisicamente cada produto e não o descrevemos como testado. Quando uma característica não está confirmada na ficha, dizemos para confirmar na página do produto em vez de inventar.",
      "Exemplos reais de como a experiência entra no critério: roupeiro fora de esquadro gera porta desalinhada e gaveta a prender; sofá-cama falha mais pela profundidade aberto do que pela largura fechado; móvel de TV sem respiro aquece consolas e boxes. São estes pontos que verificamos na ficha de cada modelo.",
      "Descartamos da seleção produtos indisponíveis ou com sinais claros de problema recorrente, e indicamos para que necessidade cada modelo serve — e para quem não serve.",
    ],
  },
  contacto: {
    title: "Contacto",
    body: [
      "Para falar connosco, use o e-mail contato@lojademoveismarilia.com.br. Respondemos sobre os guias e a curadoria; para encomendas, entregas e devoluções, o contacto é a Amazon.es, onde a compra é feita.",
    ],
  },
  privacidade: {
    title: "Política de Privacidade (RGPD)",
    body: [
      "Responsável pelo tratamento: Francisco Carlos Santana, curador deste site de guias de compra de móveis dirigido a Portugal. Contacto para questões de privacidade: contato@lojademoveismarilia.com.br.",
      "Dados que tratamos: não pedimos registo nem recolhemos dados através de formulários neste site. Ao navegar, o alojamento (Cloudflare) regista dados técnicos habituais de acesso, como endereço IP, navegador e páginas visitadas, para segurança e funcionamento do site. Se nos escrever por e-mail, tratamos o seu endereço e o conteúdo da mensagem apenas para responder.",
      "Cookies e tecnologias semelhantes: este site pode utilizar cookies e tecnologias de medição e publicidade (por exemplo, pixel da Meta) para compreender a utilização das páginas e medir cliques nos links de afiliado. Pode bloquear ou apagar cookies nas definições do seu navegador; o site continua a funcionar, embora a medição deixe de registar a sua visita. Ao clicar num link de afiliado para a Amazon.es, a Amazon pode colocar os seus próprios cookies para atribuir a comissão, segundo a política de privacidade dela, que deve consultar.",
      "Finalidades e base legal: funcionamento e segurança do site (interesse legítimo), resposta a mensagens (diligências a seu pedido) e medição de audiência e de cliques de afiliado (interesse legítimo, com possibilidade de oposição através do bloqueio de cookies no navegador). Não vendemos dados pessoais nem os utilizamos para decisões automatizadas com efeitos jurídicos.",
      "Partilha e transferências: os dados técnicos podem ser processados por prestadores como a Cloudflare (alojamento), a Meta (medição/publicidade) e a Amazon.es (afiliação), o que pode implicar transferência de dados para fora do Espaço Económico Europeu, incluindo o Brasil e os Estados Unidos, ao abrigo dos mecanismos de transferência aplicáveis de cada prestador.",
      "Conservação: os registos técnicos são conservados apenas pelo período necessário às finalidades acima; as mensagens de e-mail são conservadas enquanto forem necessárias para responder e acompanhar o assunto.",
      "Os seus direitos ao abrigo do RGPD: acesso, retificação, apagamento, limitação, portabilidade e oposição ao tratamento dos seus dados pessoais. Para exercê-los, escreva para contato@lojademoveismarilia.com.br. Tem ainda o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), em Portugal.",
      "Atualizações: esta política pode ser atualizada quando o site ou os prestadores mudarem; a versão em vigor é a publicada nesta página.",
    ],
  },
  transparencia: {
    title: "Transparência de afiliados",
    body: [
      "Este site participa no Programa de Afiliados da Amazon.es: os links de compra são links de afiliado e podem gerar uma comissão para o site quando uma compra qualificada é feita através deles. A declaração formal do programa está no rodapé de todas as páginas.",
      "Os produtos são vendidos e entregues pela Amazon.es ou pelos seus vendedores; este site não é a Amazon e não controla preço, stock, entrega, garantia ou devoluções. Preços e disponibilidade mudam: confirme sempre na página do produto antes de comprar.",
    ],
  },
};

export function generateStaticParams() {
  return [...Object.keys(GUIDES), ...Object.keys(PAGES)].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES[slug];
  const info = PAGES[slug];
  const page = guide ?? info;
  if (!page) return {};
  const canonical = slug === "loja-de-moveis" ? `${ES_ORIGIN}/` : `${ES_ORIGIN}/${slug}`;
  const description = guide ? guide.summary : (info?.body[0] ?? page.title);
  return {
    title: `${page.title} | Loja de Móveis`,
    description,
    alternates: {
      canonical,
      languages: { "pt-PT": canonical, "x-default": canonical },
    },
    robots: { index: true, follow: true },
    openGraph: { title: page.title, description, url: canonical, locale: "pt_PT", type: "website" },
  };
}


function JsonLd({ slug, title, description, isGuide }: { slug: string; title: string; description: string; isGuide: boolean }) {
  const url = slug === "loja-de-moveis" ? `${ES_ORIGIN}/` : `${ES_ORIGIN}/${slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${ES_ORIGIN}/#organization`,
      name: "Loja de Móveis",
      url: `${ES_ORIGIN}/`,
      founder: { "@id": `${ES_ORIGIN}/#francisco` },
    },
    {
      "@type": "WebSite",
      "@id": `${ES_ORIGIN}/#website`,
      name: "Loja de Móveis",
      url: `${ES_ORIGIN}/`,
      inLanguage: "pt-PT",
      publisher: { "@id": `${ES_ORIGIN}/#organization` },
    },
    {
      "@type": "Person",
      "@id": `${ES_ORIGIN}/#francisco`,
      name: "Francisco Carlos Santana",
      jobTitle: "Especialista em móveis",
      description:
        "Especialista brasileiro em móveis com 27 anos de experiência montando móveis; curadoria de guias de compra para Portugal.",
      url: `${ES_ORIGIN}/sobre`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${ES_ORIGIN}/` },
        ...(slug === "loja-de-moveis"
          ? []
          : [{ "@type": "ListItem", position: 2, name: title, item: url }]),
      ],
    },
  ];
  if (isGuide) {
    graph.push({
      "@type": "Article",
      headline: title,
      description,
      inLanguage: "pt-PT",
      author: { "@id": `${ES_ORIGIN}/#francisco` },
      publisher: { "@id": `${ES_ORIGIN}/#organization` },
      mainEntityOfPage: url,
    });
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}

function Breadcrumbs({ title }: { title?: string }) {
  return (
    <nav aria-label="breadcrumb" style={{ fontSize: 14, color: "#666", marginBottom: 14 }}>
      <a href="https://es.lojademoveismarilia.com.br/">Início</a>
      {title ? <> {" › "} <span aria-current="page">{title}</span></> : null}
    </nav>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", color: "#1a1a1a", background: "#faf7f2", minHeight: "100vh" }}>
      <header style={{ background: "#fff", borderBottom: "1px solid #e5ded2", padding: "14px 20px", display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
        <a href="https://es.lojademoveismarilia.com.br/" style={{ fontWeight: 800, fontSize: 20, color: "#1a1a1a", textDecoration: "none" }}>
          Loja de Móveis
        </a>
        <nav aria-label="Categorias" style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 15 }}>
          <a href="https://es.lojademoveismarilia.com.br/melhores-sofas-cama">Sala: sofás-cama</a>
          <a href="https://es.lojademoveismarilia.com.br/melhores-roupeiros">Quarto: roupeiros</a>
          <a href="https://es.lojademoveismarilia.com.br/melhores-moveis-tv">Sala: móveis de TV</a>
          <a href="https://es.lojademoveismarilia.com.br/como-avaliamos">Como avaliamos</a>
          <a href="https://es.lojademoveismarilia.com.br/sobre">Sobre</a>
        </nav>
      </header>
      <main style={{ maxWidth: 980, margin: "0 auto", padding: "28px 20px 48px" }}>{children}</main>
      <footer style={{ borderTop: "1px solid #e5ded2", padding: "20px", fontSize: 14, color: "#555", maxWidth: 980, margin: "0 auto" }}>
        <p>{DISCLOSURE}</p>
        <p>
          <a href="https://es.lojademoveismarilia.com.br/como-avaliamos">Como avaliamos</a> ·{" "}
          <a href="https://es.lojademoveismarilia.com.br/sobre">Sobre</a> ·{" "}
          <a href="https://es.lojademoveismarilia.com.br/contacto">Contacto</a> ·{" "}
          <a href="https://es.lojademoveismarilia.com.br/privacidade">Privacidade</a> ·{" "}
          <a href="https://es.lojademoveismarilia.com.br/transparencia">Transparência de afiliados</a> ·{" "}
          <a href="https://www.lojademoveismarilia.com.br/">Versão brasileira</a> ·{" "}
          <a href="https://en.lojademoveismarilia.com.br/">English version</a>
        </p>
      </footer>
    </div>
  );
}

export default async function EsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES[slug];
  const page = PAGES[slug];
  if (!guide && !page) notFound();

  if (page) {
    return (
      <Shell>
        <JsonLd slug={slug} title={page.title} description={page.body[0] ?? page.title} isGuide={false} />
        <Breadcrumbs title={slug === "loja-de-moveis" ? undefined : page.title} />
        <h1 style={{ fontSize: 34, lineHeight: 1.15 }}>{page.title}</h1>
        {page.body.map((p) => (
          <p key={p} style={{ fontSize: 17, lineHeight: 1.6 }}>{p}</p>
        ))}
        {slug === "loja-de-moveis" && (
          <>
            <h2 style={{ marginTop: 32 }}>Guias por divisão e necessidade</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, marginTop: 16 }}>
              {Object.entries(GUIDES).map(([s, g]) => (
                <a key={s} href={`https://es.lojademoveismarilia.com.br/${s}`} style={{ background: "#fff", border: "1px solid #e5ded2", borderRadius: 16, padding: 20, textDecoration: "none", color: "#1a1a1a" }}>
                  <p style={{ color: "#8a6d3b", fontSize: 13, fontWeight: 700, margin: "0 0 6px" }}>{g.category}</p>
                  <strong style={{ fontSize: 18 }}>{g.h1}</strong>
                  <p style={{ color: "#555" }}>{g.picks.length} modelos comparados, com pontos fortes e fracos.</p>
                </a>
              ))}
            </div>
          </>
        )}
      </Shell>
    );
  }

  const related = Object.entries(GUIDES).filter(([s]) => s !== slug);

  return (
    <Shell>
      <JsonLd slug={slug} title={guide!.h1} description={guide!.summary} isGuide />
      <Breadcrumbs title={guide!.h1} />
      <p style={{ color: "#8a6d3b", fontSize: 14, fontWeight: 700, margin: "0 0 6px" }}>{guide!.category}</p>
      <h1 style={{ fontSize: 34, lineHeight: 1.15, marginTop: 0 }}>{guide!.h1}</h1>
      <p style={{ fontSize: 17, lineHeight: 1.6 }}>{guide!.intro}</p>
      <p style={{ background: "#fff", border: "1px solid #e5ded2", borderRadius: 12, padding: "12px 16px", fontSize: 16, lineHeight: 1.6 }}>
        {guide!.summary}
      </p>
      <p style={{ background: "#fff8e6", border: "1px solid #f0dfae", borderRadius: 12, padding: "12px 16px", fontSize: 15 }}>
        Divulgação: {DISCLOSURE}{" "}
        <a href="https://es.lojademoveismarilia.com.br/transparencia">Transparência de afiliados</a>
      </p>
      <h2 style={{ marginTop: 32 }}>Comparativo rápido</h2>
      <div style={{ overflowX: "auto", background: "#fff", border: "1px solid #e5ded2", borderRadius: 12 }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 15, minWidth: 640 }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#faf7f2" }}>
              <th style={{ padding: 12 }}>Modelo</th>
              <th style={{ padding: 12 }}>Melhor para</th>
              <th style={{ padding: 12 }}>Ponto forte</th>
              <th style={{ padding: 12 }}>Limitação a confirmar</th>
            </tr>
          </thead>
          <tbody>
            {guide!.picks.map((pick) => (
              <tr key={pick.asin} style={{ borderTop: "1px solid #eee5d5" }}>
                <td style={{ padding: 12 }}>
                  <a href={pick.link} rel="sponsored nofollow noopener" target="_blank">{pick.name}</a>
                </td>
                <td style={{ padding: 12 }}>{pick.need}</td>
                <td style={{ padding: 12 }}>{pick.pros[0]}</td>
                <td style={{ padding: 12 }}>{pick.cons[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ lineHeight: 1.6, fontSize: 16 }}>
        <strong>Da experiência de montagem:</strong> {guide!.experience}
      </p>
      <div style={{ display: "grid", gap: 20, marginTop: 24 }}>
        {guide!.picks.map((pick) => (
          <article
            key={pick.asin}
            style={{
              background: "#fff",
              border: pick.badge ? "2px solid #1f9d55" : "1px solid #e5ded2",
              borderRadius: 16,
              padding: 20,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 20,
            }}
          >
            <a href={pick.link} rel="sponsored nofollow noopener" target="_blank" aria-label={`Ver preço e disponibilidade: ${pick.name}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img(pick.asin)}
                alt={`Fotografia do produto: ${pick.name}`}
                loading="lazy"
                decoding="async"
                style={{ width: "100%", maxHeight: 320, objectFit: "contain", borderRadius: 12, background: "#fff" }}
              />
            </a>
            <div>
              {pick.badge && (
                <p style={{ color: "#1f9d55", fontWeight: 700, margin: "0 0 6px" }}>{pick.badge}</p>
              )}
              <p style={{ color: "#8a6d3b", fontWeight: 700, fontSize: 14, margin: "0 0 4px" }}>{pick.need}</p>
              <h2 style={{ fontSize: 21, margin: "0 0 10px" }}>{pick.name}</h2>
              <p style={{ lineHeight: 1.6 }}>{pick.blurb}</p>
              <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 6 }}>
                {pick.pros.map((p) => (
                  <li key={p}><span style={{ background: "#e6f6ec", color: "#146c2e", borderRadius: 999, padding: "3px 10px", fontSize: 14 }}>✓ {p}</span></li>
                ))}
                {pick.cons.map((c) => (
                  <li key={c}><span style={{ background: "#fdecec", color: "#9b1c1c", borderRadius: 999, padding: "3px 10px", fontSize: 14 }}>✕ {c}</span></li>
                ))}
              </ul>
              <p style={{ fontSize: 15, color: "#444" }}><strong>Cor:</strong> {pick.colorNote}</p>
              <a
                href={pick.link}
                rel="sponsored nofollow noopener"
                target="_blank"
                style={{ display: "inline-block", background: "#FFD814", color: "#111", fontWeight: 700, padding: "12px 22px", borderRadius: 999, textDecoration: "none" }}
              >
                Ver preço e disponibilidade
              </a>
              <p style={{ fontSize: 13, color: "#666", marginTop: 8 }}>
                Link de afiliado Amazon.es.{" "}
                <a href="https://es.lojademoveismarilia.com.br/transparencia">Transparência</a>
              </p>
            </div>
          </article>
        ))}
      </div>
      <h2 style={{ marginTop: 40 }}>Antes de comprar: verificações de medidas e montagem</h2>
      <ul style={{ lineHeight: 1.7, fontSize: 16 }}>
        {guide!.checklist.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <h2 style={{ marginTop: 40 }}>Perguntas frequentes</h2>
      {guide!.faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p style={{ lineHeight: 1.6 }}>{f.a}</p>
        </div>
      ))}
      <h2 style={{ marginTop: 40 }}>Guias relacionados</h2>
      <ul style={{ lineHeight: 1.8, fontSize: 16 }}>
        {related.map(([s, g]) => (
          <li key={s}>
            <a href={`https://es.lojademoveismarilia.com.br/${s}`}>{g.h1}</a> — {g.category}
          </li>
        ))}
      </ul>
      <p style={{ marginTop: 32, color: "#555", fontSize: 15 }}>
        Curadoria de Francisco Carlos Santana, especialista brasileiro em móveis com 27 anos de
        experiência montando móveis. Não testamos fisicamente cada produto: comparações baseadas
        em especificações do fabricante e experiência prática de montagem.{" "}
        <a href="https://es.lojademoveismarilia.com.br/como-avaliamos">Como avaliamos</a>
      </p>
    </Shell>
  );
}
