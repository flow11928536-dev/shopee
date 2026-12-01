# Base oficial para a auditoria de SEO, GEO e IEO

## O que as fontes oficiais sustentam

A documentação do Google Search Central sobre recursos generativos de busca afirma que as práticas fundamentais de SEO continuam relevantes para AI Overviews e AI Mode, porque essas experiências usam o índice e os sistemas de qualidade da Busca para recuperar páginas relevantes. O caminho recomendado é conteúdo original, útil e organizado para pessoas, com imagens relevantes de qualidade, links internos claros e detalhes de comércio/local quando fizer sentido. A fonte também alerta que criar muitas páginas para variações de consulta, apenas para manipular resultados generativos, pode se enquadrar em abuso de conteúdo em escala.

A mesma orientação diz explicitamente que não é necessário criar `llms.txt`, uma marcação especial para IA ou um schema específico de GEO/IEO para aparecer nos recursos generativos do Google. Também não existe tamanho ideal de página nem necessidade de escrever de um jeito artificial para modelos. Dados estruturados continuam úteis como parte do SEO geral e podem ajudar na elegibilidade para rich results, mas não substituem conteúdo original e útil.

A documentação de `Product` structured data diferencia páginas editoriais de produto, nas quais pode fazer sentido Product snippets, de páginas onde o usuário compra diretamente, nas quais merchant listings são a referência. Como este projeto é afiliado e a compra acontece em outro marketplace, o redesign evita afirmar checkout próprio e mantém preço, estoque, frete e disponibilidade como dados a confirmar no anúncio atual.

As políticas gerais de dados estruturados exigem que a marcação seja verdadeira, relevante, completa e visível na página descrita. O Google recomenda JSON-LD, não permite bloquear a página marcada para o Googlebot e alerta contra avaliações falsas, dados desatualizados ou marcações que não correspondam ao conteúdo visível. Por isso, a implementação mantém `aggregateRating` apenas onde já há nota e contagem no catálogo e não cria marcação de MerchantListing para uma loja que não processa a venda.

## Aplicação ao projeto

- Manter HTML inicial com conteúdo real em home, categorias, produtos e guias.
- Usar títulos, descrições, canonical e Open Graph por rota, sem repetir o sufixo da marca duas vezes.
- Preservar links afiliados com `rel="sponsored nofollow noopener noreferrer"` e disclosure contextual.
- Priorizar análises com medidas, materiais, limitações, contexto de uso, critérios e links internos.
- Manter sitemap e robots coerentes com as rotas públicas; não tratar `llms.txt` como requisito de Google.
- Usar JSON-LD coerente com conteúdo visível: Organization, WebSite, BreadcrumbList, ItemList, Product e FAQ apenas quando sustentados.
- Evitar promessas de preço, frete, estoque, entrega ou garantia que dependam do marketplace.

## Referências

[1]: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide "Optimizing your website for generative AI features on Google Search"
[2]: https://developers.google.com/search/docs/appearance/structured-data/product "Introduction to Product structured data"
[3]: https://developers.google.com/search/docs/appearance/structured-data/sd-policies "General structured data guidelines"
