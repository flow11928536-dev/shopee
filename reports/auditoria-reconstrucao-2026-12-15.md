# Auditoria e reconstrução — Loja de Móveis Marília

**Data:** 15 de dezembro de 2026  
**Repositório:** `flow11928536-dev/shopee`  
**Branch de trabalho:** `audit-reconstruction-2026`  
**Branch de publicação prevista:** `main`

## Escopo executado

A auditoria foi feita sobre um clone limpo da branch `main`, no commit inicial `d39ba25` (`Preserva mais na normalizacao da meta`). Nenhum preço, avaliação, especificação, slug de produto, imagem de produto ou URL afiliada foi reescrito.

O projeto é Next.js 16 com App Router, TypeScript, Tailwind CSS e exportação estática (`output: "export"`). O catálogo contém 197 produtos na build. O projeto gera páginas de produto, categorias, guias e páginas institucionais. O deploy esperado no roteiro é Cloudflare Pages, embora o README ainda contenha referência histórica à Vercel.

## Diagnóstico inicial reproduzível

Antes das correções, os comandos abaixo foram executados:

```bash
npm ci
npx tsc --noEmit
npm run lint
npm run build
node scripts/test-sitemap.mjs
```

TypeScript, lint e build terminaram com exit code 0. A primeira execução de `scripts/test-sitemap.mjs` foi inconclusiva porque o script tentou acessar `localhost:3000` sem servidor ativo. O teste foi repetido depois com o export compilado servido localmente.

O diagnóstico estático identificou:

| Item | Resultado | Evidência | Arquivo/URL | Pendente? |
|---|---|---|---|---|
| Framework e renderização | Next.js 16, App Router, exportação estática | `next`, `output: "export"` | `package.json`, `next.config.mjs` | Não |
| Catálogo | 197 produtos carregados na build | Log do `prebuild` e build | `src/data/products.ts` | Não |
| Sitemap inicial | Incluía `/categoria/home-office` sem HTML exportado | URL sem arquivo correspondente | `public/sitemap.xml`, `scripts/generate-llms.mjs` | Corrigido |
| Categoria pai | `/categoria/cantinho-que-toda-mulher-merece` gerava 404 por não agregar subcategorias | `items.length === 0` | `src/app/categoria/[category]/page.tsx` | Corrigido |
| Canonical de 404 | Herdava o canonical da home | 404 continha canonical para a raiz | `src/app/layout.tsx`, `src/app/not-found.tsx` | Corrigido |
| Guia legado | `/guia/mesas` não produzia página indexável no export | Documento sem H1 e sem canonical próprio | `src/app/guia/mesas/page.tsx` | Redirecionamento Cloudflare adicionado |
| Links afiliados | Nenhuma alteração direta detectada na fonte de produtos | `git diff -- src/data/products.ts` vazio | `src/data/products.ts` | Não |
| Search Console | Consultado na propriedade de domínio | Dados reais de cobertura, sitemap, inspeção e desempenho registrados abaixo | `sc-domain:lojademoveismarilia.com.br` | Monitoramento contínuo |
| Core Web Vitals reais | Não verificáveis neste ambiente | Dependem do domínio, CDN e dados de campo | Domínio público | Sim |
| Cloudflare Pages | Não verificável antes do push | Não há conector Cloudflare disponível nesta sessão | Cloudflare Pages | Sim |

## Correções aplicadas

1. Removi o canonical global da home do layout raiz. A home já declara o próprio canonical. Isso evita que documentos de erro herdem a URL raiz.
2. Fiz páginas de categoria pai agregarem a própria categoria e seus tipos filhos. A alteração recupera categorias editoriais que têm produtos apenas nas subcategorias.
3. Corrigi o gerador de SEO para importar `allCategories`, que é o export existente. A versão anterior importava `uniqueCategories`, símbolo inexistente, e caía em um fallback amplo que inseria `/categoria/home-office` no sitemap.
4. Retirei o guia legado `mesas` do sitemap quando ele não possui página indexável própria.
5. Adicionei o redirecionamento 301 `/guia/mesas` → `/guias/como-escolher-mesa` em `public/_redirects` para o Cloudflare Pages.
6. Regerei `sitemap.xml`, `robots.txt` e os arquivos auxiliares de conteúdo durante o `prebuild`.

## Validação após as correções

A sequência pós-correção terminou com exit code 0:

```bash
git switch -c audit-reconstruction-2026
npx tsc --noEmit
npm run lint
npm run build
node scripts/test-sitemap.mjs
```

Resultados observados:

| Item | Resultado | Evidência | Arquivo/URL | Pendente? |
|---|---|---|---|---|
| TypeScript | Passou | Exit code 0 | `npx tsc --noEmit` | Não |
| Lint | Passou | Exit code 0 | `npm run lint` | Não |
| Build | Passou | Exit code 0; export estático gerado | `npm run build` | Não |
| Sitemap | 282 URLs únicas geradas | Log do prebuild | `public/sitemap.xml` | Não |
| Crawl local | URLs do sitemap retornaram HTTP 200 | `scripts/test-sitemap.mjs` com servidor local ativo | `http://localhost:3000` | Não |
| Sitemap sem arquivo ausente | Nenhum arquivo ausente entre URLs do sitemap | Auditoria Python pós-build | `out/` | Não |
| Sitemap sem soft 404 | Nenhuma URL do sitemap apontou para título 404 | Auditoria Python pós-build | `out/` | Não |
| 404 | Sem canonical | Contagem de tags canonical igual a zero | `out/404.html` | Não |
| Links afiliados | Sem mudança na fonte e sem rel incompleto detectado | Auditoria de HTML | HTML exportado | Não |
| Renderização representativa | Home, categoria, produto, guia, institucional, robots e sitemap públicos responderam HTTP 200 após o deploy | `curl -ksS` | `https://www.lojademoveismarilia.com.br` | Não |

A auditoria de HTML encontrou apenas artefatos internos gerados pelo Next dentro de diretórios de imagens e o documento estático do redirect legado. Esses arquivos não são URLs do sitemap. O documento `/guia/mesas` deixa de ser uma URL indexável e recebe redirect no Cloudflare Pages.

## Arquivos alterados

- `src/app/layout.tsx`
- `src/app/categoria/[category]/page.tsx`
- `scripts/generate-llms.mjs`
- `public/_redirects`
- `public/sitemap.xml`
- `public/robots.txt`
- `public/llms.txt`
- `public/llms-full.txt`
- `public/llms-index.json`
- `public/content-opportunities.json`

Os cinco últimos arquivos públicos foram regenerados pelo script existente durante o build. Não houve mudança em `src/data/products.ts`.

## Deploy e limites desta etapa

O commit `e5e3111ec2ddad2d474030ca86b1cf277adf1981` foi enviado para `main` e para `audit-reconstruction-2026` no repositório `https://github.com/flow11928536-dev/shopee`. O domínio público refletiu as mudanças após a propagação do Cloudflare Pages.

Validações públicas feitas depois do push:

| URL | Resultado | Evidência |
|---|---|---|
| `/` | HTTP 200 | Title e canonical da home |
| `/categoria/sofas` | HTTP 200 | Title, H1 e canonical próprios |
| `/categoria/cantinho-que-toda-mulher-merece` | HTTP 200 | Title editorial da categoria |
| `/produto/geladeira-brastemp-b-smart-frost-free-inverse-500-litros-bre66ak` | HTTP 200 | Title, robots index/follow e canonical próprio |
| `/produto/sofa-sem-caixa-retratil-2m-soft-petit-boucle-cinza-escuro-cama-inbox` | HTTP 200 | Title, robots index/follow e canonical próprio |
| `/guias/como-escolher-mesa` | HTTP 200 | Title, robots index/follow e canonical próprio |
| `/sobre` | HTTP 200 | Title e canonical próprios |
| `/robots.txt` | HTTP 200 | Conteúdo textual servido |
| `/sitemap.xml` | HTTP 200 | 282 URLs; sem `categoria/home-office` e sem `guia/mesas` |
| `/guia/mesas` | HTTP 301 | `Location: /guias/como-escolher-mesa` |
| `/rota-inexistente-2026` | HTTP 404 | `noindex` e sem canonical |

Não foi feita solicitação de indexação, teste de URL ao vivo, envio, reenvio ou alteração de sitemap no Search Console. A consulta foi somente de leitura.

## Evidências do Google Search Console

Em 15 de dezembro de 2026 foi consultada a propriedade de domínio `sc-domain:lojademoveismarilia.com.br`, que cobre os protocolos e subdomínios do domínio. O período de desempenho abaixo é de 1º de novembro a 12 de dezembro de 2026, busca Web, estado `final`; portanto, não inclui necessariamente os últimos dois ou três dias.

### Sitemap

O Search Console mostra o sitemap principal `https://www.lojademoveismarilia.com.br/sitemap.xml` como baixado sem erros e sem avisos em 11 de dezembro, com 283 URLs reportadas e 0 URLs indexadas no registro do sitemap. Esse contador é inconsistente com as inspeções individuais que retornam páginas indexadas e deve ser tratado como atraso ou estado de processamento do relatório, não como prova de que o domínio inteiro está fora do índice. Também há um registro histórico para a versão sem `www`, com 281 URLs, igualmente sem erros.

O sitemap atualmente servido publicamente pela versão corrigida contém 282 URLs, conforme validação pós-deploy. O Search Console ainda não mostra esse número novo porque a submissão registrada é anterior à publicação; não foi feito reenvio automático, conforme autorizado.

### Inspeções representativas

| URL | Resultado no índice | Evidência principal |
|---|---|---|
| `/` | Enviada e indexada | Fetch bem-sucedido, robots permitido, canonical do usuário e do Google iguais, último crawl em 13/12 |
| `/categoria/sofas` | Enviada e indexada | Fetch bem-sucedido, canonical correto, resultado de breadcrumb detectado |
| `/produto/geladeira-brastemp-b-smart-frost-free-inverse-500-litros-bre66ak` | Enviada e indexada | Fetch bem-sucedido, canonical correto, snippets de produto e avaliação detectados |
| `/guias/como-escolher-mesa` | Google não reconhece o URL | Não há ainda versão indexada registrada; isso é atraso de descoberta, não bloqueio por robots observado nesta inspeção |
| `/sobre` | Enviada e indexada | Fetch bem-sucedido, canonical correto, breadcrumb detectado |
| `/categoria/cantinho-que-toda-mulher-merece` | Excluída pela tag `noindex` no último crawl registrado em 02/12 | O HTML público atual e o build corrigido entregam `index, follow`; o Search Console ainda não recrawleou essa correção |

Links para os relatórios individuais estão disponíveis nos resultados da consulta do Search Console e devem ser usados com a opção “Testar URL ativa” quando o proprietário quiser confirmar a versão recém-publicada. Essa ação não foi executada automaticamente.

### Desempenho orgânico observado

No período final consultado, o site registrou 159 cliques, 19.712 impressões, CTR média de 0,81% e posição média de 9,14. As páginas com maior exposição incluíram `/guia/por-que-moveis-estalam` (4.552 impressões, posição 6,49), `/comparativos/geladeira-brastemp-ou-consul` (2.487 impressões, posição 10,18), `/guia/moveis-shopee-sao-bons` (2.461 impressões, posição 6,22), `/categoria/sofas` (1.256 impressões, posição 8,69) e a home (991 impressões, posição 8,91).

Isso prova que o domínio já aparece na busca e recebe cliques; não prova estabilidade futura, cobertura integral das 282 URLs, aprovação de todas as páginas pelo Google ou ausência de risco editorial. A queda recente da posição média para aproximadamente 10–12 em alguns dias de dezembro também recomenda acompanhamento, mas não caracteriza penalidade por si só.

As consultas incluem termos locais e de intenção compatível com o projeto, como “loja de moveis marilia”, “loja de sofa em marilia”, “moveis marilia” e “sofa marilia”. Também há impressões para guias informacionais e comparativos, o que indica que o Google não está tratando o domínio apenas como um conjunto de links afiliados.

Não foi possível provar nesta sessão:

- cobertura integral de todas as URLs do sitemap no Search Console, porque os contadores do sitemap ainda estão em processamento;
- Core Web Vitals de campo;
- resultado de Lighthouse no domínio publicado;
- status atual de preços, estoque, frete, prazo, garantia ou disponibilidade nos marketplaces;
- validade editorial de alegações de experiência pessoal que não estejam documentadas no catálogo.

## Rollback

Para reverter a publicação deste conjunto de alterações, use o commit anterior ao commit desta auditoria:

```bash
git revert <commit-da-auditoria>
git push origin main
```

A confirmação do rollback deve repetir `npm run build`, `node scripts/test-sitemap.mjs` e a verificação pública das URLs representativas.
