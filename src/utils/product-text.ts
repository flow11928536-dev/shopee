/**
 * Separa headings e listas que foram armazenados em uma única linha.
 * O catálogo possui descrições antigas nesse formato compacto.
 */
export function prepareProductMarkdown(value: string | null | undefined): string {
  if (!value) return "";

  let prepared = value
    .replace(/\s+(#{1,6})\s+/g, "\n$1 ")
    .replace(/\s+([-*+] )/g, "\n$1")
    .replace(/\s+(\d+[.)] )/g, "\n$1")
    // Descrições antigas juntavam o título e o corpo na mesma linha.
    .replace(/(#{2,3}\s*(?:📌\s*)?(?:Introdução|Principais Benefícios|Especificações Técnicas|Conclusão))\s+/giu, "$1\n")
    .replace(/(#{2,3}\s*(?:📌\s*)?Conclusão)\s+A\s+/giu, "$1\n")
    .trim();

  // Em benefícios compactados, cada rótulo terminado por dois-pontos vira item próprio.
  const sections = prepared.split(/(?=^#{2,6}\s)/m);
  prepared = sections.map((section) => {
    if (!/^(?:#{2,6})\s*(?:📌\s*)?Principais Benefícios/iu.test(section.trim())) return section;
    return section.replace(/\s+(?=\*\*[^*]+:\*\*)/g, "\n- ");
  }).join("");
  return prepared;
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
    .replace(/^\s{0,3}#{1,6}\s*(?:📌\s*)?(Introdução|Principais Benefícios|Especificações Técnicas|Conclusão)\s*/gimu, "$1. ")
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/(?<=[A-Za-zÀ-ÿ0-9])\s+(?=(?:Introdução|Principais Benefícios|Especificações Técnicas|Conclusão)\b)/giu, ". ")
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
