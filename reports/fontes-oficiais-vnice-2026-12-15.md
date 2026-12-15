# Fontes oficiais consultadas — análise V-Nice

Data da consulta: 15 de dezembro de 2026.

## Google: AI features
URL: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Pontos usados: páginas precisam estar indexadas e elegíveis para snippets; práticas técnicas normais de Search continuam válidas; HTML semântico ajuda, mas não há exigência de código perfeito; Google processa JavaScript quando não bloqueado; Search Console deve incluir o site nos recursos generativos; indexação e exibição não são garantidas; `llms.txt` e arquivos semelhantes não são usados pela Google Search; não existe schema especial para AI Overviews; dados estruturados continuam úteis para rich results, não são requisito de IA.

## Google: spam policies
URL: https://developers.google.com/search/docs/essentials/spam-policies

Pontos usados: thin affiliation é um risco quando a página não agrega valor; doorway abuse envolve páginas semelhantes criadas para consultas específicas e que levam a uma parte útil do site; scaled content abuse inclui muitas páginas não originais com pouco valor, independentemente de serem geradas por IA ou outro método; cloaking e links/redirects enganosos são proibidos.

## Google: helpful content
URL: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

Pontos usados: conteúdo people-first deve acrescentar informação original, análise ou pesquisa; não deve simplesmente copiar ou reescrever outras fontes; é útil deixar claro quem criou o conteúdo e qual experiência está envolvida; não há comprimento ideal de texto; experiência em primeira mão só deve ser demonstrada quando real e documentada.

## web.dev: agent-friendly UX
URL: https://web.dev/articles/ai-agent-site-ux

Pontos usados: HTML semântico, árvore de acessibilidade, links e botões reais, labels associados, ausência de overlays transparentes, layout estável e controles visíveis ajudam agentes e usuários; WebMCP é uma proposta em desenvolvimento, não requisito de ranking.

## Decisões

- A auditoria dos 197 produtos é válida e foi gerada como triagem heurística, não como julgamento editorial final.
- Reescrever 197 descrições automaticamente não é seguro sem fontes de medidas, montagem e experiência real.
- A página `/como-avaliamos-os-produtos` já existe e cobre método, limites, transparência e ausência de teste quando aplicável; não foi criada uma segunda URL duplicada.
- `llms.txt` pode continuar por compatibilidade com outros agentes, mas não melhora a classificação no Google.
- Não foi criada uma entidade de autor nova: `/sobre` já contém Person e a foto do schema foi corrigida para o arquivo existente.
