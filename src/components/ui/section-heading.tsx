import type { ReactNode } from "react";
import { RevealItem } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import type { RichText as RichTextValue } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

/** Rótulo curto acima do título de cada seção. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-display text-base font-semibold text-mira-purple",
        className,
      )}
    >
      {children}
    </p>
  );
}

const titleSizes = {
  lg: "text-[clamp(32px,4vw,56px)] leading-[1.02]",
  md: "text-[clamp(30px,3.6vw,48px)] leading-[1.05]",
} as const;

interface SectionTitleProps {
  id: string;
  value: RichTextValue;
  size?: keyof typeof titleSizes;
  /** Destaque em roxo (padrão) ou só em negrito na cor do texto. */
  tinted?: boolean;
  className?: string;
}

/** h2 da seção: Josefin leve com o trecho de destaque em negrito. */
export function SectionTitle({
  id,
  value,
  size = "lg",
  tinted = true,
  className,
}: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={cn(
        "font-display font-light tracking-[-0.02em] text-balance",
        titleSizes[size],
        className,
      )}
    >
      <RichText
        value={value}
        strongClassName={tinted ? undefined : "text-current"}
      />
    </h2>
  );
}

interface SectionHeaderProps extends SectionTitleProps {
  eyebrow: string;
  intro?: string;
}

/**
 * Cabeçalho padrão: rótulo + título (2/3) e parágrafo de apoio (1/3). Os dois
 * blocos entram em sequência dentro da coreografia da seção.
 */
export function SectionHeader({
  eyebrow,
  intro,
  ...title
}: SectionHeaderProps) {
  return (
    <div className="grid gap-x-12 gap-y-4 lg:grid-cols-3 lg:items-end">
      <RevealItem className="flex flex-col gap-3.5 lg:col-span-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SectionTitle {...title} />
      </RevealItem>
      {intro && (
        <RevealItem
          as="p"
          className="text-[15px] leading-relaxed text-mira-muted"
        >
          {intro}
        </RevealItem>
      )}
    </div>
  );
}
