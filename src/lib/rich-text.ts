/**
 * Texto com trechos em destaque, usado nos títulos e frases da LP
 * ("Três frentes, **um mesmo propósito.**"). Strings simples saem como texto
 * corrido; `{ strong }` vira `<strong>`. Renderizado por `<RichText>`.
 */
export type RichText = readonly (string | { readonly strong: string })[];

/** Versão em texto puro (metadata, JSON-LD, aria-label). */
export function toPlainText(value: RichText): string {
  return value
    .map((part) => (typeof part === "string" ? part : part.strong))
    .join("");
}
