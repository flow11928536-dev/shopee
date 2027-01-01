import type { Guide, GuideBlock, FaqItem, ProductCategory } from "../types";

// ============================================================================
//  MOTOR DE CONTEÚDO — GUIAS DINÂMICOS (/guia/[slug])
//  5 clusters mapeados. O slug "moveis-cozinha-pequena" é o modelo completo.
// ============================================================================

/** Mapeamento de cômodo -> categorias de cross-sell (lógica nativa) */
export const CROSS_SELL: Record<string, ProductCategory[]> = {
  cozinha: ["cozinhas", "mesas"],
  sala: ["paineis", "sofas"],
  quarto: ["quartos", "guarda-roupas"],
  "area-externa": ["area-externa"],
  "home-office": ["home-office", "cadeiras"],
};

/** Lista de slugs por cluster — base do generateStaticParams */
// ============================================================================
//  LISTA DE SLUGS POR CLUSTER — atualize o cluster 1 com os novos slugs
// ============================================================================
export const GUIDE_CLUSTERS: { cluster: number; titulo: string; slugs: string[] }[] = [
  {
    cluster: 1,
    titulo: "Guias de compra por ambiente e tipo de móvel",
    slugs: [
      "moveis-cozinha-pequena",
      "melhores-cozinhas-moduladas-baratas",
      "sofa-retratil-vale-a-pena",
      "como-escolher-guarda-roupa-ideal",
      "melhores-guarda-roupas-casal-baratos",
      "guarda-roupa-casal-mdf-ou-mdp",
      "moveis-quarto-casal",
      "moveis-quarto-infantil",
      "moveis-home-office-barato",
      "como-escolher-moveis-apartamento-pequeno",
      "moveis-planejados-vs-modulados",
      "moveis-area-externa",
      "duvidas-frequentes-air-fryer",
    ],
  },
  {
    cluster: 2,
    titulo: "Materiais, montagem, cuidados e manutenção",
    slugs: [
      "mdf-vs-mdp-diferenca",
      "tipos-madeira-para-moveis",
      "entrega-montagem-moveis",
      "guia-instalacao-painel-tv",
      "por-que-moveis-estalam",
      "como-limpar-moveis-madeira",
      "como-restaurar-moveis-madeira",
      "colchao-cama-box-densidade",
    ],
  },
  {
    cluster: 3,
    titulo: "Comprar móveis online com segurança",
    slugs: [
      "melhores-lojas-moveis-online",
      "moveis-shopee-sao-bons",
      "moveis-usados-perto-de-mim",
    ],
  },
  {
    cluster: 4,
    titulo: "Ideias e estilo para a casa",
    slugs: ["moveis-de-pallet-como-fazer", "moveis-industriais-sala"],
  },
];
export const ALL_GUIDE_SLUGS: string[] = GUIDE_CLUSTERS.flatMap((c) => c.slugs);

const clusterOf = (slug: string): number =>
  GUIDE_CLUSTERS.find((c) => c.slugs.includes(slug))?.cluster ?? 1;
// ----------------------------------------------------------------------------
//  GUIA MODELO COMPLETO (1.000+ palavras) — moveis-cozinha-pequena
// ----------------------------------------------------------------------------
const guiaCozinhaPequena: Guide = {
  
  slug: "moveis-cozinha-pequena",
  cluster: 1,
  keyword: "móveis para cozinha pequena",
  h1: "Móveis para Cozinha Pequena: Guia Completo para Aproveitar Cada Centímetro",
  intro:
    "Escolher móveis para cozinha pequena é, antes de tudo, uma decisão de espaço. Aqui você vai entender o que realmente funciona em metragens apertadas — sem cair em armadilhas de marketing.",
  heroImage:
    "/banners/cozinha-pequena.webp",
  heroAlt:
    "Cozinha pequena moderna com armários brancos e amadeirados aproveitando bem o espaço",
  seoTitle: "Móveis para Cozinha Pequena: Guia Completo 2026",
  seoDescription:
    "Guia honesto de móveis para cozinha pequena: como medir, organizar na vertical, escolher armários compactos e os eletrodomésticos certos.",
  ctaSlug: "cozinha-compacta-pop-com-armario-balcao-e-tampo-branco-madesa",
  blocks: [
    {
      type: "text",
      paragraphs: [
        "Vou ser direto com você: o segredo de uma cozinha pequena funcional não é comprar o armário mais bonito da loja, e sim escolher móveis que conversam com a planta do seu ambiente. Cada centímetro conta, e a diferença entre uma cozinha sufocante e uma cozinha gostosa de usar está nos detalhes de medida e organização.",
        "Antes de qualquer compra, pegue uma trena e anote três medidas: largura da parede principal, altura do pé-direito e a distância livre entre paredes opostas. Essas três informações vão evitar o erro mais comum de quem compra móveis online — receber uma cozinha que simplesmente não cabe.",
    
      ],


    },
    {
      type: "grid",
      title: "Cozinhas Compactas Mais Vendidas",
      subtitle: "Modelos modulados pensados para metragens pequenas",
      category: "cozinhas",
      limit: 2,
    },
    
    {
      type: "text",
      heading: "Como medir e planejar antes de comprar",
      level: 2,
      paragraphs: [
        "Cozinha pequena pede planejamento na vertical. Em vez de espalhar móveis pelo chão, suba: armários aéreos até o teto, prateleiras altas e ganchos liberam a bancada e dão sensação de amplitude.",
        "Outra dica de ouro é respeitar o triângulo de trabalho — geladeira, pia e fogão devem formar um triângulo curto, com no máximo dois passos entre cada um. Isso torna o dia a dia muito mais ágil.",
      ],
      bullets: [
        "Meça largura, altura e profundidade disponíveis antes de escolher qualquer módulo.",
        "Prefira armários até o teto para ganhar armazenamento sem ocupar área útil.",
        "Deixe ao menos 90 cm de circulação livre na frente da bancada.",
        "Use cores claras e portas com puxadores embutidos para ampliar visualmente.",
      ],
    },
    {
      type: "text",
      heading: "Materiais: MDP, MDF e o que esperar de cada um",
      level: 2,
      paragraphs: [
        "A maioria das cozinhas compactas de bom custo-benefício é feita em MDP, que aguenta bem o uso doméstico e tem preço acessível. Já o MDF oferece acabamento superior e suporta usinagens e detalhes, custando um pouco mais.",
        "Em cozinha, o ponto de atenção é a umidade. Procure módulos com revestimento BP (baixa pressão) bem vedado nas bordas e pés reguláveis que afastam o móvel do piso molhado.",
      ],
    },
    {
      type: "callout",
      variant: "dica",
      title: "💡 Dica de quem já montou várias",
      text: "Compre a cozinha em módulos separados sempre que possível. Assim você adapta a combinação exata ao seu espaço e troca apenas uma peça no futuro, em vez do conjunto inteiro.",
    },
    {
      type: "grid",
      title: "Aproveite Também",
      subtitle: "Soluções de organização e apoio para liberar a bancada",
      slugs: ["armario-de-cozinha-de-parede-5-portas-2-gavetas-mx-moveis-marrocos-off-white", "conjunto-sala-jantar-mesa-madeira-4-cadeiras-talita-madesa-rustic-crema-perola"],
    },
    {
      type: "text",
      heading: "Comparativo de soluções por tamanho de cozinha",
      level: 2,
      paragraphs: [
        "Para facilitar sua decisão, montei uma tabela rápida cruzando a metragem da cozinha com o tipo de conjunto que melhor se encaixa. Use como ponto de partida e ajuste conforme suas medidas reais.",
      ],
      table: {
        headers: ["Tamanho da cozinha", "Conjunto ideal", "Nº de portas", "O que conferir"],
        rows: [
          ["Até 4 m²", "Cozinha compacta 1 peça", "8 a 11 portas", "Tampo e cuba inclusos?"],
          ["4 a 7 m²", "Compacta + aéreo extra", "11 a 14 portas", "Altura livre para o aéreo"],
          ["7 a 10 m²", "Modulada em L", "14 a 18 portas", "Canto: porta abre sem bater?"],
          ["Acima de 10 m²", "Modulada + ilha", "18+ portas", "Circulação ao redor da ilha"],
        ],
      },
    },
    {
      type: "callout",
      variant: "alerta",
      title: "⚠️ Cuidado na hora de comprar online",
      text: "Confira sempre se o tampo de pia e a cuba estão inclusos. Muitos anúncios mostram a cozinha completa na foto, mas a pia é vendida à parte. Leia a descrição com atenção.",
    },
    {
      type: "grid",
      title: "Melhor Custo-Benefício",
      subtitle: "Nossa seleção campeã de avaliações para cozinha pequena",
      slugs: ["cozinha-compacta-pop-com-armario-balcao-e-tampo-branco-madesa", "armario-de-cozinha-de-parede-5-portas-2-gavetas-mx-moveis-marrocos-off-white"],
    },
    {
      type: "text",
      heading: "Cozinha modulada em espaço pequeno: quando vale a pena",
      level: 2,
      paragraphs: [
        "A modulada vale a pena quando a parede é reta e as medidas dos módulos fecham com folga pequena. O ponto que o montador confere primeiro é o esquadro: parede fora de esquadro faz o módulo encostar em cima e abrir fresta embaixo, e nenhum ajuste de dobradiça corrige isso por completo.",
        "Antes de fechar, confira também onde ficam ponto de água, esgoto e tomada em relação aos módulos. Módulo de pia desalinhado com o ponto hidráulico vira gambiarra de mangueira, e aéreo sobre o fogão precisa respeitar a altura de segurança indicada pelo fabricante do eletrodoméstico.",
      ],
      bullets: [
        "Meça a parede em três alturas: rodapé, meio e topo. Parede torta muda a escolha do módulo.",
        "Confira se tampo, cuba e válvula estão inclusos ou são vendidos à parte.",
        "Veja a espessura das chapas e o tipo de corrediça: gaveta de cozinha carrega peso todo dia.",
        "Deixe folga para abrir portas e gavetas sem bater em geladeira, fogão ou parede lateral.",
      ],
    },
    {
      type: "text",
      heading: "Erros que fazem a cozinha pequena parecer ainda menor",
      level: 2,
      paragraphs: [
        "O primeiro erro é o excesso de cores escuras e muitos objetos à mostra. Em espaços pequenos, menos é mais: portas fechadas escondem a bagunça e acalmam o visual.",
        "O segundo é ignorar a iluminação. Uma fita de LED sob os armários aéreos ilumina a bancada e cria profundidade, fazendo a cozinha parecer maior do que é.",
        "Por fim, não superlote a bancada com eletrodomésticos. Escolha os essenciais — micro-ondas e air fryer compactos resolvem 80% das refeições do dia a dia sem tomar todo o espaço.",
      ],
    },
  ],
  faq: [
    {
      question: "Qual o melhor móvel para cozinha pequena?",
      answer:
        "Cozinhas compactas moduladas em MDP, com armários aéreos até o teto, são as mais indicadas. Elas aproveitam a vertical e cabem em metragens a partir de 4 m².",
    },
    {
      question: "Cozinha de MDP é resistente à umidade?",
      answer:
        "Sim, desde que tenha revestimento bem vedado nas bordas e pés reguláveis para afastar do piso. Evite contato direto e prolongado com água para durar mais.",
    },
    {
      question: "Quanto custa mobiliar uma cozinha pequena?",
      answer:
        "Depende do número de módulos, do material e do que está incluso (tampo, cuba, ferragens). Compare o conjunto completo — móvel, frete e montagem — e não só o preço do anúncio, que muda com promoções.",
    },
    {
      question: "Vale a pena cozinha planejada ou modulada para espaço pequeno?",
      answer:
        "Para a maioria, a modulada vence: custa muito menos, instala rápido e já cabe bem em cozinhas pequenas. A planejada só compensa em plantas muito irregulares.",
    },
    {
      question: "Como organizar uma cozinha pequena para caber tudo?",
      answer:
        "Use a vertical com aéreos e prateleiras, organizadores internos nas gavetas e ganchos nas laterais. Mantenha a bancada livre e guarde o que usa menos no alto.",
    },
  ],
};

// ----------------------------------------------------------------------------
//  GERADOR ESTRUTURADO PARA OS DEMAIS SLUGS DOS 5 CLUSTERS
// ----------------------------------------------------------------------------
interface GuideSeed {
  keyword: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  cross: ProductCategory[];
  ctaSlug: string;
  sub1: { heading: string; paragraphs: string[]; bullets?: string[] };
  sub2: { heading: string; paragraphs: string[] };
  callout: { variant: "dica" | "alerta"; title: string; text: string };
  sub3: { heading: string; paragraphs: string[] };
  faq: FaqItem[];
  extra?: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  table?: { headers: string[]; rows: string[][] };
  grid1Cat: ProductCategory;
  bestSlugs: string[];
  videoUrl?: string;
  videoTitle?: string;
}

const IMG = {
  retrateisPQ:"/banners/sofa-retratil-para-apartamento-pequeno.webp",
  melhoresGR:"/banners/melhor-guarda-roupa-de-casal-barato.webp", 
  quartoPequeno:"/banners/guarda-roupa-de-casal-para-quarto-pequeno.webp",
  apartamentopequeno:"/banners/como-escolher-moveis-para-apartamentos-pequenos.webp",
  arranhados:"/banners/como-tirar-arranhados-dos-moveis.webp",
  estalam:"/banners/porque-os-moveis-estalam.webp",
  envelopar:"/banners/como-envelopar-moveis.webp",
  pintar:"/banners/tintas-para-pintar-madeira.webp",
  comoInstalar:"/banners/como-instalar-painel-de-tv.webp",
  mdfCasal:"/banners/Como-comprar-moveis-pela-internet-com-seguranca copiar.webp",
  online:"/banners/Como-comprar-moveis-pela-internet-com-seguranca2.webp",
  quartocasal:"/banners/moveis-para-quarto-de-casal.webp",
  quartoinfantil:"/imagens/produtos/Quarto-de-Bebe-Completo-100-MDF-Comoda-Berco-e-Guarda-Roupa-Nina-Branco-Amadeirado.webp",
  madeiras:"/banners/Que-tipos-de-madeira-existem-para-fazer-moveis-para-casa.webp",
  curitiba:"/banners/loja-de-moveis-em-curitiba.webp",
  planejados:"/banners/moveis-modulados-madesa.webp",
   planejados2:"/banners/preco-moveis-planejados-cozinha-2026.webp",
   sofaretratil:"/banners/sofa-sem-caixa-retratil-180m-soft-petit-boucle-cama-inbox.webp",
  cozinha:
    "/banners/cozinha-moveis.webp",
    sofadecanto:"/banners/saofa-de-canto-ou-sofa-normal.webp",
    cozinha2:"/banners/cozinha-apartamento.webp",
    outlet:"/banners/loja-de-moveis-usados-em-marilia.webp",
    saoPaulo:"/banners/Rio-de-Janeiro-RJ-09-11-2021Marcas-dos-Cariocas-2021Lojas-de-moveis-e-decoracao.webp",
    office:"/banners/moveis-para-home-office.webp",
    usados:"/banners/loja-demoveis-usados.webp",
  
    sala2:"/banners/moveis-industriais-sala-estilo-urbano.webp",
  
  externa:
    "/banners/conjunto-para-jardim-com-1-sofa-2-poltronas-1-mesa-de-eb.webp",
  externa2:
    "/banners/moveis-para-area-varanda-e-area-externa.webp",
    freteGratis:"/banners/frete-gratis.png",
    externa3:
    "/banners/como-fazer-moveis-de-pallets.webp",
};

const titleCase = (slug: string): string =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const genericFaq = (keyword: string): FaqItem[] => [
  {
    question: `Vale a pena investir em ${keyword}?`,
    answer: `Sim. Com a curadoria certa de marcas e lojas, ${keyword} entrega bom custo-benefício e durabilidade para o uso doméstico.`,
  },
  {
    question: `Como escolher ${keyword} pela internet com segurança?`,
    answer:
      "Compre por vendedores oficiais (Mercado Livre e Shopee), confira avaliações reais e leia a descrição completa antes de fechar.",
  },
  {
    question: `Qual a faixa de preço de ${keyword}?`,
    answer:
      "Os preços variam bastante conforme material e tamanho. Sempre compare ao menos três anúncios e fique atento a cupons e frete grátis.",
  },
  {
    question: `${titleCase(keyword)} de MDP é durável?`,
    answer:
      "O MDP aguenta bem o uso residencial quando bem montado e mantido longe de umidade. Para acabamento premium, prefira o MDF.",
  },
  {
    question: `Como cuidar e conservar ${keyword}?`,
    answer:
      "Limpe com pano levemente úmido, evite produtos abrasivos e mantenha longe de calor e água. Reaperte parafusos a cada seis meses.",
  },
];

const SEEDS: Record<string, GuideSeed> = {
  "moveis-area-externa": {
    extra: [
      {
        heading: "Varanda e jardim: o que muda na escolha",
        paragraphs: [
          "Em varanda de apartamento, o limite é a passagem: conjunto que bloqueia a porta de correr vira obstáculo diário. Prefira peças dobráveis ou empilháveis e confira se o piso tem desnível ou ralo no caminho das pernas do móvel.",
          "No jardim, o inimigo é o contato permanente com umidade do solo. Pés com ponteira plástica ou metálica, madeira tratada e tecido removível para lavar aumentam muito a vida útil. Guarde almofadas em local seco: espuma que fica úmida mofa por dentro antes de aparecer por fora.",
        ],
      },
    ],
    keyword: "móveis para área externa",
    h1: "Móveis para Área Externa: Como Escolher Peças Resistentes ao Tempo",
    intro:
      "Montar uma área externa gostosa começa por móveis que aguentam sol e chuva. Veja como escolher sem se arrepender depois.",
    heroImage: IMG.externa,
    heroAlt: "Área externa moderna com móveis resistentes ao tempo",
    cross: CROSS_SELL["area-externa"],
    ctaSlug: "conjunto-mesa-ripada-4-cadeiras-aluminio-area-externa-salinas",
    grid1Cat: "area-externa",
    bestSlugs: ["conjunto-mesa-ripada-4-cadeiras-aluminio-area-externa-salinas"],
    sub1: {
      heading: "Quais materiais resistem ao sol e à chuva",
      paragraphs: [
        "Para área externa, fuja de materiais que incham com a umidade. Fibra sintética, alumínio e madeira tratada são as escolhas mais seguras.",
        "O alumínio não enferruja e é leve; a fibra sintética imita o vime sem desbotar; a madeira tratada pede manutenção, mas envelhece com charme.",
      ],
      bullets: [
        "Fibra sintética: leve, não desbota e resiste à chuva.",
        "Alumínio: não enferruja e é fácil de transportar.",
        "Madeira tratada (cumaru, eucalipto): rústica e firme.",
      ],
    },
    sub2: {
      heading: "Como montar uma área gourmet completa",
      paragraphs: [
        "Além de mesa e cadeiras, pense em quem vai receber. Uma churrasqueira elétrica e um bom cooler transformam qualquer varanda em ponto de encontro.",
        "Caixas de som bluetooth resistentes à água fecham a experiência sem complicação de instalação.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Use almofadas com tecido impermeável e capas de proteção. Elas dobram a vida útil dos estofados de área externa.",
    },
    sub3: {
      heading: "Comparativo de materiais para área externa",
      paragraphs: [
        "Veja lado a lado os materiais mais comuns para decidir conforme seu clima e nível de exposição ao tempo.",
      ],
    },
    faq: genericFaq("móveis para área externa"),
  },
 "moveis-home-office-barato": {
    extra: [{ heading: "Medidas e montagem que evitam dor nas costas", paragraphs: [
      "Home office barato não precisa ser desconfortável: o que protege o corpo é a relação entre altura da mesa, altura da cadeira e posição da tela. Mesa alta demais levanta os ombros; cadeira sem regulagem deixa o pé pendurado ou o joelho acima do quadril. Se o orçamento é curto, priorize a cadeira com regulagem e apoio lombar e economize na mesa, que pode ser simples e firme.",
      "Na montagem, confira a firmeza das pernas e o travamento do tampo: mesa que balança ao digitar cansa mais que mesa simples. Passe os cabos por trás com um organizador simples e deixe a tomada acessível sem arrastar o móvel."],
      bullets: ["Tampo com profundidade suficiente para monitor e teclado sem apertar os punhos.", "Cadeira com rodízio adequado ao piso: rodízio duro risca piso de madeira.", "Iluminação lateral à tela, nunca atrás dela, para não forçar a vista."] }],
    keyword: "móveis para home office barato",
    h1: "Móveis para Home Office Barato: Monte um Escritório Produtivo Gastando Pouco",
    intro:
      "Dá para montar um home office confortável e bonito sem estourar o orçamento. Veja as peças que realmente fazem diferença.",
    heroImage: IMG.office,
    heroAlt: "Home office compacto e organizado com escrivaninha e cadeira",
    cross: CROSS_SELL["home-office"],
    ctaSlug: "escrivaninha-de-ferro-90cm-jomatri-am90-dourado-branco-mesa-estudos",
    grid1Cat: "home-office",
    bestSlugs: ["escrivaninha-de-ferro-90cm-jomatri-am90-dourado-branco-mesa-estudos", "cadeira-escritorio-ergonomica-luvinco-g500-cinza-200kg-lombar"],
    sub1: {
      heading: "O essencial: mesa e cadeira certas",
      paragraphs: [
        "Antes de decorar, invista no básico que protege seu corpo: uma escrivaninha na altura certa e uma cadeira ergonômica.",
        "Mesa muito baixa força o pescoço; cadeira ruim detona a lombar em poucas semanas. Esses dois itens são prioridade absoluta.",
      ],
      bullets: [
        "Mesa entre 72 e 75 cm de altura é o padrão ergonômico.",
        "Cadeira com apoio lombar e regulagem de altura é indispensável.",
        "Prefira gavetas para esconder cabos e papelada.",
      ],
    },
    sub2: {
      heading: "Tecnologia que aumenta a produtividade",
      paragraphs: [
        "Com o mobiliário resolvido, um monitor extra, webcam e headset elevam o nível das reuniões sem custar uma fortuna.",
        "Uma impressora compacta fecha o setup de quem precisa de documentos no dia a dia.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Posicione a mesa perto de uma janela. Luz natural reduz a fadiga ocular e melhora o astral durante o expediente.",
    },
    sub3: {
      heading: "Quanto investir em cada item",
      paragraphs: ["Um guia rápido de prioridade de gastos para montar o home office por etapas."],
    },
    faq: genericFaq("móveis para home office barato"),
  },
  "moveis-quarto-casal": {
    extra: [{ heading: "O que o montador confere no quarto de casal", paragraphs: [
      "Quarto de casal falha por circulação, não por falta de móvel bonito. Deixe passagem livre dos dois lados da cama, espaço para abrir portas e gavetas do guarda-roupa sem bater na cama e um ponto de tomada acessível de cada lado. Guarda-roupa de porta de correr resolve quarto estreito, mas confira o trilho: porta que descarrilha é a queixa mais comum desse sistema.",
      "Na montagem, guarda-roupa alto precisa de fixação na parede e nivelamento cuidadoso: piso desnivelado faz a porta abrir sozinha e força as dobradiças. Cabeceira fixada na parede libera a base box e evita o vão onde o travesseiro cai."],
      bullets: ["Meça o quarto com a cama no lugar antes de escolher a largura do guarda-roupa.", "Confira a profundidade útil: cabide de adulto precisa de cerca de 55 cm para não amassar a roupa.", "Gaveta com corrediça telescópica aguenta mais peso e abre por inteiro."] }],
    keyword: "móveis para quarto de casal",
    h1: "Móveis para Quarto de Casal: Conforto, Espaço e Organização",
    intro:
      "O quarto de casal precisa equilibrar descanso e armazenamento. Veja como escolher cama, guarda-roupa e o clima ideal para dormir bem.",
    heroImage: IMG.quartocasal,
    heroAlt: "Quarto de casal moderno com guarda-roupa embutido e cama confortável",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: ["guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white", "cabeceira-cama-box-casal-305cm-2-mesas-innova-gelius-off-white"],
    videoUrl: "https://www.youtube.com/embed/FAHI1scB6u4?si=yIAiRdln9keip9J2",
    videoTitle: "Como Escolher o Guarda-Roupa Ideal para o Quarto de Casal",
    sub1: {
      heading: "Guarda-roupa: quantas portas você realmente precisa",
      paragraphs: [
        "Para casal, o ideal é a partir de 6 portas, com divisão de cabideiros, gavetas e prateleiras. Espelho central ajuda e amplia o ambiente.",
        "Meça a parede antes: um roupeiro grande demais engole o quarto e atrapalha a circulação.",
      ],
      bullets: [
        "6 a 8 portas atendem bem a maioria dos casais.",
        "Gavetas internas valem mais que portas extras.",
        "Espelho embutido amplia visualmente o quarto.",
      ],
    },
    sub2: {
      heading: "Cama box com baú: o segredo do espaço extra",
      paragraphs: [
        "Em quartos sem closet, a cama box com baú resolve o armazenamento de roupas de cama e itens fora de estação.",
        "Para noites melhores, um ar-condicionado split silencioso faz toda a diferença no verão.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Invista no colchão antes da decoração. É ele que define a qualidade do seu sono — o resto é complemento.",
    },
    sub3: {
      heading: "Comparativo de tamanhos de guarda-roupa",
      paragraphs: ["Use a tabela para cruzar o tamanho do quarto com o roupeiro ideal."],
    },
    faq: genericFaq("móveis para quarto de casal"),
  },
  "moveis-industriais-sala": {
    extra: [{ heading: "Peso, fixação e segurança no estilo industrial", paragraphs: [
      "Móvel industrial costuma juntar aço e madeira maciça ou chapa grossa: é pesado. Confira se o piso aguenta o peso concentrado nos pés, use feltro ou ponteira para não riscar e planeje a entrega — peça pesada em escada estreita vira problema antes de virar decoração.",
      "Prateleira industrial suspensa exige fixação em parede sólida com bucha adequada; em parede oca, o suporte precisa alcançar a estrutura. E confira o acabamento do metal: solda malfeita e ponta viva de ferro são defeitos comuns em peça barata desse estilo."] }],
    keyword: "móveis industriais para sala",
    h1: "Móveis Industriais para Sala: Estilo Urbano com Aço e Madeira",
    intro:
      "O estilo industrial une ferro, madeira e linhas cruas para uma sala moderna e cheia de personalidade. Veja como acertar na composição.",
    heroImage: IMG.sala2,
    heroAlt: "Sala de estar com móveis de estilo industrial em madeira e metal",
    cross: CROSS_SELL["sala"],
    ctaSlug: "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off",
    grid1Cat: "paineis",
    bestSlugs: ["rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off", "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai"],
    sub1: {
      heading: "Os pilares do estilo industrial",
      paragraphs: [
        "O industrial vive de contrastes: estruturas de metal preto com tampos de madeira clara, tijolinho aparente e iluminação pendente.",
        "Em casa, comece pelo rack ou painel com pés de ferro e vá somando peças aos poucos.",
      ],
      bullets: [
        "Estrutura metálica preta + madeira natural.",
        "Iluminação pendente com lâmpadas filamento.",
        "Tons neutros: cinza, preto, marrom e off-white.",
      ],
    },
    sub2: {
      heading: "Conforto sem perder a pegada urbana",
      paragraphs: [
        "Um sofá de linhas retas em tecido encorpado equilibra a frieza do metal e garante o conforto da sala.",
        "Complete o ambiente com uma boa TV no painel e um ventilador de teto de design para os dias quentes.",
      ],
    },
    callout: {
      variant: "alerta",
      title: "⚠️ Cuidado",
      text: "Não exagere no metal. Sem madeira e têxteis para equilibrar, a sala industrial fica fria e pouco acolhedora.",
    },
    sub3: {
      heading: "Comparativo de peças-chave",
      paragraphs: ["Confira as peças que mais entregam o visual industrial pelo melhor custo."],
    },
    faq: genericFaq("móveis industriais para sala"),
  },
  "mdf-vs-mdp-diferenca": {
    extra: [{ heading: "Como identificar o material no anúncio e na peça", paragraphs: [
      "Anúncio sério declara o material por parte do móvel: estrutura, portas e gavetas podem ser de chapas diferentes no mesmo produto. Desconfie de descrição que só diz madeira sem especificar. Na peça, o MDP mostra partículas maiores no miolo onde a fita de borda falta; o MDF tem miolo uniforme e fino.",
      "Para o montador, a diferença prática aparece no parafuso: o MDF segura a rosca com mais firmeza e aceita usinagem e pintura; o MDP pede cuidado para não espanar e sofre mais com umidade nas bordas. Nenhum dos dois é ruim por si só — o erro é pagar preço de MDF por móvel de MDP, ou exigir do MDP o acabamento que só o MDF entrega."],
      bullets: ["Confira a espessura das chapas: prateleira longa e fina empena com peso.", "Fita de borda bem colada protege os dois materiais da umidade.", "Em cozinha e banheiro, a vedação das bordas importa mais que o nome da chapa."] }],
    keyword: "diferença entre MDF e MDP",
    h1: "MDF vs MDP: a Diferença que Define a Durabilidade dos Seus Móveis",
    intro:
      "MDF e MDP parecem iguais na loja, mas se comportam de formas diferentes. Entenda qual escolher para cada móvel da casa.",
    heroImage: IMG.cozinha,
    heroAlt: "Comparação de painéis de madeira MDF e MDP usados em móveis",
    cross: CROSS_SELL["cozinha"],
    ctaSlug: "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: ["guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white", "cozinha-compacta-pop-com-armario-balcao-e-tampo-branco-madesa"],
    sub1: {
      heading: "Como cada material é fabricado",
      paragraphs: [
        "O MDF é feito de fibras de madeira prensadas, resultando em uma placa homogênea e densa. O MDP usa partículas maiores, com miolo menos uniforme.",
        "Essa diferença de estrutura explica tudo: o MDF aceita usinagem e detalhes; o MDP é mais econômico e ideal para superfícies retas.",
      ],
      bullets: [
        "MDF: fibras finas, denso, aceita curvas e frisos.",
        "MDP: partículas maiores, mais barato, ideal para peças retas.",
        "Ambos recebem revestimento BP para acabamento.",
      ],
    },
    sub2: {
      heading: "Qual escolher para cada cômodo",
      paragraphs: [
        "Para portas com detalhes e móveis de cozinha sob medida, o MDF compensa. Para guarda-roupas e estantes retas, o MDP entrega ótimo custo-benefício.",
        "O importante é que o móvel tenha bordas bem vedadas, independentemente do material.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Na hora de comparar preços, verifique a espessura da placa. Móveis de 18 mm são bem mais firmes que os de 15 mm.",
    },
    sub3: {
      heading: "Tabela comparativa MDF x MDP",
      paragraphs: ["Resumo prático para decidir em segundos qual material faz sentido para você. A tabela compara o comportamento típico de cada chapa; a ficha do anúncio é que declara o material, a espessura e o acabamento do modelo que você está olhando."],
    },
    table: {
      headers: ["Critério", "MDF", "MDP", "Ponto de atenção"],
      rows: [
        ["Miolo", "Fibras finas e uniformes", "Partículas maiores", "Confira o material por parte do móvel"],
        ["Acabamento", "Aceita usinagem, friso e pintura", "Melhor em superfície reta com revestimento", "Detalhe ripado pede chapa que aceite o corte"],
        ["Parafuso e ferragem", "Segura a rosca com mais firmeza", "Pede cuidado para não espanar", "Montagem e reaperto mudam a vida útil"],
        ["Umidade", "Sofre se a borda ficar exposta", "Sofre se a borda ficar exposta", "Vedação da borda importa nos dois"],
        ["Uso típico", "Portas com detalhe e peças pintadas", "Laterais, prateleiras e peças retas", "Espessura da chapa pesa tanto quanto o nome"],
      ],
    },
    faq: [
      { question: "MDF é sempre melhor que MDP?", answer: "Não. MDF leva vantagem em acabamento, usinagem e pintura; MDP bem especificado funciona bem em peça reta e costuma custar menos. Durabilidade depende de espessura, borda vedada, ferragem e montagem." },
      { question: "MDP aguenta guarda-roupa e cozinha?", answer: "Aguenta quando a chapa, as ferragens e a montagem são adequadas e a borda está vedada. Em cozinha, o ponto crítico é umidade perto da pia e do piso, nos dois materiais." },
      { question: "Como sei se o anúncio é MDF ou MDP de verdade?", answer: "Anúncio sério declara o material por parte do móvel: estrutura, portas e gavetas podem ser de chapas diferentes. Se a descrição só diz madeira sem especificar, pergunte ao vendedor antes de comprar." },
      { question: "Espessura da chapa importa mais que o material?", answer: "Importa muito: prateleira longa e fina empena com peso em qualquer chapa. Confira a espessura declarada nas peças que carregam peso e compare modelos com a mesma especificação." },
      { question: "Móvel misto, com MDF e MDP, é problema?", answer: "Não necessariamente: é comum usar cada chapa onde ela rende melhor. O problema é pagar por uma especificação e receber outra, por isso a declaração por parte do móvel precisa estar clara no anúncio." },
    ],
  },
  // Cole este bloco DENTRO do objeto SEEDS (após as seeds existentes):

  "moveis-planejados-vs-modulados": {
    extra: [
      {
        heading: "Quanto custa: como comparar sem cair em promessa de preço",
        paragraphs: [
          "Não existe tabela única de planejados: o valor muda com material, ferragens, região e acabamento. A forma honesta de comparar é pedir orçamentos com o mesmo desenho e a mesma lista de ferragens, e somar tudo o que fica fora da proposta — bancada, cuba, eletros, instalação elétrica e hidráulica.",
          "No modulado, o custo total é mais previsível: some os módulos, o frete e a montagem. É essa previsibilidade, mais que o preço de etiqueta, que costuma decidir a favor do modulado em ambientes retos e padronizados.",
        ],
      },
    ],
    keyword: "móveis planejados vs modulados",
    h1: "Móveis Planejados vs Modulados: Qual Vale Mais a Pena?",
    intro: "Na hora de mobiliar a casa, a dúvida entre planejado e modulado aparece cedo. Os dois têm vantagens reais — o segredo está em entender qual se encaixa no seu orçamento, espaço e estilo de vida. Aqui você vai ver as diferenças de forma clara e objetiva para não errar na escolha.",
    heroImage: IMG.planejados,
    heroAlt: "Sala com móveis modulados modernos em tons neutros",
    cross: CROSS_SELL["sala"],
    ctaSlug: "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: ["guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white", "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off"],
    sub1: {
      heading: "O que são móveis planejados e como funcionam",
      paragraphs: [
        "Móveis planejados são fabricados sob medida para o seu espaço específico. Um marceneiro ou empresa especializada tira as medidas do ambiente, projeta os módulos no software e produz tudo pensando em cada centímetro da sua parede, teto e piso.",
        "A vantagem é o aproveitamento total do espaço: sem vãos perdidos, sem folgas estranhas, com acabamento que parece parte da construção. O ponto negativo é o custo — normalmente entre 3 e 6 vezes mais caro que a versão modulada equivalente.",
        "Se você está reformando, construindo ou tem um espaço com medidas fora do padrão (paredes inclinadas, nichos, pilares), os planejados resolvem o que os modulados não conseguem encaixar.",
      ],
      bullets: [
        "Fabricados sob medida para o seu ambiente",
        "Prazo de entrega de 30 a 90 dias em média",
        "Instalação incluída no serviço",
        "Não pode ser levado se você mudar de casa",
      ],
    },
    sub2: {
      heading: "Móveis modulados: flexibilidade e preço acessível",
      paragraphs: [
        "Modulados são produzidos em série com medidas padronizadas. Você compra peças prontas e combina como quiser — um armário de 6 portas, uma estante com nichos, um rack com painel. Chegam desmontados, mas com manual de montagem simples.",
        "O preço é bem menor, a entrega costuma ser rápida (às vezes em menos de 7 dias) e, se você mudar de casa, leva tudo junto. A limitação é que em ambientes com medidas incomuns sobram espaços vazios que precisam de criatividade para disfarçar.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Se você mora de aluguel ou planeja mudar nos próximos 2-3 anos, os modulados são a escolha mais inteligente: você leva tudo junto e não perde o investimento.",
    },
    sub3: {
      heading: "Comparativo rápido: planejado vs modulado",
      paragraphs: [
        "A tabela abaixo resume os principais pontos de diferença entre os dois tipos. Use para tomar a decisão com base no que mais importa para você: budget, prazo, flexibilidade ou acabamento final.",
      ],
    },
    faq: [
      {
        question: "Móveis planejados duram mais que modulados?",
        answer: "Depende do material, não do tipo. Planejados e modulados de MDF de boa qualidade têm durabilidade semelhante (10-15 anos ou mais). O que faz diferença é a espessura do painel (prefira 18mm ou mais) e a qualidade das ferragens.",
      },
      {
        question: "Quanto tempo demora para entregar móveis planejados?",
        answer: "Em média de 45 a 90 dias após a assinatura do contrato. Inclui projeto, aprovação, fabricação e instalação. Em períodos de alta demanda (festas de fim de ano, maio-junho) pode passar de 90 dias.",
      },
      {
        question: "Posso misturar planejado com modulado na mesma casa?",
        answer: "Sim, e é uma estratégia comum para reduzir custos. Muita gente usa planejado só na cozinha (onde o aproveitamento de espaço é crítico) e modulado nos quartos e sala.",
      },
      {
        question: "Móveis modulados servem em qualquer tamanho de ambiente?",
        answer: "Servem bem em ambientes com medidas próximas ao padrão. Em ambientes muito pequenos ou com formatos irregulares, pode sobrar espaço. Nesses casos vale combinar modulados com nichos ou prateleiras sob medida.",
      },
      {
        question: "Qual o preço médio de um guarda-roupa planejado vs modulado?",
        answer: "Um guarda-roupa modulado de casal com 6 portas custa em média R$ 1.200 a R$ 2.500. O equivalente planejado fica entre R$ 4.000 e R$ 12.000 dependendo do tamanho, material e região do Brasil.",
      },
    ],
  },




  "moveis-quarto-infantil": {
    keyword: "móveis para quarto infantil",
    h1: "Móveis para Quarto Infantil: Como Montar um Quarto Seguro e Funcional",
    intro: "Montar o quarto das crianças vai muito além do estilo — segurança e durabilidade precisam estar em primeiro lugar. As crianças crescem rápido e os móveis precisam acompanhar essa fase sem precisar trocar tudo a cada dois anos. Veja o que considerar antes de comprar.",
    heroImage: IMG.quartoinfantil,
    heroAlt: "Quarto infantil organizado com cama, guarda-roupa e espaço de estudo",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "cabeceira-cama-box-casal-305cm-2-mesas-innova-gelius-off-white",
    grid1Cat: "quartos",
    bestSlugs: ["cabeceira-cama-box-casal-305cm-2-mesas-innova-gelius-off-white", "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white"],
    sub1: {
      heading: "Segurança em primeiro lugar: o que avaliar nos móveis infantis",
      paragraphs: [
        "Móveis infantis precisam ter cantos arredondados ou proteções de borracha nas quinas. Crianças correm, tropeçam e se machucam — um canto vivo de MDF na altura do rosto de uma criança de 3 anos é um risco real.",
        "Verifique também se os móveis têm o Inmetro (ou ao menos indicação de conformidade com normas ABNT para móveis infantis). Berços e camas devem ter grades ou proteções laterais adequadas para a faixa etária do seu filho.",
        "Armários e estantes altos devem ser sempre fixados na parede — tombamentos de móveis são uma das principais causas de acidentes domésticos com crianças pequenas. Não abra mão desse detalhe.",
      ],
      bullets: [
        "Cantos arredondados ou com protetor de borracha",
        "Certificação Inmetro para berços e beliches",
        "Fixação na parede para móveis altos",
        "Tintas e vernizes atóxicos (especialmente em berços)",
      ],
    },
    sub2: {
      heading: "Móveis que crescem com a criança: como economizar a longo prazo",
      paragraphs: [
        "A estratégia mais inteligente é comprar móveis que se adaptam. Uma bicama resolve o problema tanto quando o filho é pequeno (cama simples com cama auxiliar para visitas) quanto quando cresce (cama de casal no andar de cima). Guarda-roupas com prateleiras ajustáveis duram dos 0 aos 15 anos sem problema.",
        "Evite móveis com tema muito específico (personagens de desenho, por exemplo) — em 2-3 anos a criança muda de fase e o móvel parece ultrapassado. Prefira peças neutras que ganham personalidade com acessórios trocáveis como almofadas, adesivos e colchas.",
      ],
    },
    callout: {
      variant: "alerta",
      title: "⚠️ Cuidado",
      text: "Beliches precisam de proteção lateral em todas as camas do andar superior, com no mínimo 16 cm de altura. Nunca coloque criança menor de 6 anos na cama de cima.",
    },
    sub3: {
      heading: "Melhores opções de camas e armários para quarto infantil",
      paragraphs: [
        "Os produtos abaixo reúnem segurança, boa avaliação de compradores e custo-benefício real. São opções que funcionam tanto para o primeiro quarto de um bebê quanto para crianças em idade escolar.",
      ],
    },
    faq: [
      {
        question: "Com que idade a criança pode dormir em beliche?",
        answer: "O recomendado é a partir dos 6 anos para a cama de cima. Antes disso, o risco de queda é alto. Mesmo depois dos 6 anos, a escada deve ser firme e a proteção lateral obrigatória.",
      },
      {
        question: "Qual o tamanho ideal de cama para quarto infantil?",
        answer: "Para crianças até 10-12 anos, cama solteiro (88x188cm) ou solteiro plus (96x203cm) resolve bem. A bicama é excelente porque ocupa o espaço de uma cama simples mas tem a segunda cama escondida para quando precisar.",
      },
      {
        question: "MDF é seguro para quarto de criança?",
        answer: "Sim, o MDF certificado (com baixa emissão de formaldeído, norma ABNT NBR 15316) é seguro. Evite comprar de marcas sem procedência. A maioria dos móveis de quarto infantil do mercado formal usa MDF dentro das normas.",
      },
      {
        question: "Como organizar o quarto infantil para ter mais espaço para brincar?",
        answer: "Use camas com baú embaixo para guardar brinquedos, prateleiras na parede em vez de estantes no chão, e guarda-roupas com espelho para dar sensação de amplitude. Manter o piso livre é prioridade — criança precisa de espaço para brincar no chão.",
      },
      {
        question: "Quanto custa mobiliar um quarto infantil completo?",
        answer: "Com móveis modulados de boa qualidade, um quarto infantil completo (cama, guarda-roupa, escrivaninha e estante) fica entre R$ 2.500 e R$ 5.000. A versão planejada fica entre R$ 8.000 e R$ 20.000 dependendo do tamanho e da marcenaria.",
      },
    ],
  },

  "por-que-moveis-estalam": {
    keyword: "por que móveis estalam de madrugada",
    h1: "Por Que Móveis Estalam de Madrugada? A Explicação Real",
    intro: "Você ouve aquele estalo do armário ou do assoalho de madrugada e por um segundo pensa que tem alguém na casa. Não tem. O que acontece é física pura — e entender o motivo ajuda a saber se o seu móvel está saudável ou está dando sinal de problema.",
    heroImage: IMG.estalam,
    heroAlt: "Quarto escuro com armário de madeira iluminado levemente",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white",
    grid1Cat: "quartos",
    bestSlugs: ["guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white", "cabeceira-cama-box-casal-305cm-2-mesas-innova-gelius-off-white"],
    sub1: {
      heading: "A física por trás do estalo: dilatação e contração térmica",
      paragraphs: [
        "Madeira e MDF são materiais que se dilatam com o calor e contraem com o frio. Durante o dia, com a temperatura mais alta, as fibras do material se expandem levemente. À noite, quando esfria, elas voltam à posição original — e esse movimento cria o estalo.",
        "De madrugada o efeito é mais perceptível porque é o pico de diferença de temperatura entre o dia mais quente e a noite mais fria. Além disso, o silêncio amplifica qualquer ruído. É o mesmo princípio das tubulações que estaluram quando você liga o aquecimento.",
        "Móveis novos estalam mais porque ainda estão se acomodando. Com o tempo, após passar por vários ciclos de dilatação e contração, o material se estabiliza e os estalos diminuem naturalmente.",
      ],
      bullets: [
        "Dilatação no calor + contração no frio = esforço nas juntas",
        "A madrugada é o momento de maior queda de temperatura",
        "Móveis novos estalam mais nos primeiros meses",
        "Ambientes com variação brusca de temperatura agravam o efeito",
      ],
    },
    sub2: {
      heading: "Quando o estalo é sinal de problema real",
      paragraphs: [
        "A maioria dos estalos noturnos é totalmente normal. Mas se os estalos forem frequentes durante o dia, especialmente quando você usa o móvel, ou se você notar tábuas se soltando, portas empenando ou gavetas travando, pode ser umidade excessiva danificando o material.",
        "MDF exposto à umidade incha de forma irreversível. Se o local for muito úmido (como embaixo de janelas com condensação ou perto de paredes com infiltração), vale usar um desumidificador ou verificar se há problema de umidade na alvenaria antes de atribuir tudo à 'dilatação normal'.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Se os estalos te incomodam muito, um umidificador de ambiente pode ajudar — ele reduz a variação de umidade relativa do ar que também contribui para o movimento das fibras da madeira.",
    },
    sub3: {
      heading: "Como escolher móveis mais estáveis",
      paragraphs: [
        "Móveis de MDF de alta densidade com boa qualidade de ferragens estalem menos que os de baixa qualidade. Abaixo, algumas opções com boa durabilidade para ambientes residenciais comuns.",
      ],
    },
    faq: [
      {
        question: "Por que o assoalho range quando piso nele?",
        answer: "Geralmente é porque as tábuas do piso estão se movendo contra os pregos ou grampos da fixação. Pode ser dilatação natural, mas também pode indicar que a fixação está frouxa. Em pisos flutuantes, pode ser falta de espaçamento nas bordas para dilatação.",
      },
      {
        question: "Móvel novo estalando é defeito?",
        answer: "Normalmente não. Móveis novos passam por um período de acomodação onde o material se ajusta às condições de temperatura e umidade do ambiente. Se os estalos não diminuírem após 2-3 meses, vale contatar o fabricante.",
      },
      {
        question: "Madeira macica estala mais que MDF?",
        answer: "Madeira macica tende a estalar mais porque tem fibras naturais que reagem mais intensamente às variações climáticas. O MDF é mais uniforme e homogêneo, então os estalos costumam ser menos frequentes — mas acontecem também.",
      },
      {
        question: "Como reduzir os estalos nos móveis?",
        answer: "Manter a umidade relativa do ar entre 50-60% é o principal fator. Um umidificador (no inverno seco) ou desumidificador (em ambientes muito úmidos) ajuda bastante. Também evite colocar móveis de madeira diretamente em paredes com umidade.",
      },
      {
        question: "Estalo em móvel pode indicar cupim?",
        answer: "Cupim não produz estalo — ele come silenciosamente. O que pode indicar cupim é pó fino de madeira aparecendo abaixo do móvel, madeira que parece oca ao bater, ou pequenos orifícios na superfície. Nesses casos, chame um dedetizador.",
      },
    ],
  },



  "como-restaurar-moveis-madeira": {
    extra: [
      {
        heading: "Pintar ou envelopar: quando cada caminho faz sentido",
        paragraphs: [
          "Pintura é o caminho quando a superfície está íntegra e você quer mudar a cor de forma durável: lixar, corrigir imperfeições, aplicar fundo e pintar em camadas finas. Pular o fundo em MDF e MDP faz a tinta marcar a emenda das chapas e descascar nas bordas.",
          "O envelopamento com adesivo vinílico resolve rápido e sem sujeira, e é reversível — bom para móvel alugado ou mudança temporária. Ele não corrige superfície estufada, lascada ou com umidade: o adesivo copia o defeito e descola onde há pó ou gordura. Limpe, desengordure e teste um pedaço escondido antes de envelopar a peça inteira.",
        ],
        bullets: [
          "Borda é o ponto fraco dos dois métodos: reforce com fita de borda nova ou acabamento caprichado.",
          "Desmonte portas e gavetas para pintar ou envelopar: o resultado fica uniforme e sem escorrimento.",
          "Respeite o tempo de cura da tinta antes de remontar e usar o móvel.",
        ],
      },
    ],
    keyword: "como restaurar móveis de madeira",
    h1: "Como Restaurar Móveis de Madeira: Do Arranhado ao Acabamento Novo",
    intro: "Uma cadeira com verniz gasto, uma mesa riscada ou um armário com manchas não precisam ir para o lixo. Restaurar móveis de madeira é mais simples do que parece — e o resultado final, quando bem feito, é melhor do que o original. Veja como fazer com as ferramentas certas.",
    heroImage: IMG.arranhados,
    heroAlt: "Sala com móvel de madeira macica restaurado com acabamento natural",
    cross: CROSS_SELL["sala"],
    ctaSlug: "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
    grid1Cat: "sofas",
    bestSlugs: ["sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai", "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off"],
    sub1: {
      heading: "Avaliando o estado do móvel antes de começar",
      paragraphs: [
        "O primeiro passo é entender o que está danificado: é só o verniz desgastado, há arranhões profundos, a madeira está manchada por água, ou tem peças quebradas? Cada problema tem um tratamento diferente e pode mudar muito o trabalho necessário.",
        "Verniz gasto ou arranhado superficialmente é o caso mais fácil — lixar e revernirzar resolve. Manchas de água na madeira clara são mais trabalhosas e podem precisar de clareamento com oxalato de sódio. Peças quebradas precisam de cola específica para madeira (como PVA ou cola branca especial) e grampos para fixação durante a cura.",
        "Se a madeira estiver podre, com cupim ativo ou deformada estruturalmente, avalie se o custo da restauração compensa — às vezes um móvel novo sai mais barato e dura mais.",
      ],
      bullets: [
        "Verniz gasto: lixar e re-envernizar",
        "Arranhões profundos: massa para madeira + lixar + verniz",
        "Manchas de água: lixar ou tratar com oxalato",
        "Peças soltas: cola PVA e grampos",
      ],
    },
    sub2: {
      heading: "O processo de lixamento e acabamento final",
      paragraphs: [
        "Comece com lixa grossa (80 ou 100) para remover o verniz antigo e nivelar imperfeições. Em seguida, passe lixa média (150) e finalize com lixa fina (220) para deixar a superfície completamente lisa. Sempre lixe a favor do veio da madeira — nunca em círculos, pois deixa marcas que aparecem no acabamento.",
        "Depois de lixar, limpe o pó com um pano levemente úmido e espere secar bem. Aplique o verniz ou selador em camadas finas — duas ou três demãos finas são sempre melhores que uma grossa. Lixe levemente entre cada demão com lixa 220 para melhorar a aderência.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Para arranhões pequenos e rasos em madeira escura, experimente passar a polpa de uma noz diretamente no risco — os óleos naturais da noz disfarçam arranhões superficiais de forma surpreendente.",
    },
    sub3: {
      heading: "Quando vale restaurar e quando é hora de trocar",
      paragraphs: [
        "Restaurar é vantajoso para peças com valor sentimental, madeira macica de qualidade (que dificilmente encontramos no preço equivalente hoje) ou móveis com design diferenciado. Para móveis de MDF ou MDP danificados por umidade, a restauração raramente compensa — o material inchado não volta ao normal.",
      ],
    },
    faq: [
      {
        question: "Como tirar mancha de água de móvel de madeira?",
        answer: "Para manchas brancas (névoa superficial no verniz), tente passar um pano com pasta de dente branca em movimentos circulares suaves. Para manchas mais profundas que chegaram na madeira, lixe a área afetada e re-envernize. Oxalato de sódio (vendido em lojas de restauração) funciona bem para manchas escuras.",
      },
      {
        question: "Qual verniz é melhor para restaurar móveis?",
        answer: "Para uso interno, verniz à base de água (PU aquoso) é mais prático: seca rápido, cheiro fraco e fácil de aplicar. Para móveis externos ou com muito uso (mesas, pisos), verniz poliuretano à base de solvente é mais resistente, mas tem cheiro forte e precisa de boa ventilação.",
      },
      {
        question: "Como consertar risco profundo em móvel de madeira?",
        answer: "Use massa para madeira (tipo 'Madeirite') na cor mais próxima da madeira. Aplique com espátula, deixe secar completamente, lixe até ficar nivelado e re-envernize toda a área. Para resultados mais invisíveis, misture serragem fina da própria madeira com cola PVA para fazer uma massa personalizada.",
      },
      {
        question: "Posso pintar por cima de verniz sem lixar?",
        answer: "Não é recomendado. A tinta não adere bem em superfícies envernizadas e vai descascar em pouco tempo. O correto é lixar a superfície com lixa 150 para criar aderência, mesmo que não remova todo o verniz antigo.",
      },
      {
        question: "Como restaurar móvel de madeira manchado por mofo?",
        answer: "Primeiro, elimine a causa da umidade. Depois, lixe a área manchada e aplique uma solução de água com água sanitária (1 parte de sanitária para 5 de água) com escova. Deixe agir 15 minutos e limpe bem. Deixe secar completamente antes de lixar e re-envernizar.",
      },
    ],
  },



  "melhores-lojas-moveis-online": {
    extra: [
      {
        heading: "Outlet, pequenos defeitos e frete grátis: onde mora o risco",
        paragraphs: [
          "Móvel de outlet ou com pequeno defeito pode ser ótima compra quando o defeito é estético e está descrito com foto. O risco aparece quando o anúncio não diz onde está o defeito: trinca em ponto de parafuso, corrediça empenada ou chapa estufada comprometem a montagem e não têm conserto simples. Peça foto do defeito antes de fechar e confirme se a troca continua valendo.",
          "Frete grátis também merece leitura: confira se vale para o seu CEP, qual é o prazo real e se a entrega é até a portaria ou dentro do imóvel. Móvel grande entregue só na calçada pode custar mais em carreto e ajudante do que a economia do frete.",
          "Loja física ou online, o critério é o mesmo em qualquer cidade: reputação verificável, descrição completa com medidas e material, política de troca clara e canal de atendimento que responde. Preço muito abaixo de todos os concorrentes, sem explicação, é sinal de alerta — não de oportunidade.",
        ],
        bullets: [
          "Some o custo total: móvel + frete + montagem + eventual carreto.",
          "Guarde print do anúncio com medidas, material e prazo prometidos.",
          "Confira voltagem e dimensões de eletrodomésticos antes do checkout.",
          "Desconfie de pagamento fora da plataforma: é onde o golpe acontece.",
        ],
      },
    ],
    keyword: "melhores lojas de móveis online",
    h1: "Melhores Lojas de Móveis Online em 2026: Onde Comprar com Segurança",
    intro: "Comprar móvel online ainda gera insegurança em muita gente — e com razão, já que errar em tamanho ou qualidade é problema chato de resolver. Mas hoje as grandes lojas têm políticas de troca claras e entrega rastreável. Veja quais são as mais confiáveis e o que observar antes de fechar o pedido.",
    heroImage: IMG.online,
    heroAlt: "Sala de estar mobilada com móveis comprados online com bom custo-benefício",
    cross: CROSS_SELL["sala"],
    videoUrl: "https://www.youtube.com/embed/vMsyFy2-BSU?si=thtr5nPVx5OxFwGG",
    videoTitle: "COMO ESCOLHER MESAS NA SHOPEE, MESAS INDICADAS POR UM MONTADOR",
    ctaSlug: "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
    grid1Cat: "sofas",
    bestSlugs: ["sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai", "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off"],
    sub1: {
      heading: "O que avaliar antes de comprar móvel em qualquer loja online",
      paragraphs: [
        "Antes de olhar o preço, verifique a política de troca e devolução. Móveis têm prazo legal de 7 dias para arrependimento (válido para compras online, conforme CDC), mas as condições para devolução variam muito entre lojas — algumas exigem que o produto esteja desmontado e na embalagem original.",
        "Leia as avaliações focando nos comentários negativos e na resposta da loja. Uma loja que responde problemas publicamente e resolve demonstra compromisso real com o cliente. Loja que some nos comentários negativos é sinal de alerta.",
        "Verifique o CNPJ no site da Receita Federal e confira o endereço físico da empresa. Lojas com sede física (mesmo que só depósito) têm mais onde ser encontradas em caso de problema do que as que operam só em marketplace sem endereço claro.",
      ],
      bullets: [
        "Política de devolução clara (prazo e condições)",
        "Avaliações com comentários reais de compradores",
        "CNPJ verificável e endereço físico",
        "Garantia do fabricante contra defeitos",
      ],
    },
    sub2: {
      heading: "Marketplace vs loja própria: vantagens de cada um",
      paragraphs: [
        "Comprar em marketplaces como Shopee, Mercado Livre e Amazon tem a vantagem da proteção de plataforma — se o produto não chegar ou vier com defeito, a plataforma media o conflito. O risco é menor porque a loja sabe que uma avaliação ruim afeta toda sua operação.",
        "Lojas próprias de fabricantes (como Madesa, Politorno, Carraro) costumam ter preços mais diretos e suporte técnico específico do produto, além de peças de reposição disponíveis. Vale comprar direto quando você já conhece a marca e quer montar uma cozinha ou quarto completo.",
      ],
    },
    callout: {
      variant: "alerta",
      title: "⚠️ Cuidado",
      text: "Desconfie de preços muito abaixo do mercado em sites desconhecidos. Golpes com 'móveis que nunca chegam' ou chegam completamente diferentes do anunciado são comuns em sites sem reputação estabelecida.",
    },
    sub3: {
      heading: "Nossas recomendações de produtos com bom custo-benefício",
      paragraphs: [
        "Os produtos abaixo são exemplos da curadoria para você comparar. Frete, prazo e condições variam por vendedor e CEP: confira o custo total no anúncio antes de fechar.",
      ],
    },
    faq: [
      {
        question: "É seguro comprar móvel na Shopee?",
        answer: "Sim, quando você compra de vendedores com avaliação acima de 4,5 estrelas e histórico de vendas. A plataforma tem proteção ao comprador e sistema de resolução de disputas. Sempre leia os comentários recentes e verifique se o vendedor responde reclamações.",
      },
      {
        question: "Como funciona a montagem de móveis comprados online?",
        answer: "A maioria dos móveis vendidos online vem com manual e ferragens, e a montagem costuma ser contratada à parte. O valor varia por tipo de móvel e cidade: peça orçamento antes de comprar e some ao custo total. Em Marília e região, indicamos montadores parceiros.",
      },
      {
        question: "O que fazer quando o móvel chega com peça quebrada?",
        answer: "Fotografe o dano assim que abrir a embalagem, antes de montar qualquer coisa. Entre em contato com a loja imediatamente (prazo legal para reclamação de defeito é 90 dias para produtos duráveis). Com fotos, a resolução é muito mais rápida.",
      },
      {
        question: "Vale mais comprar em lojas físicas ou online?",
        answer: "Para peças grandes e caras (sofás, camas), ver pessoalmente antes de comprar tem valor real. Online costuma haver mais variedade e comparação fácil de preço. Uma estratégia comum: ver na loja física para ter referência de qualidade e comparar online a mesma marca ou similar, somando frete e montagem.",
      },
      {
        question: "Como calcular o frete de móvel grande?",
        answer: "Use o CEP de destino no anúncio antes de comprar. Móveis grandes costumam ter frete calculado por volume, não só por peso. Confira se um eventual frete grátis vale para o seu CEP e se a entrega é dentro do imóvel ou só até a portaria.",
      },
    ],
  },





  "moveis-usados-perto-de-mim": {
    keyword: "móveis usados perto de mim",
    h1: "Móveis Usados Perto de Mim: Como Encontrar, Negociar e Não Se Arrepender",
    intro: "Comprar móvel usado é inteligente quando você sabe o que está fazendo. Um guarda-roupa de madeira macica de segunda mão pode ser infinitamente melhor que um MDF barato novo. O problema é saber avaliar o estado e negociar o preço certo. Veja o passo a passo.",
    heroImage: IMG.usados,
    heroAlt: "Sala com mix de móveis antigos restaurados e modernos",
    cross: CROSS_SELL["sala"],
    ctaSlug: "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
    grid1Cat: "sofas",
    bestSlugs: ["sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai", "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white"],
    sub1: {
      heading: "Onde encontrar móveis usados de qualidade na sua região",
      paragraphs: [
        "O OLX e o Facebook Marketplace são os maiores classificados de usados no Brasil. Filtre por cidade ou raio de distância e você encontra desde peças avulsas até casas completas sendo desmobilizadas. Grupos de Facebook locais (como 'Compra e Venda [nome da cidade]') costumam ter preços ainda melhores por serem menos concorridos.",
        "Brechós de móveis físicos são outra boa opção — você vê pessoalmente antes de comprar. Em cidades maiores, há brechós especializados em móveis antigos e vintage que restauram as peças antes de vender. O preço é um pouco maior, mas vem com mais segurança.",
        "Leilões de falência de empresas e de bens penhorados também aparecem móveis de escritório e comerciais em ótimo estado por preços muito abaixo do mercado. Acompanhe sites como Superbid e Leiloeiro.com.",
      ],
      bullets: [
        "OLX e Facebook Marketplace: maior volume de anúncios",
        "Grupos locais do Facebook: preços mais negociáveis",
        "Brechós físicos de móveis: você vê antes de comprar",
        "Leilões online: móveis de empresa em ótimo estado",
      ],
    },
    sub2: {
      heading: "Como avaliar um móvel usado antes de comprar",
      paragraphs: [
        "Verifique os pontos críticos: gavetas abrem e fecham suaves? Portas fecham alinhadas sem esforço? Estrutura está firme sem balançar? Em móveis de madeira macica, bata levemente — som oco pode indicar cupim. Em MDF, verifique as bordas e partes inferiores (próximas ao chão) por sinais de inchaço por umidade.",
        "Para sofás usados, sente e avalie a espuma — se afundar demais e não voltar, a espuma está cansada e não compensa. Cheire o tecido: cheiro de mofo não sai com limpeza simples. Para colchões e camas box, avalie o histórico de uso — esses itens têm limite de vida útil independente da aparência externa.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Leve uma fita métrica e a planta do seu espaço ao ver o móvel. O maior arrependimento em compra de usado é pegar uma peça linda que não cabe onde você planejou.",
    },
    sub3: {
      heading: "Quando vale mais comprar novo",
      paragraphs: [
        "Para colchões, espumas e qualquer item de higiene (estofados muito usados), novo geralmente é mais seguro. Para peças estruturais de madeira macica, uma peça usada de qualidade frequentemente supera em durabilidade um MDF barato novo. Abaixo, as melhores opções novas com custo-benefício real.",
      ],
    },
    faq: [
      {
        question: "Como negociar o preço de móvel usado?",
        answer: "Pesquise o preço do produto novo antes de ir. Um desconto razoável para usado em bom estado é 40-60% do valor novo. Se tiver defeito visível, negocie mais. Propor pagar à vista em dinheiro geralmente garante um desconto extra de 10-20% em transações pessoais.",
      },
      {
        question: "É seguro comprar móvel usado de estranhos?",
        answer: "Na maioria das vezes sim, com alguns cuidados. Prefira fazer a transação em local público ou com outra pessoa junto. Não transfira dinheiro antes de ver o produto pessoalmente. Em transações pelo Facebook Marketplace, verifique o perfil da pessoa — tempo de conta e histórico de comentários.",
      },
      {
        question: "Como verificar se móvel tem cupim?",
        answer: "Procure por pó fino de madeira (serragem) abaixo ou dentro do móvel, pequenos orifícios redondos na superfície e madeira que soa oca ao bater. Cupim ativo é problema sério — o tratamento é possível mas trabalhoso. Não compre peças com cupim ativo a menos que saiba exatamente o que está fazendo.",
      },
      {
        question: "Vale comprar guarda-roupa usado?",
        answer: "Sim, se a estrutura estiver boa. Guarda-roupas antigos de madeira macica frequentemente são mais sólidos que os de MDF novos e baratos. Verifique se as portas fecham direito, se os pés estão firmes e se não há sinal de umidade nas partes internas. Um bom guarda-roupa usado pode durar décadas.",
      },
      {
        question: "Como transportar móvel grande comprado de particular?",
        answer: "Para peças que cabem desmontadas, geralmente dá para levar em carro grande ou alugado. Para peças grandes (armários, sofás), contrate um frete com caminhonete — no Indriver e 99 há categoria de transporte de cargas. Uma mudança pequena com um ajudante fica em torno de R$ 100-250 dependendo da distância.",
      },
    ],
  },





  "tipos-madeira-para-moveis": {
    keyword: "tipos de madeira para móveis",
    h1: "Tipos de Madeira para Móveis: Qual Usar em Cada Situação",
    intro: "Nem toda madeira é igual — e entender a diferença entre MDF, MDP, madeira macica e compensado salva você de comprar um móvel que parece ótimo na loja mas decepciona em 2 anos. Aqui está o guia honesto sobre cada material.",
    heroImage: IMG.madeiras,
    heroAlt: "Detalhe de acabamento em madeira macica com veio natural visível",
    cross: CROSS_SELL["sala"],
    ctaSlug: "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off",
    grid1Cat: "paineis",
    bestSlugs: ["rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off", "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white"],
    sub1: {
      heading: "MDF e MDP: os mais usados no mercado",
      paragraphs: [
        "MDF (Medium Density Fiberboard) é feito de fibras de madeira prensadas com resina. A superfície é lisa e aceita pintura, fórmica e revestimentos com excelência. É o material mais usado em móveis de cozinha, banheiro e guarda-roupas de qualidade. A desvantagem é sensibilidade à umidade: MDF molhado incha e não volta ao normal.",
        "MDP (Medium Density Particleboard) é feito de partículas maiores de madeira prensadas — mais barato que MDF, mas também menos resistente a umidade e com acabamento de superfície levemente inferior. Móveis populares e econômicos usam muito MDP. Identifique pelo preço e pela textura mais granulada nas bordas cortadas.",
        "Para móveis externos ou muito expostos à umidade, nenhum dos dois é recomendado sem proteção adicional. MDF com revestimento melamínico resistente a respingos é o mínimo para cozinhas com exposição à água.",
      ],
      bullets: [
        "MDF: superfície lisa, aceita bem pinturas e fórmica",
        "MDP: mais barato, superfície levemente mais grossa",
        "Ambos: sensíveis à umidade — evitar contato direto com água",
        "Prefira 18mm ou mais para peças estruturais",
      ],
    },
    sub2: {
      heading: "Madeiras macicas: quando valem o investimento",
      paragraphs: [
        "Pinus, eucalipto, freijó, jatobá, teca e cumaru são madeiras macicas usadas em móveis. Pinus e eucalipto são mais baratos e muito usados em móveis rústicos, mas exigem tratamento regular contra cupim e umidade. Madeiras de lei como jatobá, teca e cumaru são muito mais resistentes naturalmente — ideais para áreas externas e peças que precisam durar décadas.",
        "Madeira macica de qualidade custa significativamente mais que MDF/MDP, mas tem capacidade de restauração que os derivados não têm. Um móvel de madeira macica arranhado pode ser lixado e re-envernizado dezenas de vezes; MDF com a superfície danificada tem reparo limitado.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Para saber se o móvel é de MDF ou MDP, olhe a borda cortada (normalmente visível na parte de trás ou embaixo): MDF tem textura fina e homogênea; MDP tem textura mais grossa e partículas visíveis.",
    },
    sub3: {
      heading: "Qual material escolher para cada cômodo",
      paragraphs: [
        "Cozinha e banheiro: MDF com revestimento resistente a umidade. Quarto e sala: MDF ou MDP de boa qualidade. Área externa: madeira de lei tratada ou alumínio. Confira abaixo móveis com os melhores materiais para uso residencial.",
      ],
    },
    faq: [
      {
        question: "MDF é melhor que MDP para móveis?",
        answer: "Para a maioria dos usos domésticos, sim — MDF tem superfície mais lisa e suporta melhor o acabamento em pintura e laminados. Para o interior de armários (as partes que não aparecem), MDP de boa qualidade é perfeitamente adequado e mais econômico.",
      },
      {
        question: "Qual a espessura ideal de MDF para móveis?",
        answer: "15mm é o mínimo aceitável para partes secundárias (fundos, prateleiras internas). Para frentes de gaveta, portas e partes estruturais, 18mm é o padrão de qualidade. Guarda-roupas de qualidade usam 25mm nos painéis laterais.",
      },
      {
        question: "Madeira de lei é melhor para móveis internos?",
        answer: "Para móveis internos comuns, MDF de qualidade é equivalente ou superior em praticidade — aceita melhor acabamentos e não dilata tanto com variações de temperatura. Madeira de lei se justifica para peças com valor estético (design do veio natural) ou para áreas externas onde a resistência natural é necessária.",
      },
      {
        question: "O que é compensado naval e quando usar?",
        answer: "Compensado naval é feito de lâminas de madeira cruzadas, coladas com resina resistente à água. É muito mais resistente à umidade que MDF e MDP. Usado em móveis de barcos, móveis de piscina e cozinhas de alto padrão em áreas próximas a pias. Custa mais que MDF e tem aparência mais rústica na superfície.",
      },
      {
        question: "Móvel de madeira macica dura mais que MDF?",
        answer: "Em condições normais, móveis de madeira macica de boa qualidade duram mais — décadas com manutenção básica. MDF de qualidade em condições normais dura 10-20 anos facilmente, mas a madeira macica tem margem de restauração que o MDF não tem quando danificado.",
      },
    ],
  },



  "moveis-de-pallet-como-fazer": {
    keyword: "móveis de pallet como fazer",
    h1: "Móveis de Pallet: Como Fazer do Zero com Segurança e Bom Resultado",
    intro: "Móveis de pallet viraram tendência por conta do custo baixo e do visual rústico que combina com vários estilos de decoração. Mas antes de sair catando pallets na rua, tem informação importante sobre segurança que muda completamente a abordagem. Veja o que realmente funciona.",
    heroImage: IMG.externa3,
    heroAlt: "Sofá de pallet em área externa com almofadas coloridas e mesa de centro",
    cross: CROSS_SELL["area-externa"],
    ctaSlug: "conjunto-mesa-ripada-4-cadeiras-aluminio-area-externa-salinas",
    grid1Cat: "area-externa",
    bestSlugs: ["conjunto-mesa-ripada-4-cadeiras-aluminio-area-externa-salinas", "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai"],
    sub1: {
      heading: "A questão da segurança dos pallets: isso importa muito",
      paragraphs: [
        "Pallets têm código de tratamento impresso na madeira. O código mais importante: MB (Methyl Bromide) significa que o pallet foi tratado com brometo de metila, um fumigante tóxico que penetra na madeira e não sai com limpeza comum. Nunca use pallets com código MB dentro de casa.",
        "Pallets com código HT (Heat Treated — tratamento térmico) são seguros para uso doméstico. A madeira foi aquecida a alta temperatura para eliminar pragas sem produtos químicos. Procure sempre a marcação HT gravada na madeira antes de usar.",
        "Pallets sem nenhuma marcação ou com marcação ilegível devem ser evitados para uso doméstico — você não tem como saber o histórico de uso e o que foi transportado neles (agrotóxicos, produtos químicos industriais).",
      ],
      bullets: [
        "HT (Heat Treated): seguro para uso doméstico",
        "MB (Methyl Bromide): NUNCA use dentro de casa",
        "Sem marcação: evite — histórico desconhecido",
        "Prefira pallets novos de madeireiras ou pallets EPAL certificados",
      ],
    },
    sub2: {
      heading: "Como preparar e montar os móveis na prática",
      paragraphs: [
        "Depois de garantir que o pallet é seguro, lixe bem toda a superfície com lixa 80 e depois 150 para retirar farpas. Lavar com água e sabão antes de lixar remove sujeira e poeira que podem entupir a lixa. Finalize com verniz ou cera de madeira para proteção e estética.",
        "Para sofá de área externa: empilhe 2-3 pallets na horizontal para o assento e 1-2 na vertical para o encosto. Fixe com parafusos para madeira de 5x80mm. Use madeira de compensado ou MDF resistente como base das almofadas para não afundar. As almofadas precisam ser de tecido externo — neoprene, impermeável ou revestimento removível e lavável.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Madeireiras e empresas de logística vendem pallets novos (HT certificados) por R$ 20-50 cada. Vale muito mais do que pegar de graça na rua sem saber a procedência.",
    },
    sub3: {
      heading: "Quando preferir móvel pronto em vez de pallet",
      paragraphs: [
        "Pallet funciona bem para projetos com tempo, ferramentas e disposição para o processo. Para quem quer resultado rápido ou não tem habilidade com marcenaria básica, um conjunto de área externa pronto sai mais barato quando você conta o tempo e os materiais gastos. Veja as opções abaixo.",
      ],
    },
    faq: [
      {
        question: "Onde conseguir pallets de graça ou baratos?",
        answer: "Supermercados, distribuidoras e mercados atacadistas frequentemente descartam pallets danificados que não podem mais ser usados no transporte. Pergunte pessoalmente — muitos dão de graça. Mas sempre verifique o código HT antes de aceitar. Grupos de doação no Facebook da sua cidade também têm anúncios frequentes.",
      },
      {
        question: "Precisa de ferramentas especiais para fazer móvel de pallet?",
        answer: "O básico é suficiente: furadeira/parafusadeira, lixa elétrica (ou lixadeira orbital) para ganhar tempo, escova de aço para limpeza inicial e parafusos para madeira. Um pé de cabra ajuda a desmontar pallets sem quebrar as tábuas se você quiser usar as peças separadas.",
      },
      {
        question: "Móvel de pallet aguenta peso?",
        answer: "Pallets são projetados para suportar toneladas, então a estrutura aguenta bem. O problema é a qualidade das junções que você faz na montagem. Use parafusos adequados (não pregos simples) e, para estruturas mais complexas, reforce com cantoneiras de metal nas junções.",
      },
      {
        question: "Posso usar pallet para cama?",
        answer: "Sim, mas com atenção. Use pallets HT, lixe muito bem para tirar todas as farpas e vernize antes de colocar o colchão. Coloque uma manta de proteção entre o pallet e o colchão para evitar rasgos. A altura baixa é um ponto negativo para quem tem dificuldade de levantar.",
      },
      {
        question: "Qual tinta ou verniz usar em móvel de pallet externo?",
        answer: "Para área externa, verniz marítimo (poliuretano bicomponente) é o mais resistente. Para quem quer praticidade, tinta para madeira externa com proteção UV já vem com o selador incorporado. Aplique pelo menos 2 demãos e reaplique a cada 1-2 anos dependendo da exposição ao sol e chuva.",
      },
    ],
  },

  "guia-instalacao-painel-tv": {
    keyword: "como instalar painel de TV",
    h1: "Como Instalar Painel de TV: Guia Completo com Tipos de Bucha e Altura Ideal",
    intro:
      "Instalar um painel de TV na parede parece bicho de sete cabeça, mas não é. Sabendo a altura padrão de TV, escolhendo a bucha certa e com um passo a passo simples, você deixa sua sala parecendo um cinema e sem risco nenhum do seu aparelho ir para o chão. Vamos direto ao ponto!",
    heroImage: IMG.comoInstalar,
    heroAlt: "Painel de TV instalado na parede da sala com fios escondidos e organização",
    cross: CROSS_SELL["sala"],
    ctaSlug: "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off",
    grid1Cat: "paineis",
    bestSlugs: ["rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off", "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai"],
    sub1: {
      heading: "Altura padrão de TV e distância ideal por tamanho de tela",
      paragraphs: [
        "A regra de ouro de qualquer marceneiro é: o centro da tela da TV deve ficar exatamente na altura dos olhos de quem está sentado no sofá. No padrão geral, isso dá cerca de 1,20m do chão. Mas se você quer um acabamento perfeito, vale ajustar de acordo com as polegadas do seu aparelho.",
        "Medir a distância ideal garante que ninguém precise ficar esticando o pescoço para trás na hora do filme. Olha só esse guia rápido de altura para fixar o suporte:",
      ],
      bullets: [
        "TV de 43 polegadas: O centro da tela deve ficar a 1,20m do chão.",
        "TV de 50 polegadas: Fixe o centro do aparelho entre 1,20m e 1,25m de altura.",
        "TV de 55 polegadas: Ajuste para que o meio da tela fique a 1,25m da base do piso.",
        "TV de 65 polegadas: Tela maior pede o centro subindo para cerca de 1,30m.",
        "TV de 75 polegadas: O eixo central da televisão deve ficar entre 1,30m e 1,35m.",
      ],
    },
    sub2: {
      heading: "Guia de ferramentas e qual bucha usar para cada parede",
      paragraphs: [
        "Amigo, escuta aqui: usar a bucha errada é o motivo número um de painel caindo e estragando a parede. Não economize nisso. Se a sua parede for de tijolo baiano (aquele tijolo oco cheio de furos), esqueça a bucha comum! Você precisa usar a bucha fissurada (bucha MU), que faz um nó travando o parafuso por dentro do bloco.",
        "Se for parede de gesso acartonado, use apenas bucha para drywall, como a tipo toggle (borboleta) ou de expansão, fixando direto nos montantes de aço se o painel for muito pesado. Para paredes de concreto maciço, a bucha S resolve. Separe também: furadeira com impacto, brocas de vídea do tamanho certo, chave de fenda (ou parafusadeira) e um martelo.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de ouro do Marceneiro",
      text: "Nunca confie no 'olhômetro'. Use um nível de bolha ou nível laser para riscar a parede antes de fazer o primeiro furo e use o prumo nas laterais. Painel torto acaba com a estética da sua sala e todo mundo repara de longe.",
    },
    sub3: {
      heading: "Estilos de painel de TV: Ripado, Suspenso ou com Nicho?",
      paragraphs: [
        "A escolha do modelo muda totalmente o visual e a facilidade do passo a passo para instalar painel. O painel ripado em MDF está super em alta, trazendo elegância e modernidade. Já o painel suspenso é o salvador de salas pequenas, porque deixa o chão livre e facilita a limpeza.",
        "Se você tem muitos aparelhos (videogame, receptor de TV, decodificador), escolha um modelo com nicho ou rack embutido para organizar tudo. Quanto ao material, painéis em MDF aceitam melhor furos e acabamentos premium, enquanto os de MDP são excelentes opções de ótimo custo-benefício para designs retos.",
      ],
    },
    faq: [
      {
        question: "Qual a altura padrão de TV para fixar na parede?",
        answer: "A altura padrão recomendada é de 1,20 metros do chão até o centro da tela da TV. Essa medida garante que a tela fique na linha dos olhos de quem está sentado confortavelmente no sofá.",
      },
      {
        question: "Como instalar painel de TV em parede de drywall com segurança?",
        answer: "Para instalar em drywall, use buchas específicas para gesso (como a bucha toggle). Para painéis pesados, o segredo é parafusar o suporte diretamente nos perfis de aço (montantes) que ficam escondidos atrás das placas.",
      },
      {
        question: "Qual é a melhor bucha para parede de tijolo baiano?",
        answer: "A melhor escolha é a bucha fissurada ou bucha inteligente (MU). Diferente da bucha comum, ela se deforma e cria um nó resistente dentro da parte oca do tijolo baiano, impedindo que o painel solte.",
      },
      {
        question: "Como esconder os fios e cabos atrás do painel?",
        answer: "Painéis de qualidade são fixados deixando um recuo de 2 a 5 cm em relação à parede. Você deve passar os cabos por trás do móvel usando as aberturas (passa-fios) até chegarem às tomadas embaixo.",
      },
      {
        question: "Painel de TV de MDF ou MDP: qual é o melhor?",
        answer: "Os dois são ótimos. O MDP é muito firme, aguenta bastante peso e é perfeito para painéis com linhas retas e bom preço. O MDF é indicado para painéis com acabamentos diferenciados, como os modelos ripados.",
      },
    ],
  },

  "sofa-retratil-vale-a-pena": {
    extra: [
      {
        heading: "Retrátil, reclinável ou de canto: qual formato serve para a sua sala",
        paragraphs: [
          "Retrátil e reclinável resolvem problemas diferentes. O assento retrátil desliza para a frente e vira quase uma cama; o encosto reclinável muda o ângulo das costas sem ocupar mais chão. Quem quer deitar para ver filme ganha mais com o retrátil; quem sente dor nas costas sentado costuma preferir o reclinável. Muitos modelos juntam os dois, mas cada mecanismo a mais é um ponto de folga e manutenção.",
          "O sofá de canto (com chaise) entrega lugar para esticar as pernas sem mecanismo nenhum, o que o torna mais simples e durável. O preço é fixar o layout da sala: a chaise ocupa sempre o mesmo lado, então confira se o lado da chaise combina com a posição da TV e da porta antes de comprar.",
        ],
        bullets: [
          "Meça a sala com o assento aberto: retrátil fechado cabe, aberto pode travar a passagem.",
          "Teste a folga do mecanismo nas avaliações: trilho que range e assento que desce sozinho são queixas comuns.",
          "Confira a densidade da espuma e se o assento tem molas: é o que separa conforto de afundamento em poucos meses.",
          "Custo-benefício real é preço dividido por anos de uso: estrutura de madeira maciça e tecido resistente pesam mais que um desconto pontual.",
        ],
      },
      {
        heading: "Checklist rápido antes de clicar em comprar",
        paragraphs: [
          "Antes de fechar, passe o anúncio por esta lista. Se algum item não estiver na descrição, pergunte ao vendedor — sofá é peça grande para descobrir o problema na entrega.",
        ],
        bullets: [
          "Medidas fechado e aberto, e a menor medida para passar na porta e no corredor.",
          "Densidade da espuma do assento e presença de molas, não só o tecido da foto.",
          "Tecido adequado à sua rotina: casa com criança e pet pede trama resistente e fácil de limpar.",
          "Avaliações recentes citando mecanismo, costura e prazo real de entrega.",
          "Custo total: sofá + frete + eventual impermeabilização e montagem dos pés/módulos.",
        ],
      },
    ],
    keyword: "sofá retrátil vale a pena",
    h1: "Sofá Retrátil Vale a Pena? Veja Prós e Contras Antes de Comprar",
    intro: "O sofá retrátil é uma das opções mais procuradas por quem quer conforto e funcionalidade. Mas será que compensa o investimento? Antes de comprar, entenda os prós e contras reais – sem exageros – para decidir se esse modelo é o ideal para sua sala.",
    heroImage: IMG.sofaretratil,
    heroAlt: "Sofá retrátil moderno em sala de estar com pessoas relaxando",
    cross: CROSS_SELL["sala"],
    ctaSlug: "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
    grid1Cat: "sofas",
    bestSlugs: [
      "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
      "sofa-modular-evo-270m-chaise-direita-creme-cama-inbox",
    ],
    sub1: {
      heading: "Vantagens do sofá retrátil: conforto e versatilidade",
      paragraphs: [
        "A principal vantagem do sofá retrátil é a possibilidade de ajustar o encosto e o apoio para as pernas, transformando a sala em um espaço de descanso completo. Modelos com mecanismo de acionamento suave (como os com sistema relax) permitem que você encontre a posição ideal para ler, assistir TV ou até mesmo tirar uma soneca.",
        "Além do conforto, muitos sofás retráteis vêm com funções extras como porta-copos embutidos, apoios de braço acolchoados e até carregadores USB. São detalhes que fazem diferença no dia a dia, principalmente para quem passa muitas horas na sala de estar.",
        "Outro ponto positivo: a versatilidade. Sofás retráteis estão disponíveis em diversos tamanhos (de 2 a 4 lugares) e revestimentos (tecido, couro, suede), permitindo que você escolha o modelo que melhor se adapta à decoração e ao espaço disponível.",
      ],
      bullets: [
        "Ajuste de encosto e apoio para pernas",
        "Acionamento suave e silencioso (sistema relax)",
        "Versatilidade de tamanhos e revestimentos",
        "Recursos extras: porta-copos, USB, etc.",
      ],
    },
    sub2: {
      heading: "Desvantagens que você precisa conhecer",
      paragraphs: [
        "Nem tudo são flores. Sofás retráteis costumam ser mais pesados que os modelos fixos, o que dificulta a movimentação e a limpeza embaixo deles. Além disso, o mecanismo de abertura pode exigir manutenção periódica – lubrificação e ajustes – para evitar rangidos ou travamentos.",
        "Outro ponto: o espaço necessário. Um sofá retrátil precisa de uma distância mínima da parede para que o encosto possa reclinar completamente. Em salas muito pequenas, isso pode ser um limitador. Vale medir o ambiente antes de comprar para garantir que o sofá caiba e funcione bem.",
        "Por fim, o preço. Sofás retráteis de boa qualidade (com estrutura em madeira de lei, molas ensacadas e espuma de alta densidade) tendem a ser mais caros que os modelos fixos. Mas o investimento se paga em conforto e durabilidade a longo prazo.",
      ],
    },
    callout: {
      variant: "alerta",
      title: "⚠️ Atenção ao espaço",
      text: "Meça a distância entre o sofá e a parede oposta. A maioria dos modelos precisa de pelo menos 30 cm de folga para reclinar totalmente. Em salas muito pequenas, prefira sofás retráteis com mecanismo de acionamento manual (que exige menos espaço) ou modelos compactos.",
    },
    sub3: {
      heading: "Sofá retrátil vs. Sofá fixo: qual escolher?",
      paragraphs: [
        "Se o seu objetivo é ter um móvel versátil para relaxar, o retrátil é a escolha certa. Se você tem pouco espaço ou prefere um visual mais clean, o sofá fixo pode ser mais adequado. A tabela abaixo resume as principais diferenças para ajudar na decisão.",
      ],
    },
    faq: [
      {
        question: "O sofá retrátil é confortável para dormir?",
        answer: "Depende do modelo. Sofás retráteis com assento e encosto estofados com espuma de alta densidade (D28 ou superior) oferecem bom suporte para dormir ocasionalmente. Para uso frequente como cama, prefira modelos com colchão incorporado ou com sistema de abertura que deixe a superfície completamente plana.",
      },
      {
        question: "Qual a durabilidade do mecanismo retrátil?",
        answer: "Em sofás de boa qualidade (marcas como Yescasa, Celflex, Cama inBox), o mecanismo é projetado para durar anos com uso diário. A lubrificação anual com óleo de silicone e o ajuste de parafusos a cada 6 meses prolongam a vida útil.",
      },
      {
        question: "Posso colocar um sofá retrátil em apartamento pequeno?",
        answer: "Sim, mas preste atenção nas medidas e na distância de recuo. Modelos com acionamento manual (em vez de elétrico) são mais compactos e indicados para espaços reduzidos. Consulte sempre a ficha técnica do fabricante para saber a distância mínima necessária.",
      },
      {
        question: "Qual revestimento é melhor para sofá retrátil?",
        answer: "Tecido bouclé e linho são macios e aconchegantes, mas exigem mais cuidados. Suede e couro sintético são mais resistentes a manchas e fáceis de limpar – ideais para famílias com crianças e pets. Escolha de acordo com seu estilo de vida.",
      },
      {
        question: "Vale a pena investir em sofá retrátil com molas ensacadas?",
        answer: "Sim. Molas ensacadas oferecem suporte individualizado, adaptam-se melhor ao corpo e evitam o afundamento com o tempo. Sofás com esse sistema são mais duráveis e confortáveis que os de espuma macica ou molas Bonnel.",
      },
    ],
  },







  "guarda-roupa-casal-mdf-ou-mdp": {
    extra: [
      {
        heading: "Checklist de compra: o que conferir no anúncio antes de fechar",
        paragraphs: [
          "Material é só metade da decisão. Na prática, guarda-roupa que dá problema é o que foi comprado sem conferir profundidade, ferragem e caminho de entrega. Use a lista abaixo em qualquer anúncio, seja MDF ou MDP, e compare os modelos da curadoria com os mesmos critérios.",
        ],
        bullets: [
          "Profundidade útil interna: cabide de roupa adulta pede espaço para a peça não ficar prensada na porta.",
          "Corrediça das gavetas: telescópica abre por inteiro e aguenta mais peso que a comum de roldana.",
          "Dobradiças com amortecimento e regulagem: porta desalinhada se corrige no parafuso, não na força.",
          "Espessura das chapas declarada e bordas vedadas, principalmente nas peças baixas, perto do piso.",
          "Medida da maior caixa versus porta, corredor, escada e elevador: é o erro mais caro de corrigir depois.",
          "Fixação na parede prevista no manual: guarda-roupa alto e raso tomba se a gaveta pesada abrir de uma vez.",
        ],
      },
      {
        heading: "Para quem cada material faz sentido",
        paragraphs: [
          "MDP bem especificado faz sentido para quem quer o maior guarda-roupa possível pelo orçamento, com linhas retas e uso normal de casal. MDF faz sentido para quem valoriza acabamento e detalhes nas portas — ripado, friso, espelho com moldura — e pretende ficar muitos anos com o mesmo móvel. Nos dois casos, some frete e montagem ao preço antes de comparar: é o custo total que decide, não o valor da etiqueta.",
        ],
      },
    ],
    keyword: "guarda-roupa casal MDF ou MDP",
    h1: "Guarda-Roupa Casal MDF ou MDP: Qual é Melhor e Mais Resistente?",
    intro: "MDF e MDP são os materiais mais usados em guarda-roupas, mas a diferença entre eles vai muito além do preço. Enquanto o MDP é o campeão de custo-benefício, o MDF se destaca pelo acabamento e durabilidade. Neste guia, você descobre qual escolher para o quarto de casal sem arrependimento.",
    heroImage: IMG.mdfCasal,
    heroAlt: "Guarda-roupa casal moderno em MDF com portas de correr e espelho",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "guarda-roupa-casal-easy-slim-8-portas-com-espelho-amendoa-clean-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: [
      "guarda-roupa-casal-easy-slim-8-portas-com-espelho-amendoa-clean-off-white",
      "guarda-roupa-casal-classic-6-portas-6-gavetas-100-mdf",
      "guarda-roupa-casal-ripado-com-espelhos-2-portas-e-4-gavetas-suburban-gold-espresso-moveis",
    ],
    sub1: {
      heading: "O que diferencia MDF e MDP na prática",
      paragraphs: [
        "O MDF (Medium Density Fiberboard) é feito de fibras de madeira finas prensadas com resina, resultando em uma superfície homogênea, lisa e densa. Ele aceita pintura, usinagem (fresas, detalhes) e revestimentos de alta qualidade. É o material preferido para portas de guarda-roupa com design diferenciado, como ripados e frisos.",
        "O MDP (Medium Density Particleboard) é composto por partículas maiores de madeira, também prensadas com resina. É mais barato e um pouco menos denso, com superfície mais áspera. É ideal para partes internas (laterais, prateleiras) e para guarda-roupas de linhas retas, onde o acabamento não exige tantos detalhes.",
        "Na resistência, o MDF tem ligeira vantagem por ser mais denso, mas ambos são duráveis quando bem montados e mantidos longe da umidade. A diferença prática está no acabamento e na personalização.",
      ],
      bullets: [
        "MDF: superfície lisa, aceita pintura e usinagem – ideal para portas com detalhes.",
        "MDP: mais barato, superfície mais grossa – ótimo para estruturas internas e retas.",
        "Ambos: resistentes, mas sensíveis à umidade – exijam bordas bem vedadas.",
        "Espessura: 15mm é o mínimo, 18mm é o padrão de qualidade.",
      ],
    },
    sub2: {
      heading: "Qual escolher para o quarto de casal",
      paragraphs: [
        "Se o seu orçamento é mais apertado e você quer um guarda-roupa funcional e bonito, o MDP de 18mm com revestimento BP (baixa pressão) é uma excelente escolha. Modelos como o Severo e o Harvard da Panorama Móveis (em MDP) têm ótima avaliação e custo abaixo de R$ 800.",
        "Se você valoriza acabamento premium, portas com detalhes (ripados, espelhos com moldura) e quer um móvel que dure décadas, invista em MDF. Guarda-roupas como o Easy Slim e o Classic (100% MDF) têm avaliações superiores a 4,8 estrelas e preço um pouco mais alto, mas compensam pela durabilidade e estética.",
        "Em ambos os casos, verifique se as bordas são bem vedadas (fita de borda ou pintura) e se as ferragens (dobradiças, corrediças) são metálicas. Uma boa montagem é tão importante quanto o material.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de ouro",
      text: "Independentemente do material, prefira guarda-roupas com pés reguláveis e afaste o móvel do chão em pelo menos 5 cm. Isso evita que a umidade do piso danifique as bordas inferiores, que são as mais vulneráveis.",
    },
    sub3: {
      heading: "Comparativo MDF x MDP para guarda-roupa",
      paragraphs: [
        "Resumo prático para decidir em segundos qual material faz sentido para você:",
      ],
    },
    faq: [
      {
        question: "Qual material é mais resistente: MDF ou MDP?",
        answer: "O MDF é ligeiramente mais denso e, portanto, mais resistente a impactos e deformações. Porém, com a mesma espessura (18mm), a diferença prática é pequena para uso residencial. O que mais influencia a durabilidade são as ferragens e a qualidade da montagem.",
      },
      {
        question: "Qual é mais resistente à umidade?",
        answer: "Nenhum dos dois é naturalmente resistente à água. MDF e MDP incham se molhados. A diferença está no revestimento: MDF com pintura ou laminado bem vedado nas bordas tem melhor desempenho em ambientes úmidos. Em áreas como lavanderias, prefira MDF com revestimento melamínico de alta pressão.",
      },
      {
        question: "Qual material permite mais personalização?",
        answer: "O MDF, por ser mais homogêneo, aceita fresas, curvas e detalhes que o MDP não suporta. Se você quer um guarda-roupa com portas ripadas, frisos ou vidro embutido, o MDF é a escolha certa.",
      },
      {
        question: "Qual custa mais barato?",
        answer: "O MDP é, em média, 20-30% mais barato que o MDF de mesma qualidade e espessura. Um guarda-roupa de 6 portas em MDP custa de R$ 500 a R$ 900, enquanto o equivalente em MDF fica entre R$ 700 e R$ 1.300.",
      },
      {
        question: "Qual material é mais sustentável?",
        answer: "Ambos são feitos de resíduos de madeira reflorestada. O MDP utiliza partículas maiores e consome um pouco menos de resina, sendo considerado um pouco mais ecológico. Mas a diferença é pequena – o importante é escolher marcas com certificação FSC ou de manejo florestal sustentável.",
      },
    ],
  },

  "melhores-guarda-roupas-casal-baratos": {
    keyword: "melhores guarda-roupas casal baratos",
    h1: "Melhores Guarda-Roupas Casal Baratos e Espaçosos em 2026",
    intro: "Guarda-roupa de casal barato de verdade é o que cabe no quarto, guarda a roupa sem amassar e fecha a conta com frete e montagem. Aqui está o critério para comparar modelos econômicos sem confiar em preço antigo.",
    heroImage: IMG.melhoresGR,
    heroAlt: "Quarto de casal com guarda-roupa barato e espaçoso em MDP",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "guarda-roupa-casal-easy-slim-8-portas-com-espelho-amendoa-clean-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: [
      "guarda-roupa-casal-easy-slim-8-portas-com-espelho-amendoa-clean-off-white",
      "guarda-roupa-casal-classic-6-portas-6-gavetas-100-mdf",
      "guarda-roupa-casal-ripado-com-espelhos-2-portas-e-4-gavetas-suburban-gold-espresso-moveis",
    ],
    sub1: {
      heading: "O que faz um guarda-roupa ser barato mas espaçoso",
      paragraphs: [
        "Um guarda-roupa barato não significa baixa qualidade. Os melhores modelos econômicos usam MDP de 15mm a 18mm, com revestimento BP (baixa pressão) em cores neutras (branco, off-white, amendoim). Eles têm portas de correr para economizar espaço e, geralmente, incluem um espelho central e divisões internas simples: cabideiro, 2-3 prateleiras e gavetas.",
        "O truque para economizar sem perder espaço: opte por modelos com 6 a 8 portas, que oferecem boa capacidade sem ocupar a parede toda. Guarda-roupas com espelho embutido também são uma mão na roda, pois você não precisa comprar um espelho separado.",
        "Compare o custo total com frete e montagem e confira preço e condições no anúncio atual: campanha muda e valor antigo não garante o valor de hoje.",
      ],
      bullets: [
        "MDP 15-18mm com revestimento BP – custo-benefício.",
        "Portas de correr – economizam espaço.",
        "Espelho central incluso – não precisa comprar separado.",
        "Divisões internas essenciais: cabideiro, prateleiras, gavetas.",
      ],
    },
    sub2: {
      heading: "Modelos mais vendidos com bom custo-benefício",
      paragraphs: [
        "Nos modelos abaixo, compare largura, profundidade útil, divisão interna e ferragens declaradas. Preço, frete e prazo mudam por campanha e CEP: confira no anúncio atual antes de decidir.",
        "Para quarto menor, priorize profundidade útil que não amasse o cabide e porta que não trave a circulação, mesmo que isso signifique menos portas.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de economia",
      text: "Some frete e montagem ao preço do guarda-roupa antes de comparar. O modelo mais barato na foto pode deixar de ser o mais barato no custo total.",
    },
    sub3: {
      heading: "Comparativo dos melhores modelos econômicos",
      paragraphs: [
        "Compare os modelos pelo critério de medida, material e ferragem. Preços e condições variam conforme promoção e região: confira no anúncio atual.",
      ],
    },
    faq: [
      {
        question: "Qual o guarda-roupa casal mais barato e espaçoso?",
        answer: "O que fecha com a sua parede, com profundidade útil para cabides e com o custo total somando frete e montagem. Compare os modelos do catálogo e confira preço e condições no anúncio atual.",
      },
      {
        question: "Vale a pena comprar guarda-roupa com espelho?",
        answer: "Vale quando falta parede livre para espelho separado. Confira peso, fixação e cuidado na entrega, e compare o custo total com o modelo sem espelho no anúncio atual.",
      },
      {
        question: "Quantas portas são ideais para um casal?",
        answer: "6 a 8 portas. 6 portas atendem a maioria dos casais com espaço moderado; 8 portas são recomendadas para quem tem muitas roupas ou quer divisão de seções (ele/ela).",
      },
      {
        question: "Guarda-roupa de MDP barato é durável?",
        answer: "Pode durar bem se chapa, bordas, ferragens e montagem forem adequadas e o móvel ficar longe de umidade. Confira espessura e material declarados na ficha, sem confiar em promessa de anos de uso.",
      },
      {
        question: "Onde encontrar as melhores promoções de guarda-roupa?",
        answer: "Shopee e Mercado Livre têm as melhores ofertas, especialmente durante a Black Friday e as liquidações de janeiro. Ative alertas de preço no site da loja e fique de olho em cupons de desconto adicionais.",
      },
    ],
  },

  "como-escolher-guarda-roupa-ideal": {
    keyword: "como escolher guarda-roupa ideal",
    h1: "Como Escolher Guarda-Roupa Ideal para Quarto Pequeno",
    intro: "Escolher um guarda-roupa para quarto pequeno é um dos maiores desafios da decoração. O móvel precisa caber, ter boa capacidade e não deixar o ambiente claustrofóbico. A resposta está nas medidas certas, no tipo de porta e na organização interna. Aqui está o passo a passo para acertar.",
    heroImage: IMG.quartoPequeno,
    heroAlt: "Quarto pequeno com guarda-roupa planejado e otimizado",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "guarda-roupa-casal-easy-slim-8-portas-com-espelho-amendoa-clean-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: [
      "guarda-roupa-casal-easy-slim-8-portas-com-espelho-amendoa-clean-off-white",
      "guarda-roupa-casal-classic-6-portas-6-gavetas-100-mdf",
      "guarda-roupa-solteiro-roma-2-portas-correr-2-gavetas-espelho",
    ],
    sub1: {
      heading: "Medidas: o primeiro e mais importante passo",
      paragraphs: [
        "Pegue a trena e meça a largura, altura e profundidade da parede onde o guarda-roupa vai ficar. Deixe pelo menos 10 cm de folga de cada lado para circulação e montagem. A altura padrão dos modelos é 200-210 cm – verifique se seu pé-direito comporta.",
        "A profundidade é o ponto que mais aperta no uso: cabide de adulto precisa de folga para a roupa não amassar contra a porta, então confira a profundidade útil declarada na ficha, e não só a medida externa. Modelo slim economiza quarto, mas pode apertar casaco e vestido. Se o espaço na frente for curto, portas de correr evitam a área de abertura; em quarto estreito, um modelo mais largo com correr pode caber melhor que um de abrir mais estreito.",
      ],
      bullets: [
        "Largura: deixe 10 cm de folga de cada lado.",
        "Altura: padrão 200-210 cm – confira o pé-direito.",
        "Profundidade: confira a medida útil interna para cabides na ficha.",
        "Portas de correr: indispensáveis em quartos pequenos.",
      ],
    },
    sub2: {
      heading: "Organização interna: o que priorizar",
      paragraphs: [
        "Em quartos pequenos, o interior do guarda-roupa precisa ser inteligente. Priorize cabideiros para roupas que você usa com frequência (acamado, calças) e prateleiras para itens dobrados. Gavetas são ótimas para acessórios e roupas íntimas, mas ocupam espaço – se o orçamento for curto, use cestos organizadores.",
        "Se você divide o guarda-roupa com o parceiro, opte por modelos com divisões internas (uma seção para cada um). Muitos modelos vêm com divisórias ajustáveis, permitindo que você personalize o espaço conforme a necessidade.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de organização",
      text: "Use a técnica de 'verticalização': pendure roupas em cabideiros de vários níveis (um para camisas, um para calças, um para casacos). Prateleiras com divisórias organizam roupas dobradas e evitam bagunça.",
    },
    sub3: {
      heading: "Escolha entre portas de correr, abrir ou ripadas",
      paragraphs: [
        "Portas de correr economizam a área de abertura, mas você acessa um lado de cada vez e o trilho precisa de alinhamento e manutenção. Portas de abrir mostram o interior inteiro e pedem espaço livre na frente do móvel. Porta com detalhe, como ripado, depende da chapa e do acabamento declarados no anúncio. A tabela resume a troca para você decidir pelo seu quarto, não pela foto.",
      ],
    },
    table: {
      headers: ["Tipo de porta", "Ponto forte", "Ponto de atenção", "Serve para você se"],
      rows: [
        ["Correr", "Não pede área de abertura", "Acesso a um lado por vez; trilho pede alinhamento", "A cama fica perto do guarda-roupa"],
        ["Abrir", "Mostra o interior inteiro", "Precisa de espaço livre na frente", "Há circulação folgada no quarto"],
        ["Com espelho", "Dispensa espelho separado", "Peso e cuidado na entrega e na limpeza", "Falta parede livre para espelho"],
        ["Slim", "Ocupa menos profundidade", "Pode apertar cabide e casaco", "A profundidade útil declarada atende sua roupa"],
      ],
    },
    faq: [
      {
        question: "Qual o tamanho ideal de guarda-roupa para quarto pequeno?",
        answer: "Depende da parede livre e da circulação, não só do número de portas. Meça largura, altura e profundidade útil para cabides, marque a área no chão e teste a abertura das portas com a cama no lugar antes de decidir o tamanho.",
      },
      {
        question: "Porta de correr ou de abrir: qual ocupa menos espaço?",
        answer: "Porta de correr ocupa menos espaço, pois não precisa de área para abertura. Em quartos pequenos, é quase obrigatória. Portas de abrir (dobradiças) exigem pelo menos 60 cm de espaço livre na frente do móvel.",
      },
      {
        question: "Posso colocar um guarda-roupa de 6 portas em um quarto pequeno?",
        answer: "Depende da largura declarada do modelo e do espaço que sobra para circular e abrir as portas. Meça a parede, marque a área com fita no chão e confira o caminho de entrega: caixa maior que a porta ou o elevador inviabiliza a compra.",
      },
      {
        question: "Qual material é melhor para quarto pequeno?",
        answer: "O material certo depende da peça e do acabamento: MDP bem especificado funciona em peça reta; MDF leva vantagem em porta com detalhe e pintura. Confira material por parte do móvel, espessura das chapas e ferragens na ficha do anúncio.",
      },
      {
        question: "Como otimizar o espaço interno do guarda-roupa?",
        answer: "Use cabideiros em dois níveis, prateleiras ajustáveis, gavetas ou cestos para acessórios. Caixas organizadoras empilháveis aproveitam o espaço vertical. Mantenha o que usa com mais frequência na altura dos olhos.",
      },
    ],
  },



  "melhores-cozinhas-moduladas-baratas": {
    keyword: "melhores cozinhas moduladas baratas",
    h1: "Melhores Cozinhas Moduladas Baratas para Apartamento",
    intro: "Cozinha modulada barata de verdade é a que fecha com a sua parede, com o ponto de água e com o custo total: módulos, tampo, cuba, frete e montagem. Aqui está o critério para comparar modelos econômicos sem pagar por peça que falta.",
    heroImage: IMG.cozinha,
    heroAlt: "Cozinha modulada barata e moderna com armários em MDP",
    cross: CROSS_SELL["cozinha"],
    ctaSlug: "cozinha-compacta-pop-com-armario-balcao-e-tampo-branco-madesa",
    grid1Cat: "cozinhas",
    bestSlugs: [
      "cozinha-compacta-pop-com-armario-balcao-e-tampo-branco-madesa",
      "cozinha-completa-madesa-reims-310001-com-armario-e-balcao-preto",
      "armario-de-cozinha-compacta-229cm-rustic-emilly-pop-madesa",
    ],
    sub1: {
      heading: "O que torna uma cozinha modulada barata e de qualidade",
      paragraphs: [
        "Uma cozinha modulada barata não significa baixa qualidade, mas exige leitura da ficha: material e espessura das chapas, revestimento, ferragens e lista de módulos inclusos variam muito entre anúncios parecidos na foto. Confira cada item declarado antes de comparar preço.",
        "Para economizar sem perder função, compare conjuntos com o mesmo pacote: número de módulos, tampo e cuba inclusos ou à parte, e ferragens declaradas. Acabamento com detalhe costuma custar mais; se o orçamento é curto, priorize medida certa, borda vedada e gaveta que aguenta o uso diário.",
        "Fique atento também ao número de módulos e à possibilidade de expandir depois com aéreo ou balcão extra da mesma linha, se o fabricante oferecer. Começar pelo conjunto que fecha a parede e crescer por etapas evita trocar a cozinha inteira.",
      ],
      bullets: [
        "Material, espessura e revestimento declarados na ficha.",
        "Tampo, cuba e ferragens: inclusos ou à parte, por escrito.",
        "Medidas dos módulos fechando com a parede e os pontos da cozinha.",
        "Possibilidade de expansão com módulos extras da mesma linha.",
      ],
    },
    sub2: {
      heading: "Como comparar os modelos econômicos do catálogo",
      paragraphs: [
        "Nos modelos abaixo, compare o pacote completo de cada anúncio: módulos, tampo, cuba, ferragens, frete e montagem. Preço e condições mudam com campanha e CEP, então o valor que vale é o do anúncio atual, conferido antes de fechar.",
        "Se a parede é curta, um conjunto compacto com aéreo resolve com menos peças. Se você precisa de mais armazenamento, a modulada permite crescer por etapas, desde que as medidas fechem com folga para abrir portas e gavetas sem bater em geladeira, fogão ou parede lateral.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica para economizar ainda mais",
      text: "Antes de fechar, confira se tampo e cuba estão inclusos. Se forem à parte, some esse custo ao conjunto e compare o total com os modelos completos: é assim que a cozinha barata continua barata no fim.",
    },
    sub3: {
      heading: "Comparativo: compacta, modulada ou planejada",
      paragraphs: [
        "A tabela compara o formato, não um preço fechado: valores, frete e itens inclusos mudam por anúncio e por CEP. Use o critério para escolher o formato e confira as condições atuais de cada modelo.",
      ],
    },
    table: {
      headers: ["Formato", "Ponto forte", "Ponto de atenção", "Serve para você se"],
      rows: [
        ["Compacta", "Menos peças para parede curta", "Confira tampo e cuba inclusos", "A cozinha é pequena e a parede é reta"],
        ["Modulada", "Monta por etapas e troca um módulo depois", "Medidas precisam fechar com a parede e os pontos", "Você quer crescer o conjunto aos poucos"],
        ["Planejada", "Aproveita medida irregular", "Custo e prazo dependem de orçamento próprio", "A planta tem nicho, pilar ou medida fora do padrão"],
      ],
    },
    faq: [
      {
        question: "Qual a cozinha modulada barata que vale a pena?",
        answer: "A que fecha com a sua parede e com o custo total: módulos, tampo, cuba, frete e montagem somados. Compare modelos com o mesmo pacote de itens inclusos e confira preço e condições no anúncio atual.",
      },
      {
        question: "Quantos módulos preciso para uma cozinha de apartamento?",
        answer: "Depende da parede livre, dos pontos de água e tomada e do que você guarda. Meça a parede, marque geladeira e fogão no desenho e só depois conte módulos: conjunto que não fecha a medida sai caro em adaptação.",
      },
      {
        question: "Vale a pena comprar cozinha modulada usada?",
        answer: "Pode valer se bordas não estiverem inchadas, ferragens abrirem sem travar e as medidas fecharem com a sua parede. Some transporte e remontagem ao preço antes de comparar com um conjunto novo.",
      },
      {
        question: "Qual material é melhor para cozinha modulada barata?",
        answer: "Confira material e espessura declarados por parte do móvel e, principalmente, a vedação das bordas perto da pia. Em cozinha, umidade na borda encurta a vida de qualquer chapa mal vedada.",
      },
      {
        question: "Posso montar a cozinha modulada sozinho?",
        answer: "Depende do conjunto, do manual e da sua experiência com nível, furadeira e fixação de aéreo em parede. Aéreo mal fixado é risco: se não tiver segurança, contrate um montador e some esse custo à comparação.",
      },
    ],
  },

  "como-escolher-moveis-apartamento-pequeno": {
    keyword: "como escolher móveis para apartamento pequeno",
    h1: "Como Escolher Móveis para Apartamento Pequeno sem Errar",
    intro: "Mobiliar um apartamento pequeno é um jogo de xadrez: cada peça precisa se encaixar perfeitamente. O segredo não é comprar móveis menores, mas escolher móveis que façam mais com menos espaço. Aqui está o guia definitivo para não errar na escolha – com dicas práticas que vão do sofá ao guarda-roupa.",
    heroImage: IMG.apartamentopequeno,
    heroAlt: "Apartamento pequeno decorado com móveis funcionais e otimizados",
    cross: CROSS_SELL["sala"],
    ctaSlug: "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
    grid1Cat: "sofas",
    bestSlugs: [
      "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai",
      "escrivaninha-mesa-giratoria-3-gavetas-home-office-branco",
      "guarda-roupa-solteiro-madesa-denver-2-portas-de-correr-preto",
    ],
    sub1: {
      heading: "Os três pilares: medida, função e estilo",
      paragraphs: [
        "Antes de comprar qualquer móvel, meça o ambiente e anote as dimensões com precisão. Não confie no 'cabe ou não cabe' – use fita métrica e desenhe a planta. Com as medidas em mãos, defina a função de cada móvel: ele precisa acomodar pessoas, guardar objetos ou servir de apoio?",
        "Depois, venha o estilo. Móveis com pés finos (tipo pernas de palito) e cores claras criam sensação de amplitude. Móveis escuros e encorpados 'pesam' o ambiente visualmente, reduzindo a percepção de espaço. Prefira tons neutros (branco, cinza claro, bege) para as peças principais.",
        "Por fim, pense na modularidade: móveis que podem ser rearranjados ou expandidos conforme a necessidade são os melhores para apartamentos pequenos. Sofás modulares, estantes com prateleiras ajustáveis e mesas extensíveis são exemplos.",
      ],
      bullets: [
        "Meça tudo antes de comprar – desenhe a planta.",
        "Defina a função de cada móvel – evite peças desnecessárias.",
        "Cores claras e pés finos ampliam visualmente.",
        "Prefira móveis modulares e versáteis.",
      ],
    },
    sub2: {
      heading: "Móveis que fazem a diferença em apartamentos pequenos",
      paragraphs: [
        "O sofá de canto com chaise é um curinga: acomoda mais pessoas no mesmo espaço que um sofá reto. A cama box com baú oferece armazenamento extra sem ocupar área adicional. A escrivaninha com prateleiras integradas substitui uma mesa e uma estante, economizando espaço.",
        "Nas cozinhas, os armários até o teto aproveitam a altura e liberam a bancada. Nas salas, painéis de TV com nichos e prateleiras organizam objetos decorativos e eletrônicos sem precisar de um rack separado.",
        "Não se esqueça dos espelhos: um grande espelho na parede oposta à janela dobra a sensação de amplitude. É o truque mais barato e eficaz para apartamentos pequenos.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de ouro",
      text: "Compre móveis com pés (elevados) em vez de peças que tocam o chão. O espaço vazio abaixo do móvel dá continuidade visual ao piso, fazendo o ambiente parecer maior. Além disso, facilita a limpeza.",
    },
    sub3: {
      heading: "Itens essenciais para cada cômodo",
      paragraphs: [
        "Quarto: guarda-roupa com portas de correr + cama com baú + espelho. Sala: sofá modular com chaise + painel de TV com nichos + mesa de centro compacta. Cozinha: armários até o teto + balcão com nicho para micro-ondas. Escritório: escrivaninha compacta + prateleiras de parede.",
      ],
    },
    faq: [
      {
        question: "Qual o melhor móvel para apartamento pequeno?",
        answer: "Não existe um melhor, mas os mais versáteis são: sofá de canto com chaise, cama box com baú, guarda-roupa com portas de correr e escrivaninha com prateleiras integradas. Esses móveis ocupam menos espaço e oferecem mais funcionalidade.",
      },
      {
        question: "Como fazer um apartamento pequeno parecer maior?",
        answer: "Use cores claras nas paredes e móveis, espelhos em paredes estratégicas, móveis com pés finos (elevados) e mantenha o chão livre de objetos. Iluminação indireta (spots, fitas de LED) também amplia a sensação de espaço.",
      },
      {
        question: "Vale a pena comprar móveis planejados para apartamento pequeno?",
        answer: "Sim, se você tem um orçamento maior e quer aproveitar cada centímetro. Planejados são ideais para cozinhas com medidas irregulares e quartos com nichos ou pilares. Mas modulados de boa qualidade também atendem bem a maioria dos apartamentos.",
      },
      {
        question: "Qual a ordem de compra dos móveis em um apartamento pequeno?",
        answer: "Primeiro, os móveis essenciais: cama, sofá, guarda-roupa e mesa de refeições. Depois, os complementares: estantes, painéis de TV, escrivaninha. Por último, itens decorativos e acessórios. Priorize o que você usa todo dia.",
      },
      {
        question: "Como otimizar o espaço na sala de estar de um apartamento pequeno?",
        answer: "Use um sofá de canto com chaise para acomodar mais pessoas. Substitua a mesa de centro por um puff ou banco com tampo (que serve como assento e apoio). Instale prateleiras flutuantes para decoração e livros, eliminando a estante no chão.",
      },
    ],

  },
  
  "duvidas-frequentes-air-fryer": {
    extra: [
      {
        heading: "Como escolher a capacidade sem errar",
        paragraphs: [
          "Capacidade se escolhe pelo número de pessoas e pelo tipo de preparo, não pelo maior número da caixa. Cesto pequeno demais obriga a fazer duas levas; grande demais ocupa bancada e consome mais energia para pouca comida. Confira também a altura interna útil: é ela que decide se uma peça inteira cabe sem encostar na resistência.",
          "Antes de fechar, meça o espaço na bancada com folga para a saída de ar quente atrás e acima do aparelho, e confirme a voltagem da sua tomada. Air fryer é eletrodoméstico de alta potência: tomada fraca ou extensão fina esquenta e desarma o disjuntor.",
        ],
      },
    ],
  keyword: "duvidas frequentes air fryer",
  h1: "Dúvidas Frequentes sobre Air Fryer: Segurança, Limpeza, Consumo e Mais",
  intro: "Air fryer é segura, econômica e fácil de limpar — mas muitas dúvidas surgem: enferruja? Pode usar papel alumínio? Gasta muita luz? Reunimos as perguntas mais comuns que recebemos e respondemos de forma direta, com base em quem usa todos os dias.",
  heroImage: "/banners/duvidas-sobre-air-fryer.jpg",
  heroAlt: "Dúvidas frequentes sobre air fryer - segurança, limpeza, consumo",
  cross: ["eletrodomesticos"],
  ctaSlug: "fritadeira-eletrica-mondial-oven-12l-preta",
  grid1Cat: "air-fryers",
  bestSlugs: ["fritadeira-eletrica-mondial-oven-12l-preta"],
  sub1: {
    heading: "Air fryer faz mal à saúde?",
    paragraphs: [
      "Não, desde que usada corretamente. A air fryer reduz o uso de óleo em até 80% comparado à fritura tradicional, o que é benéfico. O único cuidado é com a formação de acrilamida em amidos em altas temperaturas — o mesmo que ocorre em fornos e frituras. Cozinhar em temperatura moderada (até 180°C) e evitar queimar os alimentos minimiza esse risco.",
      "A tecnologia de circulação de ar quente não emite radiação perigosa. É um eletrodoméstico seguro, com certificação Inmetro. O problema mais comum é o superaquecimento por falta de limpeza — por isso, a manutenção regular é essencial.",
    ],
  },
  sub2: {
    heading: "Pode colocar papel alumínio na air fryer?",
    paragraphs: [
      "Sim, mas com restrições. Papel alumínio pode ser usado no fundo do cesto para facilitar a limpeza, desde que não bloqueie a circulação de ar. Nunca cubra totalmente a grelha ou as laterais, pois o ar quente precisa circular para dourar os alimentos. Evite usar com alimentos ácidos (tomate, limão) que podem reagir com o alumínio.",
      "Prefira formas de silicone ou papel manteiga próprio para air fryer — eles são mais seguros e não interferem no cozimento. O alumínio é prático, mas exige atenção: se rasgar, pedaços podem grudar nos alimentos.",
    ],
  },
  callout: {
    variant: "alerta",
    title: "Nunca use papel alumínio na parte de cima da resistência",
    text: "Isso pode causar superaquecimento, faíscas e até queimar o aparelho. O alumínio só deve ser colocado no fundo do cesto, e nunca em contato direto com a resistência ou o ventilador.",
  },
  sub3: {
    heading: "Como limpar a air fryer por dentro e evitar ferrugem?",
    paragraphs: [
      "A ferrugem aparece quando a umidade fica retida. Após cada uso, retire o cesto e a grade, lave com esponja macia e detergente neutro, seque bem e deixe arejar antes de guardar. A parte interna do forno (onde fica a resistência) deve ser limpa com pano úmido — nunca mergulhe o aparelho na água.",
      "Se a ferrugem já apareceu, use uma esponja de aço fina para remover a oxidação superficial e seque com pano seco. Para prevenir, limpe a cada 3 usos e guarde em local seco. Modelos com revestimento cerâmico ou inox são menos propensos à ferrugem.",
    ],
  },
  faq: [
    {
      question: "Air fryer pode enferrujar?",
      answer: "Sim, se não for secada corretamente. A ferrugem ocorre por umidade acumulada. Seque bem o cesto e a grade após a lavagem e guarde em local ventilado.",
    },
    {
      question: "Pode colocar papel alumínio na air fryer?",
      answer: "Sim, apenas no fundo do cesto, sem bloquear a circulação de ar. Evite usar com alimentos ácidos e nunca coloque sobre a resistência.",
    },
    {
      question: "Air fryer gasta muita energia?",
      answer: "Não. Uma air fryer de 1800W consome cerca de 1,8 kWh por hora de uso. Para um uso diário de 30 minutos, o custo mensal fica em torno de R$ 15 a R$ 25, dependendo da tarifa.",
    },
    {
      question: "Air fryer tem radiação?",
      answer: "Não. Ela funciona com resistência elétrica e ventilador, sem emitir radiação ionizante. É tão segura quanto um forno elétrico comum.",
    },
    {
      question: "Como limpar a air fryer por dentro?",
      answer: "Lave o cesto e a grade com água e detergente neutro. Seque bem. A parte interna da cavidade limpe com pano úmido, nunca molhe o aparelho.",
    },
    {
      question: "Air fryer pode ficar ligada sem supervisão?",
      answer: "Evite. Embora tenha timer automático, é recomendado acompanhar o preparo, especialmente nas primeiras vezes, para ajustar tempo e temperatura.",
    },
  ],
},

  // ============================================================
  //  🆕 GUIA: MÓVEIS DA SHOPEE SÃO BONS?
  // ============================================================
  "moveis-shopee-sao-bons": {
    keyword: "móveis shopee são bons",
    h1: "Móveis da Shopee são Bons? Guia Completo para Comprar com Segurança",
    intro: "A Shopee se consolidou como uma das principais plataformas de e-commerce no Brasil, oferecendo móveis com preços até 50% mais baratos que lojas físicas. Mas será que móveis da Shopee são realmente bons? A resposta é: depende. Neste guia, você vai descobrir como separar ofertas legítimas de produtos problemáticos e fazer compras inteligentes.",
    heroImage: "/banners/moveis-shopee-sao-bons.webp",
    heroAlt: "Pessoa comprando móveis online pelo celular na plataforma Shopee, com caixas de móveis ao fundo",
    cross: CROSS_SELL["sala"],
    ctaSlug: "guarda-roupa-casal-classic-6-portas-6-gavetas-100-mdf",
    grid1Cat: "guarda-roupas",
    bestSlugs: [
      "guarda-roupa-casal-classic-6-portas-6-gavetas-100-mdf",
      "cozinha-compacta-pop-com-armario-balcao-e-tampo-branco-madesa"
    ],
    sub1: {
      heading: "A verdade sobre móveis da Shopee em 2026",
      paragraphs: [
        "A Shopee opera no Brasil desde 2019 e transformou radicalmente o mercado de móveis online. Hoje, a plataforma conecta mais de 2 milhões de vendedores a consumidores brasileiros, com uma particularidade importante: a Shopee não vende móveis diretamente — ela funciona como um marketplace, reunindo tanto vendedores profissionais quanto lojistas pequenos.",
        "Isso significa que a qualidade varia drasticamente de loja para loja. Você pode encontrar o mesmo guarda-roupa de MDF vendido por R$ 899 em uma loja confiável e por R$ 699 em outra com avaliações ruins e prazos irreais. A chave para uma boa compra está em saber filtrar vendedores sérios."
      ],
      bullets: [
        "Menor estrutura de custos: vendedores da Shopee não pagam aluguel de loja física, equipe de vendas presencial ou showroom — toda a economia é repassada ao consumidor.",
        "Competição direta: com milhares de vendedores oferecendo produtos similares, a pressão por preços competitivos é constante, especialmente durante campanhas promocionais (como o Shopee 9.9 ou 11.11).",
        "Logística otimizada: muitos vendedores trabalham com estoque centralizado e envio direto de fábrica, eliminando intermediários da cadeia."
      ]
    },
    sub2: {
      heading: "Como identificar vendedores confiáveis na Shopee",
      paragraphs: [
        "Antes de adicionar qualquer móvel ao carrinho, você precisa investigar o vendedor. Aqui está o checklist completo que usamos para avaliar lojas:",
        "Selo 'Shopee Mall' ou 'Preferencial': lojas com esses selos passaram por verificação de documentação e histórico de vendas — não é garantia absoluta, mas reduz muito o risco.",
        "Taxa de resposta acima de 90%: vendedores que respondem rapidamente a dúvidas tendem a ter melhor pós-venda e resolvem problemas com mais agilidade.",
        "Avaliações com fotos reais: ignore avaliações genéricas ('produto bom') e busque reviews com imagens do móvel montado, detalhes das gavetas, portas abertas. Isso mostra que pessoas reais receberam e aprovaram o produto.",
        "Data de abertura da loja: lojas com mais de 1 ano de atividade e milhares de vendas concluídas têm menos chance de sumir após um problema.",
        "Tempo de processamento do pedido: vendedores sérios despacham em até 2 dias úteis. Se a loja demora 5-7 dias só para enviar, pode ser sinal de desorganização ou estoque fantasma.",
        "Política de devolução clara: confira se o vendedor aceita devolução em caso de defeito de fabricação ou produto divergente da descrição. A Shopee garante isso por lei, mas vendedores organizados deixam isso explícito."
      ]
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de especialista",
      text: "Antes de finalizar a compra, mande uma mensagem para o vendedor com uma dúvida técnica (ex: 'As dobradiças são de metal ou plástico?', 'O MDF tem quantos mm de espessura?'). A velocidade e qualidade da resposta revelam muito sobre o comprometimento da loja com o cliente."
    },
    sub3: {
      heading: "Então, vale a pena comprar móveis na Shopee?",
      paragraphs: [
        "Sim, vale a pena — desde que você siga estas diretrizes:",
        "✅ Compre de vendedores com selo Shopee Mall/Preferencial e mais de 1.000 vendas concluídas.",
        "✅ Leia as avaliações negativas primeiro: elas revelam os problemas reais que você pode enfrentar (atraso, defeito de fabricação, dificuldade de montagem).",
        "✅ Compare o mesmo produto em diferentes lojas: às vezes, você encontra o modelo idêntico com R$ 100-200 de diferença só mudando de vendedor.",
        "✅ Use cupons de desconto e cashback: a Shopee tem promoções quase toda semana — baixe o app e ative as notificações para não perder.",
        "✅ Confira as dimensões e peso: móveis grandes podem não caber no elevador ou na porta do seu apartamento. Sempre meça antes.",
        "✅ Guarde a caixa por 7 dias: dentro desse prazo, você pode solicitar devolução sem custo se o produto vier com defeito ou divergente da descrição.",
        "A Shopee democratizou o acesso a móveis de qualidade no Brasil. Com pesquisa adequada e compra consciente, você pode mobiliar sua casa com 30-50% de economia em relação a lojas tradicionais — e ainda receber tudo em casa sem sair do sofá."
      ]
    },
    faq: [
      {
        question: "Móveis da Shopee são de qualidade ou quebram rápido?",
        answer: "A qualidade depende do vendedor e do material. Móveis em MDF de 15mm vendidos por lojas verificadas (selo Shopee Mall) têm a mesma durabilidade de lojas físicas — a diferença está apenas no preço. Já produtos muito baratos (MDP fino ou aglomerado) podem apresentar desgaste em 1-2 anos. Sempre confira a espessura do material na descrição e leia avaliações com fotos reais."
      },
      {
        question: "Quanto tempo demora para chegar móveis comprados na Shopee?",
        answer: "O prazo médio de entrega é de 10 a 20 dias úteis, dependendo da sua região e do vendedor. Lojas que enviam de São Paulo ou do Sul costumam entregar mais rápido. Durante promoções como Black Friday ou 11.11, o prazo pode se estender. Sempre verifique o prazo estimado na página do produto antes de comprar."
      },
      {
        question: "É seguro comprar móveis na Shopee? E se vier com defeito?",
        answer: "Sim, é seguro. A Shopee oferece garantia de devolução do dinheiro se o produto não chegar, vier danificado ou for diferente da descrição. Você tem até 7 dias após o recebimento para abrir uma disputa pelo app. Além disso, todos os móveis têm garantia legal de 90 dias por lei (Código de Defesa do Consumidor). Sempre filme a abertura da caixa como prova em caso de problemas."
      },
      {
        question: "Móveis da Shopee vêm montados ou preciso montar?",
        answer: "A grande maioria dos móveis da Shopee vem desmontada em caixas para reduzir o custo de frete. O produto inclui manual de montagem e parafusos/ferragens necessários. Se você não tem experiência ou ferramentas (furadeira, chave de fenda, nível), considere contratar um montador profissional — o custo médio é R$ 100-150 para móveis simples e R$ 200-300 para guarda-roupas grandes."
      },
      {
        question: "Vale mais a pena comprar móveis na Shopee ou no Mercado Livre?",
        answer: "A Shopee geralmente tem preços 10-20% mais baixos devido a cupons frequentes e frete grátis em mais produtos. Porém, o Mercado Livre tem histórico mais consolidado de proteção ao comprador e vendedores com reputação mais transparente. Para compras acima de R$ 1.000, o Mercado Livre pode ser mais seguro. Para móveis simples (nicho, rack, criado-mudo), a Shopee oferece melhor custo-benefício."
      },
      {
        question: "Como saber se o vendedor da Shopee é confiável?",
        answer: "Verifique cinco pontos: 1) Selo Shopee Mall ou Preferencial, 2) Taxa de resposta acima de 90%, 3) Mais de 1.000 vendas concluídas, 4) Avaliações recentes com fotos de clientes reais, 5) Loja ativa há mais de 1 ano. Vendedores que atendem todos esses critérios têm baixíssima taxa de problemas. Desconfie de lojas novas com preços muito abaixo da média do mercado."
      }
    ]
  },
  "entrega-montagem-moveis": {
    keyword: "entrega e montagem de móveis",
    h1: "Entrega e Montagem de Móveis: o que Conferir Antes, Durante e Depois",
    intro:
      "A maior parte dos problemas com móvel novo não nasce no móvel: nasce na entrega apressada e na montagem sem conferência. Veja o roteiro que evita dor de cabeça.",
    heroImage: IMG.online,
    heroAlt: "Caixas de móveis prontas para entrega e montagem em um ambiente residencial",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white",
    grid1Cat: "guarda-roupas",
    bestSlugs: ["guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white", "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off"],
    sub1: {
      heading: "Antes da entrega: caminho, medidas e acesso",
      paragraphs: [
        "Meça o caminho inteiro que a caixa vai fazer: portão, escada, elevador, corredor e a porta do cômodo. Caixa de guarda-roupa e tampo de mesa são as peças que mais travam em curva de escada. Se a entrega for só até a portaria, combine antes quem sobe e quanto isso custa.",
        "Confira também o que o anúncio promete: montagem inclusa ou à parte, prazo contado em dias úteis ou corridos e o que acontece se uma peça vier avariada. Essas três linhas da descrição valem mais que qualquer desconto.",
      ],
      bullets: [
        "Meça porta e elevador com a caixa maior do conjunto em mente, não com o móvel montado.",
        "Deixe o cômodo livre e o piso protegido antes da chegada da equipe.",
        "Separe o manual e confira a lista de peças e ferragens antes de começar a montagem.",
        "Fotografe avarias na caixa ainda fechada: é a prova mais simples para troca.",
      ],
    },
    sub2: {
      heading: "Durante a montagem: o que o montador confere",
      paragraphs: [
        "Montagem bem-feita começa pelo esquadro: móvel montado fora de esquadro entorta porta, trava gaveta e estala com o tempo. Depois vêm o nivelamento no piso, o aperto das ferragens sem espanar a chapa e o ajuste fino de dobradiças e corrediças.",
        "Em guarda-roupa alto, painel de TV e aéreo de cozinha, a fixação na parede não é opcional: é item de segurança, principalmente em casa com criança. Confira se a parede aguenta a bucha indicada — parede oca e drywall pedem fixação própria.",
      ],
    },
    callout: {
      variant: "alerta",
      title: "⚠️ Não assine a entrega sem conferir",
      text: "Assinatura de recebimento costuma encerrar a reclamação por avaria visível. Abra ou pelo menos inspecione as caixas, conte os volumes e anote qualquer dano no comprovante antes de assinar.",
    },
    sub3: {
      heading: "Depois de montado: ajustes da primeira semana",
      paragraphs: [
        "Nos primeiros dias, portas e gavetas assentam: um pequeno reajuste de dobradiça resolve a maioria dos desalinhamentos. Reaperte parafusos estruturais após a primeira semana de uso e observe se o móvel balança — balanço indica piso desnivelado ou falta de fixação, não defeito do material.",
      ],
    },
    faq: [
      {
        question: "A montagem está inclusa na compra online?",
        answer: "Depende do anúncio: marketplaces costumam vender só o móvel, com montagem contratada à parte; lojas de móveis podem incluir. Confira na descrição e no fechamento do pedido, não na foto do anúncio.",
      },
      {
        question: "O que fazer se uma peça vier quebrada ou faltando?",
        answer: "Não monte com peça avariada. Fotografe a caixa e a peça, guarde a nota e abra a reclamação no canal da loja ou do marketplace dentro do prazo. Montar mesmo assim pode ser interpretado como aceitação do produto.",
      },
      {
        question: "Preciso fixar guarda-roupa e painel na parede?",
        answer: "Sim, principalmente peças altas e estreitas. A fixação evita tombamento e mantém o móvel no esquadro. Use a ferragem indicada para o tipo da sua parede.",
      },
      {
        question: "Quem mora em Marília pode contratar montagem local?",
        answer: "Sim. Francisco Carlos Santana não atende mais montagem pessoalmente, mas indica profissionais em Marília-SP: veja a página de montadores indicados para pedir orçamento e saber quais informações enviar.",
      },
    ],
  },
  "como-limpar-moveis-madeira": {
    keyword: "como limpar móveis de madeira, MDF e MDP",
    h1: "Como Limpar Móveis de Madeira, MDF e MDP sem Estragar o Acabamento",
    intro:
      "Limpeza errada estraga mais móvel que o uso diário. O método muda conforme o material: madeira maciça, MDF e MDP pedem cuidados diferentes.",
    heroImage: IMG.arranhados,
    heroAlt: "Mão limpando a superfície de um móvel de madeira com pano macio",
    cross: CROSS_SELL["sala"],
    ctaSlug: "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off",
    grid1Cat: "paineis",
    bestSlugs: ["rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off", "sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai"],
    sub1: {
      heading: "Regra geral: pouca água, pano macio, nada abrasivo",
      paragraphs: [
        "Para a limpeza do dia a dia, pano macio levemente umedecido em água resolve quase tudo. Excesso de água é o maior inimigo de MDF e MDP: ela entra pelas bordas e emendas, estufa a chapa e o dano não tem volta. Seque em seguida com pano seco, sempre.",
        "Evite esponja áspera, palha de aço e produtos com solvente forte ou cloro. Eles removem o brilho do revestimento e deixam a superfície fosca de forma irregular — dano que só some com repintura.",
      ],
      bullets: [
        "Teste qualquer produto novo num canto escondido do móvel.",
        "Limpe no sentido do veio da madeira, sem esfregar em círculos com força.",
        "Gordura de cozinha sai com detergente neutro bem diluído, aplicado no pano, nunca direto no móvel.",
        "Mancha de copo molhado: trate rápido, antes que a umidade entre no acabamento.",
      ],
    },
    sub2: {
      heading: "MDF e MDP: atenção redobrada nas bordas",
      paragraphs: [
        "O revestimento das faces de MDF e MDP é resistente, mas a borda é o ponto fraco: fita de borda descolando ou lascada deixa o miolo exposto, e qualquer água que entrar ali incha a chapa. Ao limpar, passe o pano quase seco nas bordas e nunca deixe pano molhado apoiado sobre o móvel.",
        "Se a fita de borda começou a soltar, cole de volta o quanto antes com cola de contato ou chame um marceneiro: borda aberta é porta de entrada para umidade e cupim.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica de montador",
      text: "Aproveite a limpeza para conferir parafusos, dobradiças e corrediças. Reaperto a cada seis meses evita porta caída, gaveta torta e aquele estalo que aparece com o tempo.",
    },
    sub3: {
      heading: "Madeira maciça: nutrir sem encharcar",
      paragraphs: [
        "Madeira maciça aceita cera ou óleo próprio para madeira, aplicados em camada fina e lustrados depois de secos. O objetivo é repor a proteção da superfície, não criar uma camada grossa que gruda poeira. Em madeira já envernizada, cera em pasta ocasional basta; óleo é para madeira crua ou encerada.",
      ],
    },
    faq: [
      {
        question: "Posso limpar móvel de MDF com pano molhado?",
        answer: "Com pano bem torcido, quase seco, sim. Pano encharcado e água acumulada nas bordas estufam a chapa. Seque logo em seguida.",
      },
      {
        question: "Qual produto tira gordura de armário de cozinha sem estragar?",
        answer: "Detergente neutro diluído em água, aplicado com pano macio e enxaguado com pano úmido limpo. Evite desengordurante forte e esponja abrasiva sobre o revestimento.",
      },
      {
        question: "Como tirar mancha branca de copo em mesa de madeira?",
        answer: "Mancha recente costuma sair com pano seco e calor suave ou produto específico para madeira. Se a mancha já entrou no verniz, pode exigir lixamento e novo acabamento localizado.",
      },
      {
        question: "Vinagre e bicarbonato servem para limpar móveis?",
        answer: "Com cautela: vinagre é ácido e pode foscar acabamentos se usado puro ou com frequência. Para rotina, água e detergente neutro são mais seguros.",
      },
    ],
  },
  "colchao-cama-box-densidade": {
    extra: [
      {
        heading: "Checklist antes de fechar o conjunto cama box + colchão",
        paragraphs: [
          "Colchão é a compra em que o anúncio menos ajuda: foto não mostra suporte. O que dá para conferir antes de pagar é a ficha técnica e o conjunto completo — base, altura, protetor e cabeceira entram na conta e no conforto.",
        ],
        bullets: [
          "Faixa de peso por pessoa indicada pelo fabricante, comparada com quem realmente vai dormir na cama.",
          "Mesmo padrão de medida na base e no colchão: casal, queen e king não são intercambiáveis.",
          "Altura total do conjunto e facilidade de deitar e levantar para todos que usam a cama.",
          "Base bipartida em prédio com elevador ou escada estreita; base inteira pode não subir.",
          "Protetor impermeável respirável desde o primeiro dia: protege a espuma e a garantia.",
          "Política de troca do vendedor para colchão: confira prazo e condições antes, não depois da primeira noite.",
        ],
      },
    ],
    keyword: "colchão cama box e densidade da espuma",
    h1: "Colchão e Cama Box: Densidade da Espuma, Base e o que Conferir",
    intro:
      "Densidade não é sinônimo de conforto: ela indica quanto material há na espuma e para qual faixa de peso o colchão foi projetado. Entenda antes de comprar.",
    heroImage: IMG.quartocasal,
    heroAlt: "Quarto de casal com cama box arrumada e cabeceira",
    cross: CROSS_SELL["quarto"],
    ctaSlug: "cabeceira-cama-box-casal-305cm-2-mesas-innova-gelius-off-white",
    grid1Cat: "cabeceiras",
    bestSlugs: ["cabeceira-cama-box-casal-305cm-2-mesas-innova-gelius-off-white", "guarda-roupa-casal-franca-6-portas-2-gavetas-mdp-cinamomo-off-white"],
    sub1: {
      heading: "O que a densidade realmente significa",
      paragraphs: [
        "A densidade (D23, D28, D33, D45) mede a quantidade de matéria-prima por metro cúbico de espuma. Densidade maior suporta mais peso sem deformar, mas também tende a ser mais firme. Escolher densidade acima da faixa indicada para o seu peso deixa a cama dura; abaixo, a espuma cede e forma a famosa cova em poucos meses.",
        "Confira no anúncio a faixa de peso por pessoa indicada pelo fabricante e compare com quem vai dormir na cama — em casal, vale a pessoa mais pesada. Colchão de molas segue outra lógica: importam o tipo de mola, a camada de conforto e o suporte de peso declarado.",
      ],
      bullets: [
        "Confira a medida exata: box e colchão precisam ser do mesmo padrão (solteiro, casal, queen, king).",
        "Altura total do conjunto muda a facilidade de deitar e levantar, principalmente para idosos.",
        "Base box com baú ganha armazenamento, mas o mecanismo e a ventilação do colchão merecem conferência.",
        "Protetor impermeável respirável prolonga a vida útil e protege a garantia.",
      ],
    },
    sub2: {
      heading: "Base box: estrutura que ninguém vê, mas sente",
      paragraphs: [
        "A base sustenta o colchão e influencia o conforto: estrado frágil ou espaçado demais faz o colchão trabalhar torto e encurta a vida dele. Confira material da estrutura, número de pés e se a base é bipartida — em prédio com elevador pequeno, base inteira de queen ou king pode simplesmente não subir.",
      ],
    },
    callout: {
      variant: "alerta",
      title: "⚠️ Confira a medida da porta e do elevador",
      text: "Colchão e base box são peças rígidas e grandes. Meça porta, corredor e elevador antes de comprar; forçar a passagem rasga o tecido e pode anular a troca.",
    },
    sub3: {
      heading: "Erros comuns de compra",
      paragraphs: [
        "Comprar pela firmeza da loja sem considerar peso e posição de dormir, ignorar a altura total do conjunto e esquecer o custo do protetor e da cabeceira são os erros mais frequentes. Some o conjunto completo antes de decidir.",
      ],
    },
    faq: [
      {
        question: "Qual densidade de colchão é melhor?",
        answer: "A indicada para a sua faixa de peso pelo fabricante. Densidade maior não é melhor para todo mundo: ela muda firmeza e suporte. Confira a tabela do modelo escolhido.",
      },
      {
        question: "Cama box com baú vale a pena?",
        answer: "Vale quando falta espaço de armazenamento e o mecanismo é de qualidade. Confira a facilidade de abrir com o colchão em cima e a ventilação interna do baú.",
      },
      {
        question: "Posso usar colchão de casal em base queen?",
        answer: "Não é recomendado: sobra base nas laterais, o colchão desliza e o suporte fica irregular. Use sempre o mesmo padrão de medida nos dois.",
      },
      {
        question: "Preciso de cabeceira para cama box?",
        answer: "Não é obrigatório, mas a cabeceira protege a parede, melhora o apoio para ler e assistir TV e completa o quarto. Confira a fixação: na parede ou na própria base.",
      },
    ],
  },
};


/** Seed padrão para slugs ainda não detalhados (garante build estático completo) */
const defaultSeed = (slug: string): GuideSeed => {
  const keyword = titleCase(slug).toLowerCase();
  return {
    keyword,
    h1: `${titleCase(slug)}: Guia Prático e Honesto`,
    intro: `Tudo o que você precisa saber sobre ${keyword} de forma direta, sem enrolação e com foco no que realmente importa na hora de decidir.`,
    heroImage: IMG.apartamentopequeno,
    heroAlt: `Ambiente decorado ilustrando ${keyword}`,
    cross: CROSS_SELL["sala"],
    ctaSlug: "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off",
    grid1Cat: "sofas",
    bestSlugs: ["sofa-retratil-reclinavel-180m-molas-livia-suede-cappuccino-adonai", "rack-painel-tv-90-polegadas-mdf-3-gavetas-branco-off"],
    sub1: {
      heading: `O que considerar sobre ${keyword}`,
      paragraphs: [
        `Quando o assunto é ${keyword}, o primeiro passo é entender sua necessidade real de uso, espaço e orçamento.`,
        "Decisões boas vêm de medir o ambiente, comparar materiais e ler avaliações de quem já comprou.",
      ],
      bullets: [
        "Defina o orçamento antes de pesquisar.",
        "Meça o espaço disponível com precisão.",
        "Compare ao menos três anúncios diferentes.",
      ],
    },
    sub2: {
      heading: "Como comprar com segurança pela internet",
      paragraphs: [
        "Prefira vendedores oficiais no Mercado Livre e na Shopee, com boa reputação e muitas avaliações.",
        "Confira prazo de entrega, política de troca e se a montagem está inclusa.",
      ],
    },
    callout: {
      variant: "dica",
      title: "💡 Dica",
      text: "Ative os alertas de preço e fique de olho em cupons. Pequenos descontos somados fazem grande diferença no total.",
    },
    sub3: {
      heading: "Comparativo rápido de opções",
      paragraphs: ["Use a seleção abaixo como ponto de partida para sua escolha."],
    },
    faq: genericFaq(keyword),
  };
};

const buildFromSeed = (slug: string, seed: GuideSeed): Guide => {
  const crossCat = seed.cross.find((c) => c !== seed.grid1Cat);
  const blocks: GuideBlock[] = [
    {
      type: "text",
      heading: seed.sub1.heading,
      level: 2,
      paragraphs: seed.sub1.paragraphs,
      bullets: seed.sub1.bullets,
    },
    {
      type: "grid",
      title: "Modelos do catálogo para comparar",
      subtitle: "Produtos reais da curadoria, com avaliação do marketplace",
      category: seed.grid1Cat,
      limit: 3,
    },
    {
      type: "text",
      heading: seed.sub2.heading,
      level: 2,
      paragraphs: seed.sub2.paragraphs,
    },
    {
      type: "callout",
      variant: seed.callout.variant,
      title: seed.callout.title,
      text: seed.callout.text,
    },
    ...(crossCat
      ? [
          {
            type: "grid" as const,
            title: "Combina com o ambiente",
            subtitle: "Peças que completam o mesmo cômodo",
            category: crossCat,
            limit: 3,
          },
        ]
      : []),
    {
      type: "text",
      heading: seed.sub3.heading,
      level: 2,
      paragraphs: seed.sub3.paragraphs,
      ...(seed.table ? { table: seed.table } : {}),
    },
    ...(seed.extra ?? []).map((section) => ({
      type: "text" as const,
      heading: section.heading,
      level: 2 as const,
      paragraphs: section.paragraphs,
      bullets: section.bullets,
    })),
    {
      type: "grid",
      title: "Para olhar primeiro",
      subtitle: "Seleção da curadoria para começar a comparação",
      slugs: seed.bestSlugs,
    },
  ];
  if (seed.videoUrl) {
    blocks.splice(1, 0, {
      type: "video",
      videoUrl: seed.videoUrl,
      title: seed.videoTitle,
    });
  }

  return {
    slug,
    cluster: clusterOf(slug),
    keyword: seed.keyword,
    h1: seed.h1,
    intro: seed.intro,
    heroImage: seed.heroImage,
    heroAlt: seed.heroAlt,
    seoTitle: seed.h1.split(":")[0].length <= 60
      ? seed.h1.split(":")[0]
      : seed.h1.split(":")[0].slice(0, 57).replace(/\s+\S*$/, "").replace(/[\s\-–—,;:]+$/, "") + "...",
    seoDescription: seed.intro.slice(0, 155),
    ctaSlug: seed.ctaSlug,
    blocks,
    faq: seed.faq,
  };
};

/** Retorna o guia completo de um slug (modelo dedicado ou gerado estruturado) */
export const getGuide = (slug: string): Guide | undefined => {
  if (!ALL_GUIDE_SLUGS.includes(slug)) return undefined;
  if (slug === "moveis-cozinha-pequena") return guiaCozinhaPequena;
  const seed = SEEDS[slug] ?? defaultSeed(slug);
  return buildFromSeed(slug, seed);
};

/** Metadados leves de todos os guias (para sitemap, listagens e prefetch) */
export const getAllGuidesMeta = () =>
  ALL_GUIDE_SLUGS.map((slug) => {
    const g = getGuide(slug)!;
    return { slug, h1: g.h1, keyword: g.keyword, cluster: g.cluster, heroImage: g.heroImage };
  });