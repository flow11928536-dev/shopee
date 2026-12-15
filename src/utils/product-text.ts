/**
 * Separa headings e listas que foram armazenados em uma única linha.
 * O catálogo possui descrições antigas nesse formato compacto.
 */
export function prepareProductMarkdown(value: string | null | undefined): string {
  if (!value) return "";

  return value
    .replace(/\s+(#{1,6})\s+/g, "\n$1 ")
    .replace(/\s+([-*+] )/g, "\n$1")
    .replace(/\s+(\d+[.)] )/g, "\n$1")
    .trim();
}

/**
 * Converte a descrição editorial em texto puro para uso em JSON-LD,
 * metadados e feeds. A versão Markdown continua sendo usada na renderização
 * visual server-side para preservar títulos, parágrafos e listas semânticas.
 */
export function cleanProductDescription(value: string | null | undefined): string {
  if (!value) return "";

  return prepareProductMarkdown(value)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/^\s{0,3}(?:[-*+] |\d+[.)] )/gm, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_~`]/g, "")
    .replace(/[📌✅]/gu, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function removeEditorialEmoji(value: string): string {
  return value.replace(/[📌✅]/gu, "").replace(/\s{2,}/g, " ").trim();
}
