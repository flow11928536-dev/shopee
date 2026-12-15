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
| Search Console | Não acessado | Não há dados da propriedade nesta sessão | Search Console | Sim |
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
| Renderização representativa | Home, categoria, produto, guia, institucional, robots e sitemap públicos responderam HTTP 200 no domínio atual antes do push | `curl -LksS` | `https://www.lojademoveismarilia.com.br` | Repetir após deploy |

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

O GitHub está autenticado para `flow11928536-dev`. O push para `main` ainda precisa ser concluído nesta execução. A execução do workflow do Cloudflare Pages e a validação pública posterior só poderão ser declaradas depois de observar o resultado do deploy.

Não foi feita solicitação de indexação, inspeção de URL no Search Console ou envio de sitemap ao Search Console.

Não foi possível provar nesta sessão:

- dados de cliques, impressões, CTR, posições e cobertura do Search Console;
- Core Web Vitals de campo;
- resultado de Lighthouse no domínio publicado;
- execução e estado do workflow no Cloudflare Pages;
- status atual de preços, estoque, frete, prazo, garantia ou disponibilidade nos marketplaces;
- validade editorial de alegações de experiência pessoal que não estejam documentadas no catálogo.

## Rollback

Para reverter a publicação deste conjunto de alterações, use o commit anterior ao commit desta auditoria:

```bash
git revert <commit-da-auditoria>
git push origin main
```

A confirmação do rollback deve repetir `npm run build`, `node scripts/test-sitemap.mjs` e a verificação pública das URLs representativas.
