"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import type { SectionDef, SectionTheme } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const themeClasses: Record<SectionTheme, string> = {
  light: "bg-mira-white text-mira-ink",
  mist: "bg-mira-mist text-mira-ink",
  purple: "bg-mira-purple text-mira-white",
};

interface SectionWrapperProps {
  /** Registro da seção em `site-config.ts` (id + tema). */
  section: SectionDef;
  /** id do título da seção — vira o nome acessível da região. */
  labelledBy?: string;
  /** Orquestra a entrada dos `RevealItem`. Desligar se a seção tem gatilho próprio. */
  reveal?: boolean;
  /** Classes do container interno (sobrescrevem padding/largura). */
  className?: string;
  /** Camadas full-bleed atrás do conteúdo (ex.: foto de fundo + véu). */
  backdrop?: ReactNode;
  /** Conteúdo full-bleed depois do container (ex.: faixas decorativas). */
  trailing?: ReactNode;
  children: ReactNode;
}

/** Só orquestra: quem anima são os `RevealItem` dentro da seção. */
const orchestrate: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const containerClass =
  "mx-auto w-full max-w-[var(--container-max)] px-5 py-[clamp(72px,8vw,112px)] md:px-10 xl:px-14";

/**
 * Full-bleed section with a themed flat background. Every home section should
 * be wrapped by this component. With `reveal`, the inner container triggers
 * once on view and staggers its `RevealItem` descendants (see ui/reveal.tsx).
 */
export function SectionWrapper({
  section,
  labelledBy,
  reveal = true,
  className,
  backdrop,
  trailing,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={section.id}
      aria-labelledby={labelledBy}
      data-section-theme={section.theme}
      className={cn(
        "w-full",
        backdrop && "relative isolate",
        themeClasses[section.theme],
      )}
    >
      {backdrop}
      {reveal ? (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          variants={orchestrate}
          data-section-content=""
          className={cn(containerClass, className)}
        >
          {children}
        </motion.div>
      ) : (
        <div data-section-content="" className={cn(containerClass, className)}>
          {children}
        </div>
      )}
      {trailing}
    </section>
  );
}
