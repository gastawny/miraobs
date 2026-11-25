import type { ReactNode } from "react";
import { IconExternal } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Link para fora do site: abre em nova aba, avisa leitores de tela e marca o
 * destino com a seta ↗. Cor e tipografia vêm de `className`. `relative`
 * prende o aviso `sr-only` (absoluto) ao link — sem isso, dentro de um trilho
 * com rolagem horizontal ele escapa do corte e estica a página.
 */
export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative inline-flex items-center gap-1 underline decoration-1 underline-offset-4 transition-colors",
        className,
      )}
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
      <IconExternal className="size-3.5 shrink-0" />
    </a>
  );
}
