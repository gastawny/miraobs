import { cn } from "@/lib/utils";

const shapes = {
  up: "[clip-path:polygon(50%_0,100%_100%,0_100%)]",
  right: "[clip-path:polygon(0_0,100%_50%,0_100%)]",
} as const;

interface TriangleProps {
  direction?: keyof typeof shapes;
  /** Tamanho e cor via utilitários (`h-* w-*`, `text-*`/`bg-*`). */
  className?: string;
}

/**
 * Triângulo da marca (o "A" do logo) — motivo visual de CTAs, listas e
 * marcadores. Puramente decorativo. Pinta com `currentColor` por padrão.
 */
export function Triangle({ direction = "up", className }: TriangleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-3 w-[9px] shrink-0 bg-current",
        shapes[direction],
        className,
      )}
    />
  );
}
