# Auditoria e atualização SEO — Loja de Móveis Marília

## Resultado da validação

- Build de produção executada com `npm run build`.
- TypeScript validado com `npx tsc --noEmit`.
- 323 páginas estáticas geradas pelo Next.js.
- Sitemap regenerado com 281 URLs.
- As 281 URLs do sitemap foram conferidas contra a pasta `out/`: nenhuma aponta para arquivo ausente.
- 276 referências de imagens encontradas no código foram conferidas: nenhuma está quebrada.
- Dependências reinstaladas no ambiente Linux com `npm ci`, pois o pacote recebido continha binários nativos de outra plataforma.

## Alterações aplicadas

### SEO técnico e indexação

- Reforcei o posicionamento nacional nos metadados globais e da página inicial, reduzindo a dependência de termos exclusivamente locais.
- Mantive `Brasil` como área de atendimento editorial no schema da organização.
- Corrigi a geração do sitemap para excluir `home-office`, que não possui uma página estática exportada, evitando URL 404 no Google.
- O sitemap agora é regenerado pelo próprio `prebuild` e foi validado contra o build real.
- Adicionei `public/manus-routes.json` com as principais rotas para facilitar inspeção local e ferramentas de desenvolvimento.
- Mantive os links afiliados com `rel="sponsored nofollow noopener noreferrer"`.
- Ampliei o rastreamento de cliques afiliados para Amazon, além de Shopee e Mercado Livre.

### Links, imagens e qualidade técnica

- Corrigi quatro referências de imagens inexistentes usando arquivos reais já presentes em `public/`.
- Corrigi quatro links internos da página gamer que levavam a rotas inexistentes. Eles agora apontam para categorias ou seções existentes.
- Corrigi o arquivo `robots.txt` para terminar corretamente com quebra de linha.
- A build deixou de depender dos `node_modules` recebidos no ZIP; o projeto pode ser reinstalado com `npm ci` em outra máquina.

### Conteúdo e experiência

- Os metadados da home passaram a comunicar curadoria de móveis e eletrodomésticos para compra online em todo o Brasil.
- A arquitetura existente foi preservada: guias, comparativos, reviews, categorias e páginas individuais de produto continuam disponíveis.
- A transparência sobre comissão de afiliados foi preservada nas páginas e nos CTAs.

## O que não foi alterado

- URLs de afiliados, IDs de rastreamento e credenciais não foram trocados.
- Não foram inventados preços, avaliações ou disponibilidade.
- Não foi aplicado `aggregateRating` novo sem dados existentes no catálogo.
- Nenhuma página foi removida do catálogo de produtos; somente URLs de sitemap sem arquivo exportado foram excluídas.

## Observações importantes

O arquivo enviado não contém os prints do Google Search Console nem uma exportação do Analytics. Por isso, esta entrega corrige os problemas verificáveis no código e no build, mas não consegue atribuir as quedas de cliques a consultas, páginas, países, dispositivos ou problemas específicos da propriedade do Search Console. Os prints ainda são necessários para uma segunda rodada orientada por dados.

O projeto contém muitas páginas de produto afiliado. Para ganhar competitividade, cada página precisa continuar oferecendo valor original: critérios de seleção, medidas, limitações, público indicado, evidência da experiência do autor e atualização real quando as informações mudarem. Apenas ampliar a quantidade de páginas ou repetir descrições de marketplace não é uma estratégia segura.

A documentação do Google recomenda conteúdo útil e confiável, com experiência demonstrável e informação original, em vez de páginas produzidas principalmente para capturar tráfego. Também recomenda marcar links pagos ou afiliados como `sponsored`; o projeto já usa essa marcação.

## Como abrir no VS Code

```bash
npm ci
npm run build
npm run dev
```

A pasta `node_modules` não deve ser versionada nem enviada ao servidor. Gere-a novamente com `npm ci` na máquina de destino.

## Próxima etapa recomendada no Search Console

1. Enviar ou atualizar `sitemap.xml`.
2. Inspecionar a home, `/guias`, `/reviews`, principais categorias e 5 a 10 páginas de produto.
3. Comparar consultas e páginas com impressões altas e CTR baixo.
4. Enviar para reindexação somente páginas realmente revisadas.
5. Conferir Core Web Vitals após o deploy real, porque os resultados dependem do servidor, CDN, compressão e imagens do ambiente publicado.

## Dependências

A instalação limpa com `npm ci` concluiu, mas o `npm audit` reportou 17 vulnerabilidades na árvore de dependências recebida (3 moderadas, 13 altas e 1 crítica). Não executei `npm audit fix --force`, porque isso poderia trocar versões do Next.js, React ou ferramentas e quebrar a build. Faça a atualização controlada das dependências em uma branch separada antes de publicar, validando novamente `npm run build`.

## Referências

[1]: https://developers.google.com/search/docs/fundamentals/creating-helpful-content "Creating helpful, reliable, people-first content — Google Search Central"

[2]: https://developers.google.com/search/docs/appearance/structured-data/product-snippet "Product Snippet structured data — Google Search Central"

[3]: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links "Qualify your outbound links to Google — Google Search Central"
