

## Avaliação da análise V-Nice — etapa de 15/12/2026

A análise recebida foi avaliada ponto a ponto. Foram aceitas as recomendações sustentadas pelo código e por evidência: remover disponibilidade/validade/preenchimento temporal não comprovados do schema de produto; não exibir defeito genérico quando não há defeito documentado; não atribuir teste pessoal ao autor em todos os 197 produtos; corrigir a imagem existente do schema `Person`; e marcar CTAs afiliados com `sponsored nofollow noopener noreferrer`.

O template de produto não usa mais `availability: InStock`, `priceValidUntil` calculado, `dateModified` global ou a constante `UPDATED_AT`. O preço é apresentado como referência do catálogo e acompanhado de orientação para confirmação no anúncio atual. O bloco genérico de defeito foi substituído por perguntas de conferência antes da compra.

Também foram corrigidos os links afiliados identificados em `src/app/guia/[slug]/page.tsx`, `src/app/guia/melhores-poltronas/page.tsx` e `src/app/moveis-gamer/page.tsx`. A imagem do autor em `/sobre` agora aponta para `/montadores/francisco-marilia.jpg`, que existe no projeto.

Foram rejeitadas ou adiadas recomendações que não seriam tecnicamente necessárias ou que criariam risco: criar uma segunda página `/como-avaliamos` quando já existe `/como-avaliamos-os-produtos`; tratar `llms.txt` como requisito ou fator especial de ranking; criar schema especial para AI Overviews; reescrever automaticamente os 197 produtos; inventar reviews, testes, fotos ou credenciais; e usar `noindex` em massa para esconder lacunas.

A auditoria de produtos em `reports/auditoria-produtos-2026-12-15.csv` é apenas uma triagem heurística. Ela marcou 174 produtos como `thin_provavel` e 23 como `revisar_prioridade`, mas não autoriza textos automáticos: qualquer aprofundamento deve usar dados reais por produto e revisão editorial humana. As decisões completas e as fontes oficiais estão em `reports/decisoes-auditoria-vnice-2026-12-15.md` e `reports/fontes-oficiais-vnice-2026-12-15.md`.

Nesta etapa, `npx tsc --noEmit`, `npm run build`, `node scripts/test-sitemap.mjs` e `git diff --check` passaram. A auditoria do HTML exportado confirmou a ausência dos campos inventados e do texto genérico removido.
