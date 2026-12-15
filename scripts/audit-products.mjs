import fs from "node:fs";
import path from "node:path";
import { products } from "../src/data/products.ts";

const sourcePath = path.resolve("src/data/products.ts");
const source = fs.readFileSync(sourcePath, "utf8");
const descriptions = [...source.matchAll(/\bdescricao:\s*`([\s\S]*?)`\s*,/g)].map((match) => match[1].trim());
const long = descriptions.filter((description) => description.length > 400).length;
const short = descriptions.filter((description) => description.length > 0 && description.length <= 400).length;
const missing = products.length - descriptions.length;
const report = `# Relatório de curadoria do catálogo — Fase 5

Data da auditoria: ${new Date().toISOString().slice(0, 10)}

A fonte do catálogo é src/data/products.ts; não existe banco de dados ou migração SQL neste repositório. A contagem de produtos é feita a partir do catálogo carregado no build.

| Situação da descrição original | Quantidade |
| --- | ---: |
| Mais de 400 caracteres | ${long} |
| De 1 a 400 caracteres | ${short} |
| Sem descrição no registro | ${missing} |
| Total de produtos | ${products.length} |

Os registros sem descrição recebem no build uma descrição estruturada baseada somente em nome, marca, categoria, preço e atributos já preenchidos. Campos ausentes permanecem explicitamente como “não informado”; nenhuma medida, avaliação, material ou especificação foi inventada.

A descrição Markdown original é mantida somente para a apresentação semântica server-side. O campo textual normalizado é usado em JSON-LD, metadados e feeds.
`;

fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/catalogo-fase5.md", report);
console.log(report);
