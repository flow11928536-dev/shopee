import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  SITE,
  THIN_CATEGORIES,
  allCategorySlugs,
  formatBRL,
  MAIN_CATEGORIES,
  SUB_CATEGORIES,
  products,
} from "@/data/products";
import type { ProductCategory, Product } from "@/types";
import ProductGrid from "@/components/ProductGrid";
import CommercialQuestions, { type CommercialQuestion } from "@/components/CommercialQuestions";

// Guia relacionado por categoria (link interno categoria -> guia canônico)
const CATEGORY_GUIDE: Record<string, { href: string; label: string }> = {
  "guarda-roupas": { href: "/guia/como-escolher-guarda-roupa-ideal", label: "Como escolher o guarda-roupa ideal" },
  cozinhas: { href: "/guia/moveis-cozinha-pequena", label: "Móveis para cozinha pequena" },
  sofas: { href: "/guia/sofa-retratil-vale-a-pena", label: "Sofá retrátil vale a pena?" },
  paineis: { href: "/guia/guia-instalacao-painel-tv", label: "Como instalar painel de TV" },
  quartos: { href: "/guia/moveis-quarto-casal", label: "Móveis para quarto de casal" },
  comodas: { href: "/guia/moveis-quarto-casal", label: "Móveis para quarto de casal" },
  cabeceiras: { href: "/guia/colchao-cama-box-densidade", label: "Colchão e cama box: densidade e base" },
  "home-office": { href: "/guia/moveis-home-office-barato", label: "Móveis para home office barato" },
  mesas: { href: "/guias/como-escolher-mesa", label: "Como escolher mesa de jantar" },
  poltronas: { href: "/guia/melhores-poltronas", label: "Melhores poltronas para sala" },
  cadeiras: { href: "/guia/moveis-home-office-barato", label: "Móveis para home office barato" },
  gamer: { href: "/moveis-gamer", label: "Móveis gamer" },
  "air-fryers": { href: "/guia/duvidas-frequentes-air-fryer", label: "Dúvidas frequentes sobre air fryer" },
  geladeiras: { href: "/geladeira-inverter-frost-free", label: "Melhores geladeiras frost free" },
  eletrodomesticos: { href: "/comparativos", label: "Comparativos de eletrodomésticos" },
};


// Perguntas comerciais no topo (Search Console 01/01/2027): responder
// preço/entrega/montagem/parcelamento com critério, sem inventar valor,
// estoque, prazo ou condição — a compra é no anúncio atual.
const COMMERCIAL_QUESTIONS: Record<string, CommercialQuestion[]> = {
  sofas: [
    { question: "Quanto custa um sofá em Marília hoje?", answer: "O preço muda por modelo, tecido e campanha do marketplace, então não cravamos valor fixo aqui: cada card mostra o preço de referência registrado e o botão leva ao anúncio atual, onde você confirma preço, frete e parcelamento antes de fechar." },
    { question: "Tem sofá retrátil, reclinável e de canto?", answer: "Tem os três formatos na seleção abaixo. Retrátil pede espaço com o assento aberto; reclinável pede parede livre atrás; de canto pede medir os dois lados da sala. Compare com o assento aberto, não só fechado." },
    { question: "Entregam e montam em Marília e região?", answer: "A entrega é do vendedor do anúncio, com prazo e frete calculados pelo seu CEP na página do produto. Montagem raramente vem inclusa em sofá: confira no anúncio e, se precisar, indicamos montadores em Marília e região." },
    { question: "Quais medidas cabem na minha sala e passam na porta?", answer: "Meça a parede do sofá, a profundidade com o assento aberto e a largura da porta e do corredor. Sofá que não passa na porta é o erro mais comum: confira as medidas da peça e da embalagem na ficha do anúncio." },
  ],
  mesas: [
    { question: "Mesa de jantar para 4, 6 ou 8 lugares: qual medida?", answer: "Some a largura da mesa com o espaço das cadeiras afastadas e gente circulando atrás. Na seleção abaixo, confira as medidas de cada conjunto e compare com o espaço total da sua sala de jantar, não só com o tampo." },
    { question: "Entrega e montagem estão incluídas?", answer: "Depende do anúncio: entrega é do vendedor, com frete e prazo pelo CEP, e montagem costuma ser à parte. Confira os dois itens na página do produto antes de fechar; indicamos montadores em Marília e região se precisar." },
    { question: "Tampo de vidro ou madeira: qual aguenta mais?", answer: "Vidro temperado risca menos e limpa fácil, mas marca dedo e pede cuidado na borda. Madeira e MDF aguentam melhor o uso diário com prato quente e criança, desde que a base seja firme. O critério é o seu uso, não só a foto." },
    { question: "Parcela em quantas vezes?", answer: "O parcelamento é condição do marketplace e muda por campanha e forma de pagamento. Confira as parcelas e o valor final no anúncio atual antes de decidir; aqui não prometemos condição que não controlamos." },
  ],
  "guarda-roupas": [
    { question: "Guarda-roupa de casal ou solteiro: preço e medidas?", answer: "Preço varia por largura, material e campanha, sem valor fixo aqui: cada card traz o preço de referência e o botão leva ao anúncio atual. Na medida, confira largura, altura e principalmente a profundidade útil para cabide." },
    { question: "Montagem incluída? Qual o prazo em Marília?", answer: "Na maioria dos anúncios a montagem é à parte e o prazo de entrega é calculado pelo CEP na página do produto. Guarda-roupa mal montado entorta porta e estala: indicamos montadores em Marília e região." },
    { question: "Porta de correr ou de abrir para quarto pequeno?", answer: "Correr economiza o espaço de abertura, mas você acessa metade do roupeiro por vez e a corrediça precisa ser boa. Abrir mostra tudo de uma vez e pede espaço livre na frente. Meça o quarto com a porta aberta antes de escolher." },
    { question: "MDF ou MDP no guarda-roupa?", answer: "MDF aceita melhor parafuso e acabamento; MDP é mais leve e costuma custar menos, mas sofre mais com umidade e reaperto. Ferragem e espessura da chapa pesam tanto quanto o material: confira na ficha do anúncio." },
  ],
  eletrodomesticos: [
    { question: "Como comparar eletrodoméstico sem errar a voltagem?", answer: "Confira a voltagem do anúncio (110V ou 220V) antes de qualquer outra coisa: é o erro que mais gera troca. Depois compare capacidade, consumo de energia e medidas do nicho onde o aparelho vai ficar." },
    { question: "Entrega e instalação estão incluídas?", answer: "Entrega é do vendedor, com frete e prazo pelo CEP no anúncio atual. Instalação de geladeira, fogão e ar-condicionado costuma ser à parte e, no ar, exige profissional credenciado para manter a garantia." },
    { question: "Preço e parcelamento são os da página?", answer: "O preço aqui é referência registrada da curadoria e pode ter mudado. Confirme preço final, frete, parcelas e estoque no anúncio atual antes de fechar a compra." },
    { question: "Qual capacidade serve para minha família?", answer: "Geladeira se escolhe por litros úteis e tamanho da família; air fryer e micro-ondas, pelo uso diário. Nos guias e comparativos do site você encontra o critério por perfil antes de olhar o modelo." },
  ],
};

// SEO etapa 3: títulos/descrições orientados a clique nas categorias com
// mais impressão no Search Console (sem preço/prazo inventado).
const CATEGORY_SEO: Record<string, { title: string; description: string; intro: string; fits: string; notFits: string }> = {
  sofas: {
    title: "Sofás em oferta: retráteis e de canto",
    description: "Sofás retráteis, reclináveis e de canto selecionados por quem montou móveis por 27 anos. Compare medidas com o assento aberto, espuma, avaliações e ofertas antes de comprar.",
    intro: "Sofá é a peça que mais decepciona quando a medida é feita só com ele fechado. Nesta seleção, compare o espaço com o assento aberto, a densidade da espuma e o que os compradores relatam do mecanismo — é isso que separa conforto de arrependimento.",
    fits: "Quem quer relaxar de verdade na sala e mediu o espaço com o retrátil aberto, incluindo a circulação que sobra.",
    notFits: "Sala onde o assento aberto trava a passagem, ou quem precisa de um sofá leve para mudar de lugar toda semana.",
  },
  geladeiras: {
    title: "Geladeiras Frost Free em oferta",
    description: "Procurando a melhor geladeira frost free? Compare Consul, Brastemp e Electrolux por capacidade, medidas, voltagem e avaliações antes de comprar.",
    intro: "Geladeira frost free boa é a que cabe no nicho, passa na porta e atende o tamanho da família sem sobrar nem faltar. Compare os modelos abaixo por capacidade útil, medidas externas, posição do freezer e voltagem — e confira a oferta atual antes de fechar.",
    fits: "Quem mediu largura, profundidade e altura do espaço, sabe a voltagem da casa e quer comparar Consul, Brastemp e Electrolux lado a lado.",
    notFits: "Quem ainda não mediu o nicho e o caminho de entrega, ou espera preço e frete fixos sem conferir o anúncio.",
  },
  cozinhas: {
    title: "Cozinhas compactas e moduladas em oferta",
    description: "Cozinhas compactas e moduladas selecionadas com olhar de montador: confira tampo e cuba inclusos, esquadro da parede, ferragens e avaliações antes de fechar a compra.",
    intro: "Cozinha compacta boa é a que fecha com a sua parede, com o ponto de água e com o que está incluso no preço. Compare os modelos abaixo conferindo tampo, cuba, ferragens e abertura das portas — os pontos onde a compra online costuma dar errado.",
    fits: "Quem mediu a parede em três alturas, sabe onde ficam água, esgoto e tomadas e quer aproveitar a vertical com aéreos.",
    notFits: "Quem ainda não mediu a cozinha ou espera tampo, cuba e instalação inclusos sem conferir a descrição do anúncio.",
  },
  "guarda-roupas": {
    title: "Guarda-roupas em oferta: casal e solteiro",
    description: "Guarda-roupas de casal e solteiro em MDF e MDP, selecionados por quem montou móveis por 27 anos. Compare profundidade, corrediças, espelho e avaliações antes de comprar.",
    intro: "Guarda-roupa se escolhe pela profundidade útil, pela corrediça da gaveta e pelo caminho de entrega — não só pela foto da fachada. Compare os modelos abaixo com esses três pontos em mente e confira a medida da maior caixa na escada e na porta do quarto.",
    fits: "Quem mediu a parede, a profundidade para cabides e o espaço para abrir as portas sem bater na cama.",
    notFits: "Quarto onde a caixa maior não passa na porta ou no elevador, ou quem precisa de profundidade maior que a declarada no anúncio.",
  },
  paineis: {
    title: "Painéis e racks para TV em oferta",
    description: "Painéis e racks para TV selecionados com olhar de montador: peso suportado, tipo de parede, altura de instalação e passagem de cabos. Compare ofertas e avaliações.",
    intro: "Painel bonito mal fixado é risco para a TV e para a parede. Antes de escolher pelo visual, confira o peso suportado declarado, o tipo de parede da sua sala e a altura em relação ao sofá — a seleção abaixo já está organizada para essa comparação.",
    fits: "Quem sabe o tipo de parede (alvenaria, drywall), o peso da TV e quer esconder os cabos atrás do painel.",
    notFits: "Parede oca sem reforço para o peso do conjunto, ou quem não pode furar a parede do imóvel alugado.",
  },
  quartos: {
    title: "Móveis para quarto em oferta",
    description: "Conjuntos e móveis para quarto de casal e solteiro com curadoria de quem montou móveis por 27 anos. Compare medidas do conjunto, materiais e avaliações antes de comprar.",
    intro: "Quarto funciona quando o conjunto inteiro cabe com circulação: cama, guarda-roupa, cômoda e abertura de portas e gavetas ao mesmo tempo. Compare as opções abaixo somando as medidas de todas as peças, não de uma só.",
    fits: "Quem quer resolver o quarto de uma vez, com peças que combinam em medida e acabamento.",
    notFits: "Quem já tem peças grandes no quarto e não mediu o espaço livre que sobra para o conjunto novo.",
  },
  mesas: {
    title: "Mesas de jantar em oferta",
    description: "Mesas de jantar selecionadas com olhar de montador: espaço para afastar as cadeiras, firmeza da base e material do tampo. Compare ofertas e avaliações antes de comprar.",
    intro: "Mesa de jantar boa é a que cabe com as cadeiras afastadas e gente circulando atrás. Compare os conjuntos abaixo pelo espaço total ocupado, pela firmeza da base e pelo material do tampo para o seu uso diário.",
    fits: "Quem mediu a sala de jantar com cadeiras afastadas e circulação ao redor da mesa posta.",
    notFits: "Ambiente onde a mesa encosta na parede dos dois lados e ninguém consegue sentar nas pontas.",
  },
  cabeceiras: {
    title: "Cabeceiras para cama box em oferta",
    description: "Cabeceiras para cama box casal, queen e king selecionadas com curadoria de montador. Confira compatibilidade de medida, fixação e altura antes de comprar.",
    intro: "Cabeceira errada é a que não fecha com o padrão da cama ou fica baixa demais atrás dos travesseiros. Confira compatibilidade (casal, queen, king), tipo de fixação e altura final em relação ao colchão antes de escolher.",
    fits: "Quem sabe o padrão exato da cama box e quer apoio para ler e assistir TV sem marcar a parede.",
    notFits: "Quem não conferiu a largura da cama ou tem parede que não aceita fixação e escolheu modelo que exige furar.",
  },
};

const CATEGORY_FAQ_EXTRA: Record<string, { question: string; answer: string }[]> = {
  sofas: [
    { question: "Sofá retrátil ou de canto: qual ocupa menos espaço?", answer: "O de canto com chaise ocupa sempre o mesmo lugar e não precisa de folga para abrir; o retrátil é menor fechado, mas precisa de espaço livre na frente quando o assento abre. Meça os dois cenários na sua sala antes de decidir." },
    { question: "Como saber se o sofá passa na porta?", answer: "Compare a menor medida do sofá (geralmente a profundidade sem os pés, quando removíveis) com a largura da porta e das curvas do corredor. Se o anúncio não informa a medida da embalagem ou das partes, pergunte ao vendedor antes de comprar." },
    { question: "Espuma, molas ou os dois: o que conferir no anúncio?", answer: "Confira o que a ficha declara sobre espuma do assento, tipo de mola quando houver e estrutura. Sem densidade ou construção declaradas, não dá para comparar durabilidade só pela foto: pergunte ao vendedor e leia avaliações recentes sobre afundamento e mecanismo." },
    { question: "Sofá para sala pequena: retrátil, de canto ou reto?", answer: "Meça a sala com o assento aberto e a circulação que sobra. Retrátil fechado é compacto, mas aberto avança na sala; canto com chaise ocupa sempre o mesmo lugar; reto simples costuma ser o mais fácil de encaixar e de entrar pela porta." },
  ],
  cozinhas: [
    { question: "Tampo e cuba estão inclusos na cozinha compacta?", answer: "Nem sempre: muitos anúncios mostram a cozinha completa na foto, mas vendem tampo e cuba à parte. Confira a lista do que acompanha o produto e some esse custo antes de comparar preços entre lojas." },
    { question: "Cozinha modulada serve para parede fora de esquadro?", answer: "Serve com ressalvas: parede torta faz o módulo encostar em cima e abrir fresta embaixo. Meça a parede em três alturas e, se a diferença for grande, prefira módulos separados que permitam ajuste peça a peça." },
    { question: "Cozinha compacta ou modulada: qual sai mais em conta no total?", answer: "Some o conjunto completo: módulos, tampo, cuba, frete e montagem. A compacta costuma resolver parede curta com menos peças; a modulada permite montar por etapas e trocar um módulo depois. Preço e condições só valem no anúncio atual." },
    { question: "MDF ou MDP na cozinha: onde a umidade pega?", answer: "Nos dois materiais, a borda mal vedada é o ponto fraco perto de pia e piso molhado. Confira vedação das bordas, pés que afastam o móvel do chão e o que a ficha declara por parte do móvel, em vez de olhar só o nome da chapa." },
  ],
  "guarda-roupas": [
    { question: "Guarda-roupa de MDF ou MDP: qual dura mais?", answer: "Com a mesma espessura e boa montagem, a diferença prática é pequena; o MDF tem acabamento superior e aceita detalhes como ripado. O que mais pesa na durabilidade são ferragens, bordas bem vedadas e nivelamento na instalação." },
    { question: "Porta de correr ou de abrir?", answer: "Correr economiza espaço na frente do móvel, mas você acessa um lado de cada vez e o trilho pede manutenção. Abrir mostra o interior inteiro, mas exige área livre para as portas. Escolha pelo espaço real do quarto." },
    { question: "Qual profundidade o cabideiro precisa ter?", answer: "Confira a profundidade útil interna declarada, não só a externa. Cabide de adulto pede folga para a roupa não amassar contra a porta; modelo slim economiza quarto, mas pode apertar casaco e vestido. Se a ficha não declarar a medida interna, pergunte ao vendedor." },
    { question: "Guarda-roupa alto precisa fixar na parede?", answer: "Peça alta e estreita deve ser nivelada e fixada conforme o manual, principalmente em casa com criança. Nivelamento também evita porta abrindo sozinha e força nas dobradiças. Se não tiver segurança para fixar, chame um montador." },
  ],
  paineis: [
    { question: "Posso instalar painel com TV em parede de drywall?", answer: "Depende do peso total e de haver reforço ou buchas próprias para drywall nos pontos de fixação. Sem reforço, prefira rack de chão ou painel mais leve, e confirme o peso suportado declarado no anúncio." },
    { question: "Qual a altura ideal do painel e da TV?", answer: "O centro da tela deve ficar próximo da altura dos olhos de quem está sentado no sofá. Marque a altura com fita na parede e sente no sofá antes de furar: corrigir depois custa furos novos." },
  ],
};


// Categorias pilar (guarda-roupas, sofás, cozinhas): texto próprio de
// montador antes da grade, com links para os guias do cluster. Sem preço,
// prazo, avaliação ou característica inventada: medida e condição valem
// no anúncio atual.
const PILLAR_CONTENT: Record<string, {
  heading: string;
  paragraphs: string[];
  bullets: string[];
  guides: { href: string; label: string }[];
}> = {
  "guarda-roupas": {
    heading: "Como escolher guarda-roupa sem errar: o olhar de quem montou por 27 anos",
    paragraphs: [
      "Guarda-roupa é o móvel que mais volta em reclamação por medida, não por beleza. Antes de olhar a fachada, meça a parede inteira, a altura livre até o teto ou forro e o espaço que sobra na frente do móvel com a cama no lugar. Porta de abrir pede área livre para girar; porta de correr economiza essa área, mas você acessa um lado de cada vez e o trilho precisa estar bem alinhado para não descarrilhar no uso diário.",
      "O segundo ponto é a profundidade útil. Largura grande com profundidade curta vira armário que amassa cabide e não fecha direito com casaco pendurado. Confira na ficha a profundidade externa e, quando o anúncio declarar, a interna. Some a isso a divisão interna: cabideiro, prateleiras e gavetas precisam acompanhar o que você realmente guarda. Gaveta com corrediça que abre por inteiro ajuda no dia a dia, mas o tipo de corrediça e a espessura das chapas só valem se estiverem declarados no anúncio.",
      "Na montagem, guarda-roupa alto fora de nível entorta porta, abre fresta e estala. Piso desnivelado, parede fora de esquadro e caixa maior que a porta do quarto são os problemas que aparecem antes da primeira roupa guardada. Por isso a comparação abaixo deve ser lida junto com os guias do cluster: medida, material e ferragem primeiro; foto e preço de referência depois, sempre conferindo preço, frete, prazo e montagem no anúncio atual.",
    ],
    bullets: [
      "Meça parede, altura livre e espaço de abertura das portas com a cama no lugar.",
      "Confira profundidade útil para cabides, não só largura e número de portas.",
      "Veja o caminho de entrega: caixa maior, escada, elevador e porta do quarto.",
      "Nivelamento e fixação conforme o manual evitam porta torta e estalo.",
    ],
    guides: [
      { href: "/guia/como-escolher-guarda-roupa-ideal", label: "Como escolher o guarda-roupa ideal" },
      { href: "/guias/guarda-roupa-casal-6-portas", label: "Guarda-roupa de casal 6 portas" },
      { href: "/guia/mdf-vs-mdp-diferenca", label: "MDF ou MDP: qual é melhor?" },
      { href: "/guia/guarda-roupa-casal-mdf-ou-mdp", label: "Guarda-roupa de casal em MDF ou MDP" },
    ],
  },
  sofas: {
    heading: "Como escolher sofá sem errar: medida aberto, espuma e porta de entrada",
    paragraphs: [
      "Sofá se compra pelo espaço que ele ocupa em uso, não pela medida fechado da foto. Retrátil e reclinável avançam na sala quando abrem; sofá de canto com chaise ocupa sempre o mesmo lugar e pode travar a circulação se o lado da chaise for o errado. Antes de comparar modelos, marque no chão com fita a largura e a profundidade com o assento aberto e veja se ainda sobra passagem para porta, rack e mesa de centro.",
      "Conforto e durabilidade moram no que a ficha declara: construção do assento, espuma, molas quando houver, estrutura e mecanismo. Se o anúncio não declara esses itens, não dá para prometer que um modelo dura mais que outro só pelo visual. Leia avaliações recentes procurando relatos de afundamento, folga no retrátil, costura e entrega, e trate nota de marketplace como relato de comprador, não como teste nosso.",
      "O erro mais caro é o sofá não passar na porta, no corredor ou no elevador. Confira medidas da peça e, quando declaradas, das partes e da embalagem; pé removível só ajuda se o anúncio disser que remove. Com a medida da sala e do caminho de entrega na mão, use a grade abaixo para comparar formato e tamanho e abra os guias do cluster antes de fechar. Preço, frete, prazo e parcelamento mudam: confira no anúncio atual.",
    ],
    bullets: [
      "Marque no chão a medida com o assento aberto e a circulação que sobra.",
      "Confira o lado da chaise e a folga atrás do reclinável antes de escolher.",
      "Espuma, molas e estrutura só comparam se estiverem declarados na ficha.",
      "Meça porta, corredor e elevador: sofá que não entra é o erro mais comum.",
    ],
    guides: [
      { href: "/guias/sofa-retratil-sala-pequena", label: "Sofá retrátil para sala pequena" },
      { href: "/guia/sofa-retratil-vale-a-pena", label: "Sofá retrátil vale a pena?" },
      { href: "/categoria/paineis", label: "Painéis e racks para TV" },
      { href: "/loja-de-moveis-marilia", label: "Loja de móveis em Marília" },
    ],
  },
  cozinhas: {
    heading: "Como escolher cozinha compacta ou modulada: parede, água e o que está incluso",
    paragraphs: [
      "Cozinha compacta ou modulada acerta quando fecha com a parede real da sua casa. Meça a parede em três alturas, anote onde ficam ponto de água, esgoto, tomadas e a posição de geladeira e fogão, e só depois compare conjuntos. Parede fora de esquadro faz módulo encostar em cima e abrir fresta embaixo; módulo de pia desalinhado com o ponto hidráulico vira adaptação de mangueira que ninguém quer ver todo dia.",
      "O segundo ponto é o que está incluso no preço. Foto de cozinha completa nem sempre significa tampo, cuba, válvula e ferragens no pacote. Some o conjunto inteiro, incluindo frete e montagem quando forem à parte, antes de dizer que um modelo é mais barato que outro. Em cozinha, umidade manda: borda mal vedada perto da pia e móvel encostado no piso molhado encurtam a vida de MDF e de MDP do mesmo jeito.",
      "Compacta resolve parede curta com menos peças; modulada permite montar por etapas, trocar um módulo depois e ajustar melhor a combinação, desde que as medidas fechem com folga para abrir portas e gavetas sem bater em eletrodoméstico ou parede lateral. Use a grade abaixo para comparar formato e tamanho e leia os guias do cluster para decidir material e custo total. Preço, frete, prazo e itens inclusos valem no anúncio atual.",
    ],
    bullets: [
      "Meça a parede em três alturas e marque água, esgoto e tomadas.",
      "Confira se tampo, cuba e ferragens estão inclusos ou são à parte.",
      "Some módulos, frete e montagem para comparar o custo total.",
      "Borda vedada e pés que afastam do piso protegem contra umidade.",
    ],
    guides: [
      { href: "/guia/melhores-cozinhas-moduladas-baratas", label: "Cozinhas moduladas baratas" },
      { href: "/guia/moveis-cozinha-pequena", label: "Móveis para cozinha pequena" },
      { href: "/guia/mdf-vs-mdp-diferenca", label: "MDF ou MDP na cozinha" },
      { href: "/guia/moveis-planejados-vs-modulados", label: "Planejados ou modulados?" },
    ],
  },
};

// Hubs de ambiente agregam as subcategorias: acessíveis, mas fora do índice
// para não competir com as categorias específicas. Eletrodomésticos é o
// único hub do tema e permanece indexável.
const NOINDEX_HUBS = ["quarto", "sala", "cozinha", "escritorio", "cantinho-que-toda-mulher-merece", "gamer"];

// O que o montador confere, por categoria (orientação geral de ofício).
const MONTADOR_CHECKS: Record<string, string[]> = {
  "guarda-roupas": [
    "Profundidade útil para cabides e espaço para abrir portas sem bater na cama.",
    "Espessura das chapas, tipo de corrediça das gavetas e qualidade das dobradiças.",
    "Fixação na parede e nivelamento: guarda-roupa alto fora de nível entorta portas.",
    "Medida da caixa maior no caminho de entrega: escada, elevador e porta do quarto.",
  ],
  sofas: [
    "Medida com o assento retrátil aberto e espaço de circulação que sobra na sala.",
    "Densidade da espuma, presença de molas e estrutura: é o que define a durabilidade.",
    "Folga do mecanismo retrátil/reclinável relatada nas avaliações de compradores.",
    "Largura da porta e do corredor para o sofá entrar sem desmontar o que não desmonta.",
  ],
  cozinhas: [
    "Esquadro da parede e posição de ponto de água, esgoto e tomadas em relação aos módulos.",
    "Se tampo, cuba e ferragens estão inclusos ou são vendidos à parte.",
    "Vedação das bordas e pés reguláveis: umidade é o maior inimigo do móvel de cozinha.",
    "Abertura de portas e gavetas sem bater em geladeira, fogão ou parede lateral.",
  ],
  paineis: [
    "Tipo de parede e bucha adequada: painel com TV exige fixação sólida.",
    "Altura de instalação em relação ao sofá e passagem dos cabos por trás do painel.",
    "Peso suportado declarado versus peso real da TV e dos equipamentos.",
    "Nível perfeito na marcação: painel torto aparece de qualquer ângulo da sala.",
  ],
  quartos: [
    "Circulação ao redor da cama e abertura de portas e gavetas sem conflito.",
    "Medidas do conjunto completo, não de cada peça isolada.",
    "Fixação de peças altas na parede e nivelamento no piso.",
  ],
  mesas: [
    "Espaço para afastar as cadeiras e circular ao redor da mesa posta.",
    "Firmeza da base e travamento do tampo: mesa que balança cansa no uso diário.",
    "Material do tampo e resistência a calor e umidade conforme o uso.",
  ],
  "home-office": [
    "Relação entre altura da mesa, regulagem da cadeira e posição da tela.",
    "Firmeza do tampo ao digitar e passagem organizada dos cabos.",
    "Rodízio da cadeira adequado ao piso para não riscar.",
  ],
  comodas: [
    "Corrediça das gavetas: telescópica abre por inteiro e aguenta mais peso.",
    "Fixação na parede em cômoda alta ou em casa com criança.",
    "Profundidade útil da gaveta para o que você realmente guarda.",
  ],
  cabeceiras: [
    "Compatibilidade da medida com o padrão da cama box (casal, queen, king).",
    "Tipo de fixação: na parede ou na base, e o estado da parede.",
    "Altura final em relação ao colchão e aos travesseiros.",
  ],
  penteadeiras: [
    "Altura da bancada em relação à banqueta e espaço para as pernas.",
    "Iluminação do espelho e ponto de tomada próximo para secador e escova.",
    "Fixação de modelos suspensos em parede sólida.",
  ],
  poltronas: [
    "Profundidade do assento e apoio das costas para o seu tempo de uso.",
    "Estrutura e densidade da espuma: poltrona decorativa não é poltrona de leitura.",
    "Medida da porta para a peça entrar montada.",
  ],
  cadeiras: [
    "Regulagem de altura, apoio lombar e capacidade de peso declarada.",
    "Rodízio adequado ao piso e firmeza da base.",
  ],
  gamer: [
    "Capacidade de peso, reclinação e qualidade do mecanismo da cadeira.",
    "Profundidade do tampo para monitor, teclado e apoio dos braços.",
    "Passagem de cabos e firmeza da mesa em uso intenso.",
  ],
};

const GENERIC_CHECKS = [
  "Medidas do móvel e do ambiente, incluindo o caminho de entrega até o cômodo.",
  "Material, espessura das chapas e qualidade das ferragens declaradas no anúncio.",
  "Avaliações recentes de compradores, principalmente as que citam montagem e acabamento.",
  "O que está incluso no preço: frete, montagem e acessórios mostrados na foto.",
];

function categoryFaq(label: string, slug: string) {
  const checks = MONTADOR_CHECKS[slug] ?? GENERIC_CHECKS;
  return [
    {
      question: `Como escolher ${label.toLowerCase()} sem errar na medida?`,
      answer: `Meça o ambiente e o caminho de entrega antes de olhar modelos. ${checks[0]} Confira as medidas completas no anúncio, não só largura e altura da foto.`,
    },
    {
      question: "A montagem está inclusa no preço?",
      answer:
        "Depende do anúncio: em marketplaces, o comum é o preço ser só do móvel, com montagem contratada à parte. Confira na descrição e some frete e montagem para comparar o custo total entre lojas.",
    },
    {
      question: "O preço mostrado nesta página é o preço final?",
      answer:
        "Não necessariamente. O preço de referência vem do catálogo e pode mudar com promoções, frete e condições do vendedor. Confirme o valor atual no anúncio antes de finalizar a compra.",
    },
  ];
}

interface Props {
  params: Promise<{ category: string }>;
}

// ============================================================
// FILTRO: slugs que são páginas estáticas, não categorias.
// Sem isto, o Next gera /categoria/moveis-para-estudantes.html
// que retorna 404 dentro da página (soft 404 com HTTP 200).
// ============================================================
const STATIC_PAGE_SLUGS = [
  "moveis-para-estudantes",
  "moveis-para-bebe",
  "moveis-gamer",
  // /categoria/gamer duplicava /moveis-gamer: redirect 301 em
  // public/_redirects e links internos apontando para a URL principal.
  "gamer",
];

export async function generateStaticParams() {
  return allCategorySlugs
    .filter((slug) => !STATIC_PAGE_SLUGS.includes(slug))
    .map((slug) => ({
      category: slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;

  const main = MAIN_CATEGORIES.find((c) => c.slug === slug);
  if (main) {
    const seo = CATEGORY_SEO[slug];
    return {
      title: seo?.title ?? `${main.label} em oferta selecionada`,
      robots: NOINDEX_HUBS.includes(slug) ? { index: false, follow: true } : undefined,
      description: seo?.description ?? `${main.label} selecionados com curadoria de quem montou móveis por 27 anos em Marília-SP. Compare medidas, materiais, avaliações e ofertas na Amazon, no Mercado Livre e na Shopee antes de comprar.`,
      alternates: { canonical: `${SITE.url}/categoria/${slug}` },
      openGraph: {
        title: seo?.title ?? `${main.label} em oferta selecionada`,
        description: seo?.description ?? `${main.label} com curadoria de montador: compare medidas, materiais e avaliações antes de abrir o anúncio.`,
        url: `${SITE.url}/categoria/${slug}`,
        type: "website",
        images: [
          {
            url: `${SITE.url}/banners/og-image.jpg`,
            width: 1200,
            height: 630,
            alt: `${main.label} em oferta - Loja de Móveis Marília`,
          },
        ],
      },
    };
  }

  const sub = SUB_CATEGORIES.find((c) => c.slug === slug);
  if (sub) {
    const parent = MAIN_CATEGORIES.find((c) => c.slug === sub.parent);
    const parentLabel = parent ? parent.label : "";
    const seo = CATEGORY_SEO[slug];
    return {
      title: seo?.title ?? `${sub.label} em oferta selecionada`,
      robots: THIN_CATEGORIES.includes(slug as (typeof THIN_CATEGORIES)[number])
        ? { index: false, follow: true }
        : undefined,
      description: seo?.description ?? `${sub.label} para ${parentLabel.toLowerCase()} selecionados com curadoria de quem montou móveis por 27 anos em Marília-SP. Compare medidas, materiais, avaliações e ofertas antes de comprar.`,
      alternates: { canonical: `${SITE.url}/categoria/${slug}` },
      openGraph: {
        title: seo?.title ?? `${sub.label} em oferta selecionada`,
        description: seo?.description ?? `${sub.label} com curadoria de montador: compare medidas, materiais e avaliações antes de abrir o anúncio.`,
        url: `${SITE.url}/categoria/${slug}`,
        type: "website",
        images: [
          {
            url: `${SITE.url}/banners/og-image.jpg`,
            width: 1200,
            height: 630,
            alt: `${sub.label} em oferta - Loja de Móveis Marília`,
          },
        ],
      },
    };
  }

  return {
    title: "Categoria em Oferta",
    description: "Compare móveis e eletrodomésticos da Amazon, do Mercado Livre e da Shopee antes de comprar.",
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;

  const main = MAIN_CATEGORIES.find((c) => c.slug === slug);
  const sub = SUB_CATEGORIES.find((c) => c.slug === slug);

  if (!main && !sub) {
    notFound();
  }

  let label = "";
  let items: Product[] = [];

  if (main) {
    label = main.label;
    const categorySlugs = [
      main.slug,
      ...SUB_CATEGORIES
        .filter((category) => category.parent === main.slug)
        .map((category) => category.slug),
    ];
    items = products.filter((p) => {
      const productCategories = [
        p.category,
        p.mainCategory,
        ...(p.categories ?? []),
      ].filter(Boolean);

      return categorySlugs.some((category) =>
        productCategories.includes(category as ProductCategory),
      );
    });
  } else if (sub) {
    label = sub.label;
    items = products.filter((p) => {
      const productCategories = [
        p.category,
        p.mainCategory,
        ...(p.categories ?? []),
      ].filter(Boolean);

      return productCategories.includes(sub.slug as ProductCategory);
    });
  }

  if (items.length === 0) {
    notFound();
  }

  const path = `/categoria/${slug}`;
  const parent = sub ? MAIN_CATEGORIES.find((c) => c.slug === sub.parent) : null;

  // Breadcrumb com suporte a subcategoria
  const breadcrumbItems = sub && parent
    ? [
        { position: 1, name: "Início", item: SITE.url },
        { position: 2, name: parent.label, item: `${SITE.url}/categoria/${parent.slug}` },
        { position: 3, name: label, item: `${SITE.url}${path}` },
      ]
    : [
        { position: 1, name: "Início", item: SITE.url },
        { position: 2, name: label, item: `${SITE.url}${path}` },
      ];

  const faqItems = [...(CATEGORY_FAQ_EXTRA[slug] ?? []), ...categoryFaq(label, slug)];
  const decision = CATEGORY_SEO[slug];
  const checks = MONTADOR_CHECKS[slug] ?? GENERIC_CHECKS;
  const tableItems = [...items]
    .sort(
      (a, b) =>
        (b.rating || 0) * Math.log10((b.reviews || 0) + 10) -
        (a.rating || 0) * Math.log10((a.reviews || 0) + 10),
    )
    .slice(0, 8);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE.url}${path}/#webpage`,
      name: decision?.title ?? `${label} em oferta selecionada`,
      url: `${SITE.url}${path}`,
      description: decision?.description ?? `${label} selecionados com curadoria de montador em Marília-SP.`,
      numberOfItems: items.length,
      ...(PILLAR_CONTENT[slug]
        ? {
            author: { "@type": "Person", "@id": `${SITE.url}/sobre/#person`, name: "Francisco Carlos Santana" },
            dateModified: "2027-01-01",
          }
        : {}),
      isPartOf: { "@id": `${SITE.url}/#website` },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${SITE.url}${path}/#itemlist`,
      name: `Comparativo rápido: ${label}`,
      numberOfItems: tableItems.length,
      itemListElement: tableItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${SITE.url}/produto/${item.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE.url}${path}/#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems.map((b) => ({
        "@type": "ListItem",
        position: b.position,
        name: b.name,
        item: b.item,
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="marketplace-shell py-8 sm:py-12">
        <div className="site-container">
        <nav aria-label="Trilha de navegação" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6f7c86]">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="transition-colors hover:text-[#b84b34]">Início</Link></li>
            <li aria-hidden="true">/</li>
            {sub && parent && (
              <>
                <li>
                  <Link href={`/categoria/${parent.slug}`} className="transition-colors hover:text-[#b84b34]">
                    {parent.label}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
              </>
            )}
            <li className="font-extrabold text-[#17212b]" aria-current="page">{label}</li>
          </ol>
        </nav>

        <header className="mt-8 max-w-3xl">
          <p className="eyebrow mb-3">Curadoria por ambiente</p>
          <h1 className="section-title">
            {label} em oferta
          </h1>
          <p className="section-copy mt-4 max-w-2xl">
            {decision?.intro ?? `${items.length} ${items.length === 1 ? "produto selecionado" : "produtos selecionados"}. Compare medidas, avaliações, materiais e condições atuais antes de abrir o anúncio.`}
          </p>
          {decision && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <p className="rounded-2xl border border-[#cfe3d8] bg-[#eef7f2] p-4 text-sm leading-relaxed text-[#27473a]"><strong>Para quem é:</strong> {decision.fits}</p>
              <p className="rounded-2xl border border-[#ecd9cf] bg-[#fdf3ec] p-4 text-sm leading-relaxed text-[#5b3a2a]"><strong>Para quem não é:</strong> {decision.notFits}</p>
            </div>
          )}
          <p className="mt-4 text-sm text-[#6f7c86]">
            {items.length} {items.length === 1 ? "produto selecionado" : "produtos selecionados"} na curadoria.{" "}
            <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Olá! Vim pelo site e quero ajuda para escolher ${label.toLowerCase()}.`)}`} target="_blank" rel="noopener noreferrer" className="font-extrabold text-[#b84b34] hover:underline">
              Dúvida na escolha? Chame no WhatsApp →
            </a>
          </p>
          {CATEGORY_GUIDE[slug] && (
            <p className="mt-4 text-sm text-[#6f7c86]">
              Antes de escolher, leia o guia do montador:{" "}
              <Link href={CATEGORY_GUIDE[slug].href} className="font-extrabold text-[#b84b34] hover:underline">
                {CATEGORY_GUIDE[slug].label} →
              </Link>
            </p>
          )}

          {slug === "geladeiras" && (
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/geladeiras-brastemp"
                className="rounded-full bg-[#241E19] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#A08055]"
              >
                Ver seleção Brastemp
              </Link>
              <Link
                href="/como-avaliamos-os-produtos"
                className="rounded-full border border-[#D9CFC3] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#51483F] transition hover:border-[#A08055]"
              >
                Como avaliamos
              </Link>
            </div>
          )}
        </header>

        {COMMERCIAL_QUESTIONS[slug] && (
          <CommercialQuestions
            title={`Perguntas de quem compra ${label.toLowerCase()} em Marília`}
            items={COMMERCIAL_QUESTIONS[slug]}
            whatsappText={`Olá! Vim pelo site e quero ajuda para escolher ${label.toLowerCase()} em Marília.`}
          />
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          {main && (
            <>
              {SUB_CATEGORIES.filter((s) => s.parent === main.slug && !THIN_CATEGORIES.includes(s.slug as (typeof THIN_CATEGORIES)[number])).map((s) => (
                <Link
                  key={s.slug}
                  href={s.slug === "gamer" ? "/moveis-gamer" : `/categoria/${s.slug}`}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition-colors ${
                    s.slug === slug
                      ? "bg-[#e66f51] text-white"
                      : "border border-[#e5eaed] bg-white text-[#34414d] hover:border-[#e66f51]"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </>
          )}
          {sub && parent && (
            <>
              <Link
                href={`/categoria/${parent.slug}`}
                className="rounded-full border border-[#e5eaed] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-[#34414d] hover:border-[#e66f51]"
              >
                Ver todos em {parent.label}
              </Link>
              {SUB_CATEGORIES.filter((s) => s.parent === parent.slug && !THIN_CATEGORIES.includes(s.slug as (typeof THIN_CATEGORIES)[number])).map((s) => (
                <Link
                  key={s.slug}
                  href={s.slug === "gamer" ? "/moveis-gamer" : `/categoria/${s.slug}`}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition-colors ${
                    s.slug === slug
                      ? "bg-[#e66f51] text-white"
                      : "border border-[#e5eaed] bg-white text-[#34414d] hover:border-[#e66f51]"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </>
          )}
        </div>

        {PILLAR_CONTENT[slug] && (
          <section className="mt-10 rounded-[2rem] border border-[#eadbc9] bg-white p-6 sm:p-9" aria-labelledby="pilar-title">
            <p className="eyebrow">Guia da categoria</p>
            <h2 id="pilar-title" className="section-title mt-3">{PILLAR_CONTENT[slug].heading}</h2>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#8a7a68]">
              Por Francisco Carlos Santana, 27 anos de experiência montando móveis · Atualizado em 1º de janeiro de 2027
            </p>
            <div className="mt-5 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
              <div className="space-y-4 text-sm leading-relaxed text-[#51483f] sm:text-base">
                {PILLAR_CONTENT[slug].paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#17212b]">Checklist rápido</h3>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#5b4a3a]">
                  {PILLAR_CONTENT[slug].bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span aria-hidden="true" className="font-extrabold text-[#b84b34]">✓</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wide text-[#17212b]">Guias deste tema</h3>
                <nav aria-label="Guias relacionados à categoria" className="mt-3 flex flex-wrap gap-2">
                  {PILLAR_CONTENT[slug].guides.map((guide) => (
                    <Link key={guide.href} href={guide.href} className="inline-flex min-h-11 items-center rounded-full border border-[#e5eaed] bg-white px-4 text-sm font-semibold text-[#34414d] transition hover:border-[#e66f51]">
                      {guide.label}
                    </Link>
                  ))}
                </nav>
                <p className="mt-5 text-xs leading-relaxed text-[#8a7a68]">
                  Curadoria de afiliado: alguns links podem gerar comissão, sem custo adicional para você. Preço, frete, prazo e estoque confira no anúncio atual.
                </p>
              </div>
            </div>
          </section>
        )}

        <div className="mt-10">
          <ProductGrid products={items} />
        </div>

        <section className="mt-14" aria-labelledby="comparativo-title">
          <h2 id="comparativo-title" className="section-title">
            Comparativo rápido: {label.toLowerCase()} do catálogo
          </h2>
          <p className="section-copy mt-3 max-w-2xl">
            Dados reais do catálogo da curadoria: nota e avaliações do marketplace e preço de referência registrado. Preço e condições mudam — confirme no anúncio atual.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e5eaed] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5eaed] text-xs uppercase tracking-wide text-[#6f7c86]">
                  <th className="px-4 py-3 font-extrabold">Produto</th>
                  <th className="px-4 py-3 font-extrabold">Marca</th>
                  <th className="px-4 py-3 font-extrabold">Nota (avaliações)</th>
                  <th className="px-4 py-3 font-extrabold">Preço de referência</th>
                  <th className="px-4 py-3 font-extrabold">Loja</th>
                </tr>
              </thead>
              <tbody>
                {tableItems.map((item) => (
                  <tr key={item.id} className="border-b border-[#f0f3f5] last:border-0">
                    <td className="px-4 py-3 font-semibold text-[#17212b]">
                      <Link href={`/produto/${item.slug}`} className="hover:text-[#b84b34] hover:underline">
                        {item.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-[#6f7c86]">{item.marca || "—"}</td>
                    <td className="px-4 py-3 text-[#6f7c86]">
                      {item.rating ? `${item.rating.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} (${(item.reviews || 0).toLocaleString("pt-BR")})` : "sem avaliação"}
                    </td>
                    <td className="px-4 py-3 text-[#6f7c86]">{item.price ? formatBRL(item.price) : "—"}</td>
                    <td className="px-4 py-3 text-[#6f7c86]">{item.platform || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 grid gap-8 lg:grid-cols-2" aria-labelledby="montador-title">
          <div className="rounded-[2rem] border border-[#eadbc9] bg-[#f6eee4] p-6 sm:p-9">
            <p className="eyebrow">Olhar de quem monta</p>
            <h2 id="montador-title" className="section-title mt-3">
              O que o montador confere em {label.toLowerCase()}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5b4a3a]">
              {checks.map((check) => (
                <li key={check} className="flex gap-2">
                  <span aria-hidden="true" className="font-extrabold text-[#b84b34]">✓</span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-[#8a7a68]">
              Critérios de Francisco Carlos Santana, que montou móveis por 27 anos em Marília-SP e hoje faz a curadoria deste site e indica montadores parceiros.{" "}
              <Link href="/montadores/marilia" className="font-extrabold text-[#b84b34] hover:underline">
                Precisa de montagem em Marília?
              </Link>
            </p>
          </div>
          <div>
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 className="section-title mt-3">Antes de comprar {label.toLowerCase()}</h2>
            <div className="faq-list mt-6">
              {faqItems.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="dark-panel mt-14 p-6 sm:p-9">
          <p className="eyebrow !text-[#ffb39e]">Compra mais informada</p>
          <h2 className="mt-3 text-2xl sm:text-3xl">
            Antes de comprar, confira os detalhes que mudam a escolha
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/70">
            Preço, estoque, frete, prazo, voltagem e condições de pagamento podem mudar no marketplace. Use as informações desta página para comparar e confirme os dados no anúncio atual antes de finalizar. Alguns links podem gerar comissão, sem custo adicional para você.
          </p>
          <Link
            href="/como-avaliamos-os-produtos"
            className="mt-5 inline-block text-sm font-extrabold text-white underline-offset-4 hover:underline"
          >
            Conheça os critérios da curadoria →
          </Link>
          <nav aria-label="Continue sua escolha" className="mt-6 flex flex-wrap gap-2">
            {[["Sofás em oferta","/categoria/sofas"],["Guarda-roupas em oferta","/categoria/guarda-roupas"],["Cozinhas em oferta","/categoria/cozinhas"],["Móveis da Shopee valem a pena?","/guia/moveis-shopee-sao-bons"],["Mesas de jantar em oferta","/categoria/mesas"],["Eletrodomésticos em oferta","/categoria/eletrodomesticos"],["Móveis baratos","/moveis-baratos"],["Loja de móveis em Marília","/loja-de-moveis-marilia"]].filter(([,href])=>href!==`/categoria/${slug}`).map(([label,href])=>(
              <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 text-sm font-semibold text-white transition hover:bg-white/10">{label}</Link>
            ))}
          </nav>
        </section>
        </div>
      </main>
    </>
  );
}
