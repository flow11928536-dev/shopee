# Relatório final — reconstrução da Loja de Móveis Marília

## Resultado entregue

O repositório foi reconstruído como um marketplace afiliado editorial, preservando os dados comerciais existentes e reorganizando a experiência para descoberta, comparação e encaminhamento transparente ao marketplace parceiro. A homepage recebeu hero, navegação por ambiente, banners, categorias prioritárias, produtos em destaque, bloco de confiança, guias, eletrodomésticos, FAQ e CTA final. Header, footer, cards, grids, categorias, produtos e 404 agora usam o mesmo sistema visual responsivo.

A compra não é simulada no site. Os CTAs abrem o anúncio atual na Shopee, Mercado Livre ou Amazon, com `rel="sponsored nofollow noopener noreferrer"`, disclosure contextual e aviso de que preço, frete, estoque, prazo, pagamento, entrega e garantia devem ser confirmados no marketplace.

## Auditoria de dados e estrutura

O catálogo real foi mantido em `src/data/products.ts`, com 197 produtos carregados na build. Os 46 guias editoriais continuam em `src/data/guides.ts`. Foram mantidas as rotas de categorias, produtos, guias, fabricantes, montadores, reviews, comparativos, políticas, metodologia e contato. A build final gerou 323 páginas estáticas e o sitemap gerado pelo projeto contém 281 URLs.

Os dados de produto continuam sustentando nome, imagens, fabricante, categoria, nota, contagem de avaliações, descrição, características, limitações, recomendação, nota de montador e link afiliado. Não foram inventados preços definitivos, estoque ou prazos. O link de análise é separado do CTA de oferta, reduzindo o risco de o usuário ser enviado ao marketplace sem contexto.

## SEO técnico

Cada rota indexável relevante entrega HTML inicial com conteúdo real, H1, links internos e metadata específica. A home, categorias, produtos e guias usam canonical absoluto no domínio configurado, Open Graph e Twitter Cards. O template global não acrescenta mais um sufixo de marca aos títulos que já eram completos; por isso, a duplicação anterior como `Sofás em Oferta | Loja de Móveis Marília | Loja de Móveis Marília` foi removida.

O sitemap é regenerado no `prebuild`, o `robots.txt` permite rastreamento público e aponta para o sitemap, e `public/manus-routes.json` declara as rotas públicas do projeto. A página inexistente retorna HTTP 404 real, não possui canonical herdado e envia `noindex`. Rotas dinâmicas ausentes usam `notFound()`.

O JSON-LD usa Organization e WebSite no layout e BreadcrumbList, CollectionPage e Product nas rotas que têm dados suficientes. Product inclui aggregateRating somente quando existe nota e quantidade de avaliações no catálogo. A marcação não promete checkout próprio nem transforma uma oferta afiliada em Merchant Listing.

## GEO e IEO

A arquitetura foi preparada para mecanismos de resposta e busca generativa sem depender de hacks. O conteúdo utiliza headings descritivos, respostas diretas, critérios de comparação, medidas, materiais, limitações, recomendações, FAQs e links internos. Categorias conectam produtos à metodologia; produtos conectam à categoria, análise do montador e conteúdo institucional; guias conectam a produtos relacionados.

A auditoria adotou a orientação oficial do Google de que as bases de SEO continuam importantes para AI Overviews e AI Mode. Não foi tratado `llms.txt` como requisito de indexação. Os arquivos `llms.txt` existentes são mantidos apenas como apoio opcional ao ecossistema do projeto, sem substituir sitemap, HTML rastreável, conteúdo útil ou dados estruturados.

## Conversão e confiança

A conversão foi estruturada em três passos visíveis: entender o contexto na homepage ou guia, ler a análise do produto e abrir a oferta atual. O card exibe “Ler análise” e “Ver oferta”, além do marketplace, avaliação quando disponível e disclosure. A página de produto destaca a oferta atual sem preço enganoso, apresenta a nota do montador quando existe, pontos para conferir, limitações, recomendação e descrição editorial.

A navegação prioriza ambientes de uso e intenção de compra em vez de depender apenas de uma lista plana. O rodapé reforça descoberta interna, contato, políticas, método de avaliação e transparência. O foco visível, skip link, labels de navegação, alt text e respeito a `prefers-reduced-motion` foram preservados ou ampliados.

## Performance e acessibilidade

O projeto continua em exportação estática Next.js com imagens `unoptimized`, evitando dependência de runtime para o conteúdo público. Imagens de produto usam carregamento apropriado nos cards e `next/image` nas páginas de detalhe. O CSS global define tipografia, espaçamento, contraste de estados e redução de movimento. A navegação e os CTAs são utilizáveis por teclado e os disclosure de afiliado aparecem junto da ação comercial.

A build exibiu apenas o aviso não bloqueante de que `caniuse-lite` está desatualizado. O `npm ci` original apontou 18 vulnerabilidades na árvore recebida, incluindo 2 críticas. Elas não foram corrigidas com `npm audit fix --force` porque isso poderia alterar versões e quebrar a aplicação; a pendência deve ser tratada em uma atualização controlada de dependências.

## Validações finais

- `npx tsc --noEmit`: aprovado.
- `npm run build`: aprovado; 323 páginas estáticas geradas.
- `node scripts/test-sitemap.mjs`: aprovado duas vezes; todas as URLs verificadas retornaram 200.
- HTTP representativo: home, categoria, produto, guia, sitemap, robots e manifesto retornaram 200.
- Rota inexistente: retornou 404.
- Categoria: título final `Sofás em Oferta`, sem duplicação do nome da marca, canonical absoluto e H1 presente.
- 404: `noindex`, sem canonical e título de erro específico.
- Produto: dois disclosures de afiliado no HTML de detalhe e schema Product coerente com os dados existentes.

## Arquivos principais

- `src/app/page.tsx`: homepage reconstruída.
- `src/components/Header.tsx`, `Footer.tsx`, `ProductCard.tsx` e `ProductGrid.tsx`: navegação, transparência e conversão.
- `src/app/categoria/[category]/page.tsx`: curadoria por categoria com filtros de intenção e CTA editorial.
- `src/app/produto/[slug]/page.tsx`: detalhe, schema, análise do montador e encaminhamento afiliado.
- `src/app/layout.tsx` e `src/app/globals.css`: metadata base, schema institucional, tipografia e design system.
- `public/sitemap.xml`, `public/robots.txt` e `public/manus-routes.json`: descoberta técnica.
- `RESEARCH-SEO-GEO-IEO.md`: base oficial usada para as decisões de SEO, GEO e IEO.

## Referências oficiais

[1]: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide "Optimizing your website for generative AI features on Google Search"
[2]: https://developers.google.com/search/docs/appearance/structured-data/product "Introduction to Product structured data"
[3]: https://developers.google.com/search/docs/appearance/structured-data/sd-policies "General structured data guidelines"
