# Relatório de curadoria do catálogo — Fase 5

Data da auditoria: 2026-12-15

A fonte do catálogo é src/data/products.ts; não existe banco de dados ou migração SQL neste repositório. A contagem de produtos é feita a partir do catálogo carregado no build.

| Situação da descrição original | Quantidade |
| --- | ---: |
| Mais de 400 caracteres | 173 |
| De 1 a 400 caracteres | 0 |
| Sem descrição no registro | 24 |
| Total de produtos | 197 |

Os registros sem descrição recebem no build uma descrição estruturada baseada somente em nome, marca, categoria, preço e atributos já preenchidos. Campos ausentes permanecem explicitamente como “não informado”; nenhuma medida, avaliação, material ou especificação foi inventada.

A descrição Markdown original é mantida somente para a apresentação semântica server-side. O campo textual normalizado é usado em JSON-LD, metadados e feeds.
