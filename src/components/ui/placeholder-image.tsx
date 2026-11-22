import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  /** Descrição lida por leitores de tela. */
  label: string;
  /** Legenda visível (ex.: "Foto · embalagens"). */
  caption?: string;
  tone?: "light" | "dark";
  /** Forma, tamanho e posição da legenda (flex) via utilitários. */
  className?: string;
}

/**
 * Espaço reservado para foto (hachurado lilás). Ao receber as fotos reais,
 * trocar por `<Image>` com `alt` descritivo e representatividade/diversidade.
 */
export function PlaceholderImage({
  label,
  caption,
  tone = "light",
  className,
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "box-border flex",
        tone === "dark" ? "hatch-dark" : "hatch",
        className,
      )}
    >
      {caption && (
        <span className="bg-mira-white px-2 py-1 text-xs font-bold text-mira-purple">
          {caption}
        </span>
      )}
    </div>
  );
}
