# Decisões sobre a análise da V-Nice

**Data:** 15 de dezembro de 2026  
**Site:** Loja de Móveis Marília  
**Repositório:** `flow11928536-dev/shopee`

## Conclusão executiva

A análise da V-Nice identificou riscos reais de qualidade editorial e transparência afiliada, mas misturou esses riscos com recomendações que não são requisitos do Google. Foram implementadas as correções de baixo risco sustentadas pelo código e por dados existentes. Não foi feita reescrita em massa de produtos, porque isso exigiria fontes reais por item e poderia criar afirmações inventadas.

O site permanece tecnicamente indexável. A indexação de cada URL não é garantida pelo Google, mas há páginas já indexadas e desempenho orgânico observado no Search Console. O site não é automaticamente classificado como “segunda categoria” apenas por usar links afiliados; o risco depende de o conteúdo agregar valor suficiente e ser transparente.

## Recomendações aceitas e implementadas

### 1. Corrigir sinais de disponibilidade e validade que não estavam comprovados

**Aceita.** O template de produto gerava `availability: InStock`, `priceValidUntil` calculado e `dateModified` com uma data global para todas as páginas, sem dados por produto que sustentassem essas declarações. Esses campos foram removidos. O texto também deixou de afirmar uma data de atualização universal.

A página agora informa que o preço é referência do catálogo e que preço, frete, prazo, estoque e condições devem ser confirmados no anúncio atual. Isso evita transformar ausência de dado em fato estruturado.

### 2. Não exibir defeito genérico sem defeito documentado

**Aceita.** O bloco “Defeito conhecido ou risco a investigar” foi substituído por “O que conferir antes de comprar” e “Perguntas que ficam para o anúncio”. A redação orienta a verificação sem insinuar ocorrência de defeito.

### 3. Não atribuir experiência pessoal a todos os 197 produtos

**Aceita como regra editorial; não foi necessária uma alteração em massa no template nesta etapa.** O catálogo contém somente duas notas de montagem específicas. A existência de um autor/montador não comprova teste individual de todos os itens. A revisão de produto deve declarar quando não houve teste direto e usar apenas evidência documentada.

### 4. Corrigir o caminho da imagem da entidade Person

**Aceita.** O schema de `/sobre` apontava para `/foto-francisco.jpg`, arquivo inexistente. Foi corrigido para `/montadores/francisco-marilia.jpg`, arquivo presente no projeto.

### 5. Completar a identificação dos links afiliados

**Aceita.** Os CTAs de oferta identificados nos guias e na página de móveis gamer passaram a usar `rel="sponsored nofollow noopener noreferrer"`. Links editoriais e citações que não são ofertas afiliadas não receberam `sponsored` por engano.

### 6. Manter HTML principal renderizado no export estático

**Aceita.** O conteúdo principal continua sendo gerado pelo App Router e exportado estaticamente. A validação confirmou páginas de produto compiladas e respostas HTTP 200 no teste local do sitemap.

## Recomendações rejeitadas ou adiadas

### 1. Criar `/como-avaliamos` como nova página

**Rejeitada como duplicação.** O projeto já possui `/como-avaliamos-os-produtos`, com método, limites, transparência sobre afiliados e indicação de quando não houve teste direto. Criar outra URL semelhante aumentaria duplicação sem acrescentar evidência.

### 2. Criar ou tratar `llms.txt` como requisito de ranking

**Rejeitada como requisito de SEO Google.** Os arquivos auxiliares podem existir para compatibilidade experimental com outros agentes, mas o Google não usa `llms.txt` como mecanismo especial de indexação ou classificação. Não foi atribuído a esses arquivos um efeito que eles não têm.

### 3. Adicionar schema especial para AI Overviews ou “otimização para IA”

**Rejeitada.** Não existe marcação especial que garanta presença em AI Overviews. O caminho correto é manter rastreabilidade, HTML semântico, conteúdo útil, dados estruturados válidos quando aplicáveis e indexabilidade normal.

### 4. Reescrever automaticamente os 197 produtos

**Adiada e explicitamente não implementada.** A auditoria CSV é uma triagem heurística: marcou 174 itens como `thin_provavel` e 23 como `revisar_prioridade`, mas isso não substitui revisão humana. Sem medidas, materiais, instruções, testes, fotos próprias ou fontes específicas por produto, produzir textos uniformes criaria risco de conteúdo raso, escalado ou factualidade inventada.

A próxima revisão deve priorizar poucos produtos com dados reais, registrar a fonte e preservar a declaração de lacunas quando a informação não existir.

### 5. Inventar avaliações, depoimentos, fotos, testes ou credenciais

**Rejeitada integralmente.** Não há autorização nem evidência para isso. Também não foi criado autor fictício, review artificial ou experiência de primeira mão não documentada.

### 6. Aplicar `noindex` em massa para esconder páginas fracas

**Rejeitada como solução automática.** `noindex` só deve ser usado em decisão editorial documentada. O objetivo é melhorar o valor real das páginas, não esconder o problema dos robôs.

### 7. Alterar slugs, URLs, canonicals ou parâmetros afiliados sem necessidade

**Rejeitada nesta etapa.** As URLs públicas e os parâmetros existentes foram preservados. A única exceção histórica é o redirect já documentado de `/guia/mesas` para o guia atual correspondente.

## Validação técnica desta etapa

- `npx tsc --noEmit`: passou.
- `npm run build`: passou.
- `node scripts/test-sitemap.mjs`: passou com as URLs do sitemap respondendo HTTP 200 no servidor local.
- `git diff --check`: passou.
- Auditoria do HTML de produtos exportado: não encontrou `priceValidUntil`, `InStock`, `dateModified` global, `UPDATED_AT` nem o bloco genérico de defeito.
- O relatório [auditoria-produtos-2026-12-15.csv](./auditoria-produtos-2026-12-15.csv) continua sendo triagem heurística, não veredito editorial.

## Fontes oficiais

As conclusões sobre Google, conteúdo útil, spam, afiliados e UX para agentes estão resumidas em [fontes-oficiais-vnice-2026-12-15.md](./fontes-oficiais-vnice-2026-12-15.md), com URLs oficiais consultadas.
