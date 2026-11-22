import type { RichText as RichTextValue } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

interface RichTextProps {
  value: RichTextValue;
  /** Classes do `<strong>` (padrão: negrito roxo). */
  strongClassName?: string;
}

/** Renderiza um `RichText` de `site-config.ts` (texto + trechos em destaque). */
export function RichText({ value, strongClassName }: RichTextProps) {
  return value.map((part) =>
    typeof part === "string" ? (
      part
    ) : (
      <strong
        key={part.strong}
        className={cn("font-bold text-mira-purple", strongClassName)}
      >
        {part.strong}
      </strong>
    ),
  );
}
