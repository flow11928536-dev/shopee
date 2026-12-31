import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, '../public');

// ============================================================
// TIMESTAMP ÚNICO POR EXECUÇÃO
// ============================================================
// Antes: `new Date()` era chamado ~8 vezes espalhadas pelo arquivo,
// cada uma podendo (em builds muito raros, virada de segundo/dia)
// retornar valores ligeiramente diferentes. Agora é uma fonte única.
const NOW = new Date();
const NOW_ISO = NOW.toISOString();
const TODAY = NOW_ISO.split('T')[0];

// ============================================================
// HELPERS DE URL
// ============================================================
function categoryUrl(base, slug) {
  return `${base}/categoria/${slug}`;
}
function guideUrl(base, slug) {
  return `${base}/guia/${slug}`;
}
function pageUrl(base, slug) {
  return `${base}/${slug}`;
}
function productUrl(base, slug) {
  return `${base}/produto/${slug}`;
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeText(value) {
  if (!value) return '';
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(value) {
  const text = normalizeText(value);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

// ============================================================
// REGEX COMPILADOS UMA ÚNICA VEZ (escopo de módulo)
// ============================================================
// Antes: cada regex literal (/\b(...)\b/gi) era recriado a cada
// chamada de extractEntities, para CADA produto e CADA guia. Com
// centenas de produtos isso é recompilar a mesma expressão centenas
// de vezes à toa. Regex literais em JS já usam flag `g`, que mantém
// estado (lastIndex) entre usos do MESMO objeto — por isso usamos
// `.match()` (que reseta lastIndex internamente) em vez de `.exec()`
// em loop, evitando bugs de estado compartilhado.
const RX = {
  material:
    /\b(MDF|MDP|madeira|aço|ferro|vidro|tecidos?|couro|suede|veludo|linho|bouclé|alumínio|plástico|resina|temperado|laminado|melamina)\b/gi,
  environment:
    /\b(sala|quarto|cozinha|banheiro|varanda|jardim|área externa|home office|escritório|estudo|quarto de bebê|quarto de casal|suite|lavabo|despensa)\b/gi,
  type: /\b(sofá?|guarda-roupa|cozinha|mesa|cadeira|painel|rack|cama|escrivaninha|estante|armário|balcão|cômoda|aparador|buffet|esqueleto|nicho|prateleira|divan|chaise|pufe|ottoma|bancada|balança|cesto|carrinho)\b/gi,
  // FIX: "marfiv" era um typo — nunca batia com "marfim" real nos guias.
  color:
    /\b(preto|branco|cinza|marrom|bege|creme|marfim|âmbar|noz|cerejeira|pinho|mogno|azul|verde|vermelho|amarelo|rosa|roxo|dourado|prata|metalizado)\b/gi,
  style:
    /\b(minimalista|moderno|contemporâneo|rústico|industrial|scandinavo|clássico|vintage|art decó|mid century|boho|provençal|colonial|neo clássico)\b/gi,
  benefit:
    /\b(confortável|durável|resistente|fácil de montar|ecológico|sustentável|antibacteriano|impermeável|resistente à água|isolante|acústico|ergonômico|ajustável|reclinável|giratório|com rodas|com iluminação|com tomadas|com USB)\b/gi,
  problem:
    /\b(para apartamento pequeno|para espaços compactos|economia de espaço|multifuncional|versátil|personalizável|sob medida|fácil limpeza|montagem simples)\b/gi,
};

// ============================================================
// EXTRAÇÃO DE ENTIDADES (single-pass, sem duplicar código
// produtos vs. guias como no original)
// ============================================================
function collectMatches(text, sets) {
  if (!text) return;
  const lower = text; // regex já usa flag `i`, não precisamos lowercase antes
  let m;
  if ((m = lower.match(RX.material))) m.forEach((v) => sets.materials.add(v.toLowerCase()));
  if ((m = lower.match(RX.environment))) m.forEach((v) => sets.environments.add(v.toLowerCase()));
  if ((m = lower.match(RX.type))) m.forEach((v) => sets.types.add(v.toLowerCase()));
  if ((m = lower.match(RX.color))) m.forEach((v) => sets.colors.add(v.toLowerCase()));
  if ((m = lower.match(RX.style))) m.forEach((v) => sets.styles.add(v.toLowerCase()));
  if ((m = lower.match(RX.benefit))) m.forEach((v) => sets.benefits.add(v.toLowerCase()));
  if ((m = lower.match(RX.problem))) m.forEach((v) => sets.problems.add(v.toLowerCase()));
}

function extractEntities(products, guides) {
  const sets = {
    materials: new Set(),
    environments: new Set(),
    types: new Set(),
    brands: new Set(),
    platforms: new Set(),
    colors: new Set(),
    styles: new Set(),
    benefits: new Set(),
    problems: new Set(),
    priceRanges: new Set(),
    targetAudiences: new Set(),
    sizes: new Set(),
    functionalities: new Set(),
  };

  // Mapa categoria -> faixas de preço reais, usado depois para
  // gerar FAQ dinâmico em vez de texto genérico repetido.
  const priceByCategory = new Map();

  for (const p of products) {
    if (p.marca) sets.brands.add(p.marca);
    if (p.platform) sets.platforms.add(p.platform);
    if (p.precoMin && p.precoMax) {
      sets.priceRanges.add(`${p.precoMin}-${p.precoMax}`);
      const cat = p.category || p.mainCategory;
      if (cat) {
        if (!priceByCategory.has(cat)) priceByCategory.set(cat, { min: Infinity, max: -Infinity });
        const range = priceByCategory.get(cat);
        range.min = Math.min(range.min, p.precoMin);
        range.max = Math.max(range.max, p.precoMax);
      }
    }
    if (p.publico) sets.targetAudiences.add(p.publico);
    if (p.tamanho) sets.sizes.add(p.tamanho);
    if (p.funcionalidade) sets.functionalities.add(p.funcionalidade);

    const text = `${p.descricao || ''} ${p.seoTitle || ''} ${p.seoDescription || ''} ${p.keywords || ''}`;
    collectMatches(text, sets);
  }

  for (const g of guides) {
    const text = `${g.h1 || ''} ${g.keyword || ''} ${g.seoDescription || ''} ${g.intro || ''} ${g.content || ''}`;
    collectMatches(text, sets);
  }

  const toArray = (set) => [...set].filter(Boolean);

  return {
    entities: {
      materials: toArray(sets.materials),
      environments: toArray(sets.environments),
      types: toArray(sets.types),
      brands: toArray(sets.brands),
      platforms: toArray(sets.platforms),
      colors: toArray(sets.colors),
      styles: toArray(sets.styles),
      benefits: toArray(sets.benefits),
      problems: toArray(sets.problems),
      priceRanges: toArray(sets.priceRanges),
      targetAudiences: toArray(sets.targetAudiences),
      sizes: toArray(sets.sizes),
      functionalities: toArray(sets.functionalities),
    },
    priceByCategory,
  };
}

// ============================================================
// ÍNDICE categoria -> guias, CALCULADO UMA ÚNICA VEZ
// ============================================================
// Antes: `guides.filter(g => g.keyword?.includes(cat.slug) || ...)`
// era repetido dentro de generateSearchIntents, generateContentClusters,
// generateContentOpportunities, generateAINavigation e generateLlmsTxt —
// ou seja, o mesmo filtro O(guides) rodava até 5x por categoria.
// Agora fazemos isso uma vez e todo o resto consulta o Map.
function buildCategoryGuideIndex(categories, guides) {
  const index = new Map();
  for (const cat of categories) {
    const label = cat.label.toLowerCase();
    const related = guides.filter(
      (g) => g.keyword?.includes(cat.slug) || g.h1?.toLowerCase().includes(label),
    );
    index.set(cat.slug, related);
  }
  return index;
}

// ============================================================
// SEARCH INTENTS
// ============================================================
function generateSearchIntents(categories, guides, catGuideIndex) {
  const intents = [];

  for (const cat of categories) {
    intents.push({
      category: cat.slug,
      label: cat.label,
      searchTerms: [
        `comprar ${cat.label}`,
        `melhor ${cat.label}`,
        `${cat.label} barato`,
        `${cat.label} preço`,
        `como escolher ${cat.label}`,
        `dicas de ${cat.label}`,
        `${cat.label} para apartamento pequeno`,
        `${cat.label} sob medida`,
        `o que é ${cat.label}`,
        `qual o melhor ${cat.label}`,
      ],
      relatedGuides: catGuideIndex.get(cat.slug).map((g) => g.slug),
    });
  }

  for (const guide of guides) {
    if (!guide.h1) continue;
    const cleanTitle = guide.h1
      .toLowerCase()
      .replace(/guia|o que é|como escolher|dicas|tutorial|passo a passo/i, '')
      .trim();
    if (!cleanTitle) continue;
    intents.push({
      category: 'guide',
      label: guide.h1,
      searchTerms: [
        guide.h1,
        `o que é ${cleanTitle}`,
        `como fazer ${cleanTitle}`,
        `dicas sobre ${cleanTitle}`,
        `tutorial ${cleanTitle}`,
        `${cleanTitle} passo a passo`,
      ],
      relatedGuides: [guide.slug],
    });
  }

  return intents;
}

// ============================================================
// CONTENT CLUSTERS
// ============================================================
function generateContentClusters(categories, catGuideIndex) {
  return categories.map((cat) => {
    const related = catGuideIndex.get(cat.slug);
    return {
      category: cat.slug,
      label: cat.label,
      guides: related.map((g) => g.slug),
      guideTitles: related.map((g) => g.h1),
      count: related.length,
      depth: related.length > 0 ? 'médio' : 'baixo',
    };
  });
}

// ============================================================
// OPORTUNIDADES DE CONTEÚDO
// ============================================================
function generateContentOpportunities(categories, catGuideIndex, products) {
  const opportunities = [];

  // Índice categoria -> quantidade de produtos, calculado uma vez
  const productCountByCategory = new Map();
  for (const p of products) {
    const cats = [p.category, p.mainCategory].filter(Boolean);
    for (const c of cats) {
      productCountByCategory.set(c, (productCountByCategory.get(c) || 0) + 1);
    }
  }

  for (const cat of categories) {
    const relatedGuides = catGuideIndex.get(cat.slug);
    const relatedProductCount = productCountByCategory.get(cat.slug) || 0;

    if (relatedGuides.length === 0 && relatedProductCount > 0) {
      opportunities.push({
        type: 'missing-guide',
        category: cat.slug,
        label: cat.label,
        gap: 'Sem guias',
        impact: 'alto',
        suggestion: `Criar guia definitivo sobre '${cat.label}' abordando tipos, materiais, preços e dicas de compra`,
        estimatedEffort: 'médio',
        priority: 'alta',
      });
    } else if (relatedGuides.length < 3 && relatedProductCount > 5) {
      opportunities.push({
        type: 'thin-content',
        category: cat.slug,
        label: cat.label,
        gap: `Poucos guias (apenas ${relatedGuides.length})`,
        impact: 'médio',
        suggestion: `Expandir conteúdo com guias específicos como '${cat.label} para ambientes pequenos' ou 'Guia de manutenção de ${cat.label}'`,
        estimatedEffort: 'baixo',
        priority: 'média',
      });
    }
  }

  const materials = ['MDF', 'MDP', 'madeira maciça', 'vidro temperado', 'aço inox', 'alumínio', 'couro sintético', 'linho'];
  for (const mat of materials) {
    const matLower = mat.toLowerCase();
    const found = Array.from(catGuideIndex.values())
      .flat()
      .some(
        (g) =>
          g.h1?.toLowerCase().includes(matLower) ||
          g.keyword?.toLowerCase().includes(matLower) ||
          (g.content || '').toLowerCase().includes(matLower),
      );
    if (!found) {
      opportunities.push({
        type: 'material-gap',
        material: mat,
        gap: 'Material não coberto em guias',
        impact: 'médio',
        suggestion: `Criar guia sobre 'Vantagens e desvantagens do ${mat} em móveis' ou '${mat} vs outros materiais: comparação completa'`,
        estimatedEffort: 'médio',
        priority: 'média',
      });
    }
  }

  return opportunities;
}

// ============================================================
// KNOWLEDGE GRAPH
// ============================================================
function buildKnowledgeGraph(categories, guides, products, entities, catGuideIndex) {
  // Índice produto -> tipos mencionados, evita re-varrer `products`
  // para cada guia dentro de guideToProduct (era O(guides * products)).
  const typeToProductSlugs = new Map();
  for (const p of products) {
    const name = (p.name || '').toLowerCase();
    for (const t of entities.types) {
      if (name.includes(t)) {
        if (!typeToProductSlugs.has(t)) typeToProductSlugs.set(t, []);
        typeToProductSlugs.get(t).push(p.slug);
      }
    }
  }

  return {
    entities: {
      categories: categories.map((c) => ({ ...c, type: 'Category', description: c.description || `Categoria de ${c.label}` })),
      guides: guides.map((g) => ({ ...g, type: 'Guide', description: g.description || `Guia sobre ${g.h1}` })),
      products: products.slice(0, 30).map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        category: p.category,
        mainCategory: p.mainCategory,
        brand: p.marca,
        price: p.precoMax || 0,
        type: 'Product',
      })),
      materials: entities.materials.map((m) => ({ name: m, type: 'Material' })),
      environments: entities.environments.map((e) => ({ name: e, type: 'Environment' })),
      brands: entities.brands.map((b) => ({ name: b, type: 'Brand' })),
      colors: entities.colors.map((c) => ({ name: c, type: 'Color' })),
      styles: entities.styles.map((s) => ({ name: s, type: 'Style' })),
      benefits: entities.benefits.map((b) => ({ name: b, type: 'Benefit' })),
    },
    relationships: {
      categoryToGuide: categories.map((c) => {
        const rel = catGuideIndex.get(c.slug);
        return { source: c.slug, target: rel.map((g) => g.slug), type: 'hasGuide', weight: rel.length };
      }),
      guideToProduct: guides.map((g) => {
        const productSlugs = new Set(g.bestSlugs || []);
        const text = `${g.h1 || ''} ${g.keyword || ''} ${g.content || ''}`.toLowerCase();
        for (const [type, slugs] of typeToProductSlugs) {
          if (text.includes(type)) slugs.forEach((s) => productSlugs.add(s));
        }
        return { source: g.slug, target: [...productSlugs].slice(0, 10), type: 'recommendsProduct', weight: 1 };
      }),
      categoryToMaterial: categories.map((c) => ({
        source: c.slug,
        target: entities.materials.filter((m) => c.label.toLowerCase().includes(m) || m.includes(c.label.toLowerCase())),
        type: 'usesMaterial',
        weight: 1,
      })),
      productToBrand: products.filter((p) => p.marca).map((p) => ({ source: p.slug, target: p.marca, type: 'madeBy', weight: 1 })),
      guideToBenefit: guides.map((g) => {
        const text = `${g.content || ''} ${g.h1 || ''} ${g.keyword || ''} ${g.seoDescription || ''} ${g.intro || ''}`.toLowerCase();
        const benefits = entities.benefits.filter((b) => text.includes(b));
        return { source: g.slug, target: benefits, type: 'highlightsBenefit', weight: benefits.length };
      }),
    },
  };
}

// ============================================================
// FAQ DINÂMICO (substitui o texto genérico repetido)
// ============================================================
// Antes: a mesma resposta ("Depende do seu orçamento e necessidades...")
// era usada, palavra por palavra, para todas as categorias — um padrão
// de conteúdo programático de baixo valor, fácil de mecanismos de
// qualidade (Google, motores de resposta de IA) deduplicarem ou
// ignorarem. Agora usamos dados reais (faixa de preço, materiais
// predominantes) quando disponíveis, com fallback genérico só se
// realmente não houver dado.
function buildCategoryFaq(cat, domain, priceByCategory, entities) {
  const range = priceByCategory.get(cat.slug);
  const priceLine = range
    ? `No ${domain}, ${cat.label.toLowerCase()} custam entre R$${Math.round(range.min)} e R$${Math.round(range.max)}, dependendo de material, tamanho e marca.`
    : `Depende do seu orçamento e necessidades — consulte nossos guias especializados para comparações detalhadas.`;

  const relevantMaterials = entities.materials
    .filter((m) => ['mdf', 'mdp', 'madeira', 'vidro', 'aço', 'tecido', 'suede', 'veludo', 'linho', 'couro'].includes(m))
    .slice(0, 3);
  const materialLine = relevantMaterials.length
    ? `Os materiais mais comuns são ${relevantMaterials.join(', ')}. A escolha depende do ambiente e do uso pretendido.`
    : `Considere o ambiente onde será usado, medidas disponíveis, material preferido e funcionalidades necessárias.`;

  return [
    { question: `Qual é o melhor ${cat.label} para comprar?`, answer: priceLine },
    {
      question: `Onde comprar ${cat.label} com bom preço?`,
      answer: `No ${domain} você encontra ofertas de ${cat.label.toLowerCase()} do Mercado Livre e da Shopee, com curadoria por preço e frete.`,
    },
    { question: `Como escolher o ${cat.label} ideal?`, answer: materialLine },
  ];
}

function generateAINavigation(categories, catGuideIndex, siteUrl, priceByCategory, entities) {
  const domain = siteUrl.split('//')[1];
  const navigation = {};

  for (const cat of categories) {
    const relatedGuides = catGuideIndex.get(cat.slug);
    navigation[cat.slug] = {
      category: cat.label,
      categoryUrl: categoryUrl(siteUrl, cat.slug),
      guides: relatedGuides.map((g) => ({
        title: g.h1,
        url: guideUrl(siteUrl, g.slug),
        description: g.description || `Guia sobre ${g.h1}`,
      })),
      faq: buildCategoryFaq(cat, domain, priceByCategory, entities),
      relatedTopics: relatedGuides.map((g) => g.h1),
    };
  }

  return navigation;
}

function generateGlobalFaq(site, categories, priceByCategory, entities) {
  const domain = site.url.replace(/^https?:\/\//, '');
  const faq = [
    {
      id: 'geral-1',
      question: 'Qual é a diferença entre MDF e MDP?',
      answer:
        'MDF é feito de fibras finas, superfície lisa ideal para pintura. MDP usa partículas maiores, mais econômico mas menos resistente à umidade.',
    },
    {
      id: 'geral-2',
      question: 'Como escolher móveis para apartamento pequeno?',
      answer:
        'Priorize peças multifuncionais, pés elevados, cores claras e materiais leves. Sofás-cama, mesas dobráveis e armários com portas de correr são ótimos.',
    },
  ];

  for (const cat of categories) {
    const [q1, , q3] = buildCategoryFaq(cat, domain, priceByCategory, entities);
    faq.push({ id: `cat-${cat.slug}-1`, question: `Qual é o melhor material para ${cat.label}?`, answer: q3.answer });
    faq.push({
      id: `cat-${cat.slug}-2`,
      question: `Onde encontrar ${cat.label} com bom custo-benefício?`,
      answer: `No ${site.name} você encontra opções filtradas por preço, comparando vendedores do Mercado Livre e Shopee. ${q1.answer}`,
    });
  }

  return faq;
}

// ============================================================
// llms.txt
// ============================================================
const ELETRO_SLUGS = new Set(['eletrodomesticos', 'geladeiras', 'microondas', 'liquidificadores', 'air-fryers', 'ar-condicionado']);

function generateLlmsTxt(site, categories, guides, catGuideIndex, priceByCategory, entities) {
  const siteUrl = String(site.url || '').replace(/\/+$/, '');

  const getGuideTitle = (guide) => normalizeText(guide.h1 || guide.title || guide.name || guide.slug || 'Guia de compra');

  const getGuideDescription = (guide) => {
    const content = normalizeText(guide.description || guide.excerpt || guide.summary || guide.content || '');
    return content ? content.slice(0, 300) : `Guia completo sobre ${getGuideTitle(guide)}`;
  };

  const getCategoryDescription = (category) => {
    const description = normalizeText(category.description);
    return description || `Veja ofertas de ${normalizeText(category.label)} e compare medidas, avaliações e condições antes de comprar.`;
  };

  const nav = generateAINavigation(categories, catGuideIndex, siteUrl, priceByCategory, entities);

  const lines = [
    `# ${normalizeText(site.name)}`,
    `> ${normalizeText(site.description)}`,
    '',
    '## Quem é',
    '- Responsável: Francisco Carlos Santana, montador de móveis em Marília-SP com 27 anos de experiência (ex-Casas Bahia e Ponto Frio).',
    `- Sobre o autor: ${siteUrl}/sobre`,
    `- Montagem de móveis em Marília e região: ${siteUrl}/montadores/marilia`,
    `- Como os produtos são avaliados: ${siteUrl}/como-avaliamos-os-produtos`,
    '- Modelo: portal independente de curadoria; a compra acontece no marketplace (Amazon, Mercado Livre ou Shopee). Alguns links são de afiliado e podem gerar comissão sem custo adicional para o comprador.',
    '- As notas exibidas são as notas dos marketplaces, sempre acompanhadas da quantidade de avaliações.',
    '',
    '## Especialidades',
    '- Montagem de móveis em Marília-SP e região',
    '- Guarda-roupas, cozinhas moduladas e painéis de TV',
    '- Sofás retráteis e reclináveis',
    '- Móveis planejados e modulados (MDF e MDP)',
    '- Home office e móveis para estudantes',
    '',
    '## Categorias de móveis',
    ...categories
      .filter((category) => !ELETRO_SLUGS.has(category.slug))
      .map((category) => `- [${normalizeText(category.label)}](${category.url || categoryUrl(siteUrl, category.slug)}): ${getCategoryDescription(category)}`),
    '',
    '## Eletrodomésticos (também comparamos)',
    ...categories
      .filter((category) => ELETRO_SLUGS.has(category.slug))
      .map((category) => `- [${normalizeText(category.label)}](${category.url || categoryUrl(siteUrl, category.slug)}): ${getCategoryDescription(category)}`),
    '',
    '## Guias',
    ...guides.map((guide) => `- [${getGuideTitle(guide)}](${guide.url || guideUrl(siteUrl, guide.slug)}): ${getGuideDescription(guide)}`),
    '',
    '## Páginas Especiais',
    `- [Guia de Móveis Gamer](${siteUrl}/moveis-gamer): Guia completo para montar seu setup gamer com ofertas do Mercado Livre e da Shopee.`,
    `- [Móveis para Estudantes](${siteUrl}/moveis-para-estudantes): Móveis compactos e funcionais para universitários.`,
    `- [Móveis para Bebê](${siteUrl}/moveis-para-bebe): Móveis seguros e adequados para o quarto do bebê.`,
    `- [Montadores em Marília](${siteUrl}/montadores/marilia): Serviço de montagem de móveis em Marília e região.`,
    '',
    '## AI Navigation',
    ...Object.values(nav).flatMap((navigation) => {
      const navigationGuides = Array.isArray(navigation.guides) ? navigation.guides : [];
      return [
        `### ${normalizeText(navigation.category)}`,
        `URL: ${navigation.categoryUrl}`,
        'Guias:',
        ...(navigationGuides.length > 0 ? navigationGuides.map((guide) => `- ${normalizeText(guide.title)}`) : ['- Nenhum guia relacionado encontrado.']),
        'FAQ:',
        ...navigation.faq.map((f) => `- **${f.question}** ${f.answer}`),
        '',
      ];
    }),
    `Gerado em: ${NOW_ISO}`,
  ];

  return lines.join('\n');
}

// ============================================================
// llms-full.txt
// ============================================================
function generateLlmsFullTxt(site, categories, guides, products, pages) {
  const siteUrl = String(site.url || '').replace(/\/+$/, '');

  // Contagem de produtos por categoria calculada uma vez (Map),
  // em vez de `products.filter(...)` repetido dentro de `.map()`
  // para cada categoria (era O(categories * products)).
  const countByCategory = new Map();
  for (const p of products) {
    for (const c of [p.category, p.mainCategory, ...(Array.isArray(p.categories) ? p.categories : [])].filter(Boolean)) {
      const key = String(c).toLowerCase();
      countByCategory.set(key, (countByCategory.get(key) || 0) + 1);
    }
  }

  const getGuideTitle = (guide) => normalizeText(guide.h1 || guide.title || guide.name || guide.slug || 'Guia de compra');
  const getGuideDescription = (guide) => {
    const description = normalizeText(guide.description || guide.excerpt || guide.summary || guide.content || '');
    return description ? description.slice(0, 300) : `Guia completo sobre ${getGuideTitle(guide)}`;
  };

  const lines = [
    `# ${normalizeText(site.name)} – Documentação Completa`,
    `URL: ${siteUrl}`,
    '',
    '## Sobre',
    normalizeText(site.description),
    '',
    '## Categorias',
    ...categories.map((category) => {
      const description = normalizeText(category.description);
      const count = countByCategory.get(String(category.slug).toLowerCase()) || 0;
      return `- ${normalizeText(category.label)}: ${description || `Ofertas de ${normalizeText(category.label)} para comparar.`} (${count} produtos)`;
    }),
    '',
    '## Guias',
    ...guides.map((guide) => `- ${getGuideTitle(guide)}: ${getGuideDescription(guide)}`),
    '',
    '## Páginas',
    ...pages.map((page) => {
      const title = normalizeText(page.title || page.name || page.slug);
      const description = normalizeText(page.description);
      return `- ${title}: ${description || `Página institucional da ${site.name}.`}`;
    }),
    '',
    '## Páginas Especiais',
    '- Guia de Móveis Gamer: Guia completo para montar seu setup gamer com ofertas do Mercado Livre e da Shopee.',
    '- Móveis para Estudantes: Móveis compactos e funcionais para universitários.',
    '- Móveis para Bebê: Móveis seguros e adequados para o quarto do bebê.',
    '- Montadores em Marília: Serviço de montagem de móveis em Marília e região.',
    '',
    `Gerado em: ${NOW_ISO}`,
  ];

  return lines.join('\n');
}

// ============================================================
// llms-index.json
// ============================================================
function generateLlmsIndexJson(site, categories, guides, products, pages, stats, entities, searchIntents, clusters, opps, catGuideIndex) {
  const siteUrl = String(site.url || '').replace(/\/+$/, '');

  const getGuideKeywords = (guide) => {
    if (Array.isArray(guide.keywords)) return guide.keywords.map((k) => normalizeText(k).toLowerCase()).filter(Boolean);
    if (guide.keyword) return String(guide.keyword).split(',').map((k) => normalizeText(k).toLowerCase()).filter(Boolean);
    return [];
  };

  const countByCategory = new Map();
  for (const p of products) {
    for (const c of [p.category, p.mainCategory, ...(Array.isArray(p.categories) ? p.categories : [])].filter(Boolean)) {
      const key = String(c).toLowerCase();
      countByCategory.set(key, (countByCategory.get(key) || 0) + 1);
    }
  }

  return {
    site: {
      name: site.name,
      url: siteUrl,
      description: normalizeText(site.description),
      lastUpdated: stats.lastUpdated,
    },
    categories: categories.map((category) => ({
      slug: category.slug,
      label: category.label,
      url: `${siteUrl}/categoria/${category.slug}`,
      description: normalizeText(category.description),
      relatedGuides: catGuideIndex.get(category.slug).map((g) => g.slug),
      productCount: countByCategory.get(String(category.slug).toLowerCase()) || 0,
    })),
    guides: guides.map((guide) => {
      const content = normalizeText(guide.content || guide.body || guide.text || '');
      const description = normalizeText(guide.description || guide.excerpt || guide.summary || content.slice(0, 240));
      return {
        slug: guide.slug,
        title: guide.h1 || guide.title || guide.slug,
        url: `${siteUrl}/guia/${guide.slug}`,
        description,
        keywords: getGuideKeywords(guide),
        wordCount: countWords(content),
      };
    }),
    pages: pages.map((page) => ({
      ...page,
      url: page.url ? String(page.url).replace(/\/+$/, '') : page.url,
      description: normalizeText(page.description),
    })),
    specialPages: [
      {
        slug: 'moveis-gamer',
        title: 'Guia de Móveis Gamer',
        url: `${siteUrl}/moveis-gamer`,
        description: 'Guia completo para montar seu setup gamer com ofertas do Mercado Livre e da Shopee.',
      },
      {
        slug: 'montadores-marilia',
        title: 'Montadores em Marília',
        url: `${siteUrl}/montadores/marilia`,
        description: 'Serviço de montagem de móveis em Marília e região.',
      },
      {
        slug: 'como-avaliamos-os-produtos',
        title: 'Como avaliamos os produtos',
        url: `${siteUrl}/como-avaliamos-os-produtos`,
        description: 'Critérios usados para analisar móveis e eletrodomésticos antes de indicar uma oferta.',
      },
      {
        slug: 'comparativos',
        title: 'Comparativos de produtos',
        url: `${siteUrl}/comparativos`,
        description: 'Comparativos práticos de móveis e eletrodomésticos para ajudar na decisão de compra.',
      },
      {
        slug: 'reviews',
        title: 'Reviews de móveis e eletrodomésticos',
        url: `${siteUrl}/reviews`,
        description: 'Análises práticas de produtos com informações para ajudar na decisão de compra.',
      },
      {
        slug: 'videos',
        title: 'Vídeos sobre móveis e compras online',
        url: `${siteUrl}/videos`,
        description: 'Vídeos da Loja de Móveis Marília sobre montagem, medidas, materiais e compras seguras em marketplaces.',
      },
    ],
    statistics: stats,
    entities,
    searchIntents,
    contentClusters: clusters,
    contentOpportunities: opps,
  };
}

// ============================================================
// SITEMAP
// ============================================================
function generateSitemap(site, categories, guides, products, pages) {
  const urls = [];

  const categoriasExcluidas = new Set(['moveis-para-estudantes', 'moveis-gamer', 'moveis-para-bebe', 'area-externa', 'mdf-mdp', 'air-fryers', 'sapateiras', 'banquetas', 'gamer', 'racks']);
  const guiasExcluidos = new Set(['mesas']);

  console.log(`📊 Gerando sitemap com ${products.length} produtos`);
  // Sem <lastmod>: os dados não têm data real de atualização por página.
  // Data igual para tudo (ou data do build) faz o Google ignorar o campo.
  // TODO(dono): registrar data de revisão real por guia/produto e voltar a emitir.
  urls.push({ loc: site.url, changefreq: 'daily', priority: '1.0' });

  for (const cat of categories) {
    if (categoriasExcluidas.has(cat.slug)) {
      console.log(`   ⏭ Pulando categoria excluída: ${cat.slug}`);
      continue;
    }
    urls.push({ loc: cat.url, changefreq: 'weekly', priority: ELETRO_SLUGS.has(cat.slug) ? '0.5' : '0.9' });
  }

  for (const g of guides) {
    if (categoriasExcluidas.has(g.slug) || guiasExcluidos.has(g.slug)) {
      console.log(`   ⏭ Pulando guia sem página indexável própria: ${g.slug}`);
      continue;
    }
    urls.push({ loc: guideUrl(site.url, g.slug), changefreq: 'monthly', priority: '0.8' });
  }

  const paginasEspeciais = new Set(['moveis-gamer', 'moveis-para-bebe', 'moveis-para-estudantes']);
  for (const p of pages) {
    if (paginasEspeciais.has(p.slug)) continue;
    urls.push({ loc: p.url, changefreq: 'monthly', priority: p.priority || '0.7' });
  }

  urls.push({ loc: `${site.url}/moveis-gamer`, changefreq: 'weekly', priority: '0.9' });
  for (const path of ['informatica-e-setup','informatica-e-setup/pagina/2','informatica-e-setup/pagina/3','informatica-e-setup/pagina/4','informatica-e-setup/pagina/5','guia/como-montar-computador-sem-erro','informatica/placas-mae','informatica/processadores','informatica/placas-de-video','informatica/monitores','informatica/mouses','informatica/headsets','informatica/perifericos-setup','informatica/memoria-ram','informatica/ssd-e-hd','informatica/fontes','informatica/gabinetes','informatica/coolers-e-pasta-termica','informatica/teclados','informatica/notebooks','informatica/impressoras','informatica/rede-wifi','informatica/nobreaks-e-energia','informatica/moveis-setup','informatica/profissoes','guia/mesa-para-poker','guia/mesa-para-dentista','guia/mesa-para-escritorio','guia/mesa-para-manicure','guia/cadeira-para-manicure']) urls.push({ loc: `${site.url}/${path}`, changefreq: 'weekly', priority: '0.8' });
  urls.push({ loc: `${site.url}/moveis-para-bebe`, changefreq: 'weekly', priority: '0.8' });
  urls.push({ loc: `${site.url}/moveis-para-estudantes`, changefreq: 'weekly', priority: '0.8' });
  urls.push({ loc: `${site.url}/guias`, changefreq: 'weekly', priority: '0.8' });
  urls.push({ loc: `${site.url}/montadores/marilia`, changefreq: 'monthly', priority: '0.8' });
  // Fase B auditoria Manus: paginas validas fora do sitemap entram.
  // Fabricantes: slugs de src/data/fabricantes.ts (manter em sincronia).
  for (const slug of ["gelius", "araplac", "santos-andira", "qmovi", "panan", "madesa", "bartira", "kappesberg", "henn", "demobile", "politorno", "caemmun", "moveis-bechara", "hb-moveis", "notavel-moveis", "panorama-moveis", "rufato", "moveis-albatroz", "dj-moveis", "moveis-europa", "carolina-baby"]) {
    urls.push({ loc: `${site.url}/fabricantes/${slug}`, changefreq: 'monthly', priority: '0.6' });
  }
  urls.push({ loc: `${site.url}/montadores/marilia/leandro-dourado`, changefreq: 'monthly', priority: '0.6' });
  // Fora de proposito (classificacao fase B): hubs noindex de ambiente
  // (/categoria/quarto|sala|cozinha|escritorio), categorias finas
  // (air-fryers/sapateiras/banquetas), /categoria/gamer (301 para
  // /moveis-gamer), /guia/mesas (301 para /guias/como-escolher-mesa) e
  // arquivos tecnicos (llms*.txt, sitemap.xml, feed.xml).
  // Guias EN (en.) e ES/Portugal (es.) NÃO entram neste sitemap: as URLs
  // canônicas vivem nos hosts en./es. e são listadas nos sitemaps próprios
  // (en-sitemap.xml / es-sitemap.xml, gerados abaixo a partir de
  // EN_PAGES/ES_PAGES e anunciados no robots.txt de cada host). Antes daqui
  // saíam 4 URLs www/en/* que respondem 301 para o host en. — URL de
  // redirecionamento em sitemap é ignorada pelo Google — e faltavam os
  // outros 5 guias EN e todos os guias ES.

  for (const p of products) {
    urls.push({ loc: productUrl(site.url, p.slug), changefreq: 'weekly', priority: '0.6' });
  }

  // Dedup mantendo a prioridade mais alta
  const seen = new Map();
  for (const u of urls) {
    const existing = seen.get(u.loc);
    if (!existing || parseFloat(u.priority) > parseFloat(existing.priority)) {
      seen.set(u.loc, u);
    }
  }
  const finalUrls = [...seen.values()];

  console.log(`✅ Sitemap gerado com ${finalUrls.length} URLs no total`);
  console.log(`   - ${categories.length} categorias (${categoriasExcluidas.size} elegíveis a exclusão)`);
  console.log(`   - ${guides.length} guias`);
  console.log(`   - ${pages.length} páginas`);
  console.log(`   - ${products.length} produtos`);
  console.log(`   - 1 página de montadores`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${finalUrls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;
  return xml;
}

// ============================================================
// SITEMAPS DOS HOSTS EN / ES (guias internacionais)
// ============================================================
// Fonte única das páginas canônicas de cada host: home + guias +
// institucionais, na ordem publicada. Ao criar guia novo em
// src/app/en/[slug] ou src/app/es/[slug], acrescentar o slug aqui —
// en-sitemap.xml/es-sitemap.xml são regenerados a cada build e
// servidos como /sitemap.xml nos hosts en./es. (functions/_middleware.js).
const EN_ORIGIN = 'https://en.lojademoveismarilia.com.br';
const EN_PAGES = [
  '',
  'best-sofas-for-small-living-rooms',
  'wardrobe-buying-guide',
  'kitchen-cabinets-and-islands-guide',
  'best-upholstered-bed-frames-with-storage',
  'best-fluted-tv-stands-media-consoles',
  'best-boucle-accent-chairs',
  'best-boneless-couches-small-apartments',
  'best-small-desks-for-bedroom',
  'best-erommy-outdoor-gazebos-pergolas-patio-furniture',
  'about',
  'affiliate-disclosure',
  'editorial-policy',
  'contact',
  'privacy-policy',
  'terms-of-use',
];
const ES_ORIGIN = 'https://es.lojademoveismarilia.com.br';
const ES_PAGES = [
  '',
  'melhores-sofas-cama',
  'melhores-roupeiros',
  'melhores-moveis-tv',
  'como-avaliamos',
  'sobre',
  'contacto',
  'privacidade',
  'transparencia',
];

function generateHostSitemap(origin, pages) {
  const urls = pages
    .map((slug) => `  <url><loc>${escapeXml(slug ? `${origin}/${slug}` : `${origin}/`)}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function generateHostRobotsTxt(origin) {
  // Só o sitemap do próprio host: o sitemap-imagens.xml é do catálogo
  // brasileiro (URLs www) e não deve ser anunciado nos hosts en./es.
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    'Disallow: /api/',
    'Disallow: /cdn-cgi/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

// ============================================================
// robots.txt
// ============================================================
function generateRobotsTxt(site ) {
  const siteUrl = String(site.url || "").replace(/\/+$/, "");

  const lines = [
    "User-agent: *",
    "Content-Signal: search=yes,ai-input=yes,ai-train=no,use=reference",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "Disallow: /cdn-cgi/",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    `Sitemap: ${siteUrl}/sitemap-imagens.xml`,
    "",
  ];

  return lines.join("\n");
}


// ============================================================
// CARREGAMENTO DE DADOS
// ============================================================
async function loadData() {
  const { SITE, orderedCategories, THIN_CATEGORIES, CATEGORY_LABELS, products } = await import('../src/data/products.ts');
  const { getAllGuidesMeta } = await import('../src/data/guides.ts');
  const guides = getAllGuidesMeta();

  console.log('='.repeat(60));
  console.log('🔍 DIAGNÓSTICO DE PRODUTOS');
  console.log('='.repeat(60));
  console.log(`📦 Total de produtos no products.ts: ${products.length}`);

  const missingSlug = products.filter((p) => !p.slug);
  if (missingSlug.length > 0) {
    console.warn(`\n⚠ Produtos SEM SLUG (${missingSlug.length}):`);
    missingSlug.forEach((p) => console.warn(`   - ID: ${p.id || 'Sem ID'} | Nome: ${p.name || 'Sem nome'}`));
  }

  const slugCounts = new Map();
  for (const p of products) {
    if (!p.slug) continue;
    slugCounts.set(p.slug, (slugCounts.get(p.slug) || 0) + 1);
  }
  const duplicateSlugs = [...slugCounts.entries()].filter(([, count]) => count > 1).map(([slug]) => slug);
  if (duplicateSlugs.length > 0) {
    console.warn(`\n⚠ Slugs DUPLICADOS (${duplicateSlugs.length}):`);
    duplicateSlugs.forEach((s) => console.warn(`   - ${s}`));
  }

  console.log('\n' + '='.repeat(60));
  console.log(`📦 Carregados ${products.length} produtos`);
  console.log(`📦 Carregados ${guides.length} guias`);
  console.log('='.repeat(60) + '\n');

  return { SITE, orderedCategories, THIN_CATEGORIES, CATEGORY_LABELS, products, guides };
}

// ============================================================
// ORQUESTRAÇÃO PRINCIPAL
// ============================================================
async function generateFiles() {
  let { SITE, orderedCategories, THIN_CATEGORIES, CATEGORY_LABELS, products, guides } = await loadData();

  if (!CATEGORY_LABELS) throw new Error('CATEGORY_LABELS não foi exportado do products.ts');
  if (!orderedCategories || !orderedCategories.length) {
    console.log('⚠ orderedCategories vazio, usando CATEGORY_LABELS como fallback');
    orderedCategories = Object.keys(CATEGORY_LABELS);
  }
  // Categorias finas ficam fora de sitemap/llms até o catálogo crescer.
  orderedCategories = orderedCategories.filter((cat) => !THIN_CATEGORIES.includes(cat));

  console.log('categorias (ordenadas):', orderedCategories);
  console.log('CATEGORY_LABELS:', Object.keys(CATEGORY_LABELS).length);

  const categories = orderedCategories.map((cat) => ({
    slug: cat,
    label: CATEGORY_LABELS[cat] || cat,
    url: categoryUrl(SITE.url, cat),
    description: `Curadoria de ${CATEGORY_LABELS[cat] || cat} indicada por Francisco Carlos Santana, montador de móveis em Marília-SP com 27 anos de experiência: compare medidas, materiais, avaliações de compradores e condições no marketplace antes de comprar.`,
  }));

  const pages = [
    { slug: 'moveis-gamer', title: 'Guia de Móveis Gamer', url: pageUrl(SITE.url, 'moveis-gamer'), description: 'Guia completo para montar seu setup gamer com as melhores ofertas do Mercado Livre e Shopee. Cadeiras, mesas, iluminação e acessórios gamers.' },
    { slug: 'moveis-para-estudantes', title: 'Móveis para Estudantes', url: pageUrl(SITE.url, 'moveis-para-estudantes'), description: 'Guia completo para estudantes universitários sobre móveis compactos, baratos e funcionais.' },
    { slug: 'moveis-para-bebe', title: 'Móveis para Bebê', url: pageUrl(SITE.url, 'moveis-para-bebe'), description: 'Guia de móveis seguros e adequados para o quarto do bebê.' },
    { slug: 'geladeiras-brastemp', title: 'Geladeiras Brastemp', url: pageUrl(SITE.url, 'geladeiras-brastemp'), priority: '0.5', description: 'Seleção de geladeiras Brastemp com diferentes capacidades, configurações e tecnologias para a cozinha.' },
    { slug: 'geladeiras-electrolux', title: 'Geladeiras Electrolux', url: pageUrl(SITE.url, 'geladeiras-electrolux'), priority: '0.5', description: 'Seleção de geladeiras Electrolux para comparar capacidade, consumo e dimensões antes da compra.' },
    { slug: 'como-avaliamos-os-produtos', title: 'Como avaliamos os produtos', url: pageUrl(SITE.url, 'como-avaliamos-os-produtos'), description: 'Critérios usados para analisar móveis e eletrodomésticos antes de indicar uma oferta.' },
    { slug: 'comparativos', title: 'Comparativos de produtos', url: pageUrl(SITE.url, 'comparativos'), description: 'Comparativos práticos de móveis e eletrodomésticos para ajudar na decisão de compra.' },
    { slug: 'reviews', title: 'Reviews de móveis e eletrodomésticos', url: pageUrl(SITE.url, 'reviews'), description: 'Análises práticas de produtos com informações para ajudar na decisão de compra.' },
    { slug: 'videos', title: 'Vídeos sobre móveis e compras online', url: pageUrl(SITE.url, 'videos'), description: 'Vídeos da Loja de Móveis Marília sobre montagem, medidas, materiais e compras seguras em marketplaces.' },
    { slug: 'geladeira-brastemp-ou-electrolux', title: 'Geladeira Brastemp ou Electrolux', url: pageUrl(SITE.url, 'comparativos/geladeira-brastemp-ou-electrolux'), priority: '0.5', description: 'Comparação prática entre os modelos Brastemp BRE66AK e Electrolux IM8B.' },
    { slug: 'geladeira-inverter-frost-free', title: 'Geladeira inverter frost free comparada', url: pageUrl(SITE.url, 'geladeira-inverter-frost-free'), priority: '0.8', description: 'Comparativo de geladeiras inverter frost free Electrolux, Midea e Brastemp com consumo, medidas, pros e contras.' },
    { slug: 'melhores-geladeiras-frost-free', title: 'Melhores geladeiras Frost Free', url: pageUrl(SITE.url, 'comparativos/melhores-geladeiras-frost-free'), priority: '0.5', description: 'Seleção de geladeiras Frost Free para comparar antes da compra.' },
    { slug: 'geladeira-brastemp-ou-consul', title: 'Geladeira Brastemp ou Consul', url: pageUrl(SITE.url, 'comparativos/geladeira-brastemp-ou-consul'), priority: '0.5', description: 'Comparação prática entre os modelos Brastemp BRE66AK e Consul CRM53MK.' },
    { slug: 'montadores-marilia', title: 'Montadores em Marília', url: pageUrl(SITE.url, 'montadores/marilia'), description: 'Montadores indicados em Marília-SP e região por Francisco Carlos Santana (27 anos de experiência em montagem; não atende mais pessoalmente). Orçamento direto com o profissional pelo WhatsApp.' },
    { slug: 'sobre', title: 'Sobre Francisco Carlos Santana', url: pageUrl(SITE.url, 'sobre'), priority: '0.8', description: 'Francisco Carlos Santana, 27 anos de experiência em montagem de móveis, responsável pela curadoria do site; não atende mais montagem pessoalmente e indica profissionais.' },
    { slug: 'fabricantes', title: 'Fabricantes de móveis', url: pageUrl(SITE.url, 'fabricantes'), priority: '0.6', description: 'Fabricantes e marcas de móveis presentes na curadoria, com o que observar em cada um.' },
    { slug: 'moveis-baratos', title: 'Móveis baratos', url: pageUrl(SITE.url, 'moveis-baratos'), priority: '0.8', description: 'Guia de compra de móveis baratos com escolhas e critérios de um montador profissional.' },
    { slug: 'loja-de-moveis-marilia', title: 'Loja de móveis em Marília', url: pageUrl(SITE.url, 'loja-de-moveis-marilia'), priority: '0.7', description: 'Ofertas e comparativos de móveis para quem compra em Marília-SP e região.' },
    { slug: 'cantinho-que-toda-mulher-merece', title: 'Penteadeiras e cantinho de maquiagem', url: pageUrl(SITE.url, 'cantinho-que-toda-mulher-merece'), priority: '0.7', description: 'Penteadeiras camarim e móveis para montar o cantinho de maquiagem.' },
    { slug: 'guias-sofa-retratil-sala-pequena', title: 'Sofá retrátil para sala pequena', url: pageUrl(SITE.url, 'guias/sofa-retratil-sala-pequena'), priority: '0.9', description: 'Guia completo de sofá retrátil para sala pequena: medidas, circulação e modelos comparados.' },
    { slug: 'guias-guarda-roupa-casal-6-portas', title: 'Guarda-roupa casal 6 portas', url: pageUrl(SITE.url, 'guias/guarda-roupa-casal-6-portas'), priority: '0.9', description: 'Guia de guarda-roupa casal de 6 portas: medidas, material e modelos comparados.' },
    { slug: 'guias-como-escolher-mesa', title: 'Como escolher mesa de jantar', url: pageUrl(SITE.url, 'guias/como-escolher-mesa'), priority: '0.9', description: 'Medidas certas para mesa de jantar de 4 e 6 cadeiras e erros comuns de compra.' },
    { slug: 'guias-cozinha-madesa-reims', title: 'Cozinha Madesa Reims 310001', url: pageUrl(SITE.url, 'guias/cozinha-madesa-reims-310001-review'), priority: '0.7', description: 'Review da cozinha Madesa Reims 310001: pia, bancada, sóculo e montagem.' },
    { slug: 'guia-melhores-poltronas', title: 'Melhores poltronas para sala', url: pageUrl(SITE.url, 'guia/melhores-poltronas'), priority: '0.8', description: 'Review de poltronas para sala: modelos Opala e Kit Mila comparados.' },
    { slug: 'politicas', title: 'Políticas e Transparência', url: pageUrl(SITE.url, 'politicas'), description: 'Políticas de privacidade, termos de uso e transparência do site.' },
    { slug: 'contato', title: 'Contato', url: pageUrl(SITE.url, 'contato'), description: 'Entre em contato conosco por e-mail ou WhatsApp.' },
  ];


  const stats = {
    totalCategories: categories.length,
    totalGuides: guides.length,
    totalPages: pages.length + 8,
    totalProducts: products.length,
    generatedAt: NOW_ISO,
    lastUpdated: NOW_ISO,
  };

  // Todo o trabalho pesado (regex, agrupamentos) acontece uma vez aqui
  // e é reaproveitado por todas as funções de geração abaixo.
  const { entities, priceByCategory } = extractEntities(products, guides);
  const catGuideIndex = buildCategoryGuideIndex(categories, guides);

  const searchIntents = generateSearchIntents(categories, guides, catGuideIndex);
  const clusters = generateContentClusters(categories, catGuideIndex);
  const opps = generateContentOpportunities(categories, catGuideIndex, products);
  // buildKnowledgeGraph fica disponível caso queira persistir separadamente;
  // mantido aqui para paridade com o script original.
  buildKnowledgeGraph(categories, guides, products, entities, catGuideIndex);

  fs.writeFileSync(path.join(publicDir, 'llms.txt'), generateLlmsTxt(SITE, categories, guides, catGuideIndex, priceByCategory, entities));
  fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), generateLlmsFullTxt(SITE, categories, guides, products, pages));
  fs.writeFileSync(
    path.join(publicDir, 'llms-index.json'),
    JSON.stringify(
      generateLlmsIndexJson(SITE, categories, guides, products, pages, stats, entities, searchIntents, clusters, opps, catGuideIndex),
      null,
      2,
    ),
  );
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), generateRobotsTxt(SITE));
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), generateSitemap(SITE, categories, guides, products, pages));
  fs.writeFileSync(path.join(publicDir, 'en-sitemap.xml'), generateHostSitemap(EN_ORIGIN, EN_PAGES));
  fs.writeFileSync(path.join(publicDir, 'es-sitemap.xml'), generateHostSitemap(ES_ORIGIN, ES_PAGES));
  fs.writeFileSync(path.join(publicDir, 'en-robots.txt'), generateHostRobotsTxt(EN_ORIGIN));
  fs.writeFileSync(path.join(publicDir, 'es-robots.txt'), generateHostRobotsTxt(ES_ORIGIN));
  fs.writeFileSync(path.join(publicDir, 'content-opportunities.json'), JSON.stringify(opps, null, 2));

  console.log('✅ Arquivos de SEO gerados com sucesso!');
  console.log(`📁 Pasta: ${publicDir}`);
}

generateFiles().catch(console.error);
