# Entregas da reconstrução

## Marketplace de alta conversão
- [x] Reconstruir a homepage com proposta de valor clara, hero/banners, categorias prioritárias, curadoria de ofertas e CTAs afiliados transparentes.
- [x] Modernizar navegação, header, busca visual, cards, rodapé, responsividade, acessibilidade e microinterações leves.
- [x] Preservar e organizar o catálogo existente, os links de parceiros e as rotas indexáveis; remover inconsistências visuais e referências quebradas.

## Conteúdo e confiança
- [x] Integrar guias, reviews, comparativos, metodologia, transparência, políticas e contato em uma arquitetura fácil de navegar e citar.
- [x] Exibir disclosure contextual de afiliados sem promessas enganosas e manter apenas preços, notas e disponibilidade que existam nos dados.
- [x] Melhorar blocos de critérios, prós/contras, FAQs e recomendações para aumentar utilidade e confiança antes do clique para a loja parceira.

## SEO, GEO e IEO
- [x] Garantir HTML inicial com conteúdo significativo, metadata por rota, canonical configurável, Open Graph, Twitter Cards, robots e sitemap consistentes.
- [x] Corrigir tratamento de 404 e noindex quando aplicável; manter o manifesto de rotas sincronizado com as páginas públicas.
- [x] Aplicar JSON-LD coerente e visível para Organization, WebSite, BreadcrumbList, Product/Review/Article/FAQ somente quando os dados sustentarem a marcação.
- [x] Estruturar respostas diretas, entidades e links internos úteis para mecanismos de busca e respostas generativas, sem depender de hacks como llms.txt.

## Performance e validação
- [x] Otimizar imagens, JavaScript, semântica HTML, foco de teclado, contraste e carregamento progressivo.
- [x] Instalar dependências de forma reproduzível, executar diagnósticos, build de produção, checagens de sitemap/rotas e validar respostas HTTP representativas.
- [x] Fazer checkpoint no Git canônico e entregar um ZIP final do projeto com instruções de execução e relatório de auditoria.

## Pendências conscientes
- [ ] Atualizar dependências vulneráveis em uma rodada separada e controlada: `npm ci` reportou 18 vulnerabilidades, incluindo 2 críticas. Não usar `npm audit fix --force` sem revisar compatibilidade.
- [ ] Atualizar `caniuse-lite` quando houver uma janela de manutenção, pois a build emite apenas um aviso de desatualização.
