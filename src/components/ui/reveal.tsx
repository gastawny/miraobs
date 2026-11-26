"use client";

import { type HTMLMotionProps, motion, type Variants } from "motion/react";
import type { Ref } from "react";

/**
 * Primitivos de animação de entrada (motion). Todos usam os rótulos de variant
 * `hidden` → `visible`, então se encaixam por propagação:
 *
 * - `SectionWrapper` e `Stagger` são orquestradores: disparam ao entrar na
 *   tela (ou ao montar) e escalonam os descendentes `RevealItem`.
 * - `RevealItem` é o que de fato anima (padrão: `fadeUp`).
 *
 * `MotionConfig reducedMotion="user"` (providers.tsx) desliga transform/layout
 * para quem pede menos movimento — sobra só a opacidade. Sem JS, o
 * `<noscript>` do layout zera os estados iniciais via `[data-reveal]`.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const enter = { duration: 0.7, ease: EASE_OUT };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: enter },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: enter },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: enter },
};

/** Cresce na horizontal a partir da esquerda (linhas, faixas). */
export const growX: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: EASE_OUT } },
};

/** Revela de baixo para cima com clip-path (fotos, formas). */
export const clipUp: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease: EASE_OUT },
  },
};

/** Revela da esquerda para a direita com clip-path. */
export const clipRight: Variants = {
  hidden: { clipPath: "inset(0% 100% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease: EASE_OUT },
  },
};

const tags = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  dl: motion.dl,
};

type Tag = keyof typeof tags;

type MotionTagProps = Omit<HTMLMotionProps<"div">, "ref"> & {
  as?: Tag;
  /** React 19: `ref` é prop comum (ex.: observar o bloco na troca automática). */
  ref?: Ref<HTMLDivElement>;
};

/** Elemento que anima ao receber `visible` do orquestrador mais próximo. */
export function RevealItem({
  as = "div",
  variants = fadeUp,
  ...props
}: MotionTagProps) {
  const Component = tags[as] as typeof motion.div;
  return <Component data-reveal="" variants={variants} {...props} />;
}

interface StaggerProps extends MotionTagProps {
  /** Intervalo entre cada filho, em segundos. */
  stagger?: number;
  /** Atraso antes do primeiro filho, em segundos. */
  delay?: number;
  /** `view`: ao entrar na tela (padrão). `mount`: ao carregar. */
  trigger?: "view" | "mount";
}

/** Orquestrador com gatilho próprio — use em listas longas ou blocos altos. */
export function Stagger({
  as = "div",
  stagger = 0.08,
  delay = 0,
  trigger = "view",
  ...props
}: StaggerProps) {
  const Component = tags[as] as typeof motion.div;
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
  const triggerProps =
    trigger === "mount"
      ? { animate: "visible" }
      : {
          whileInView: "visible",
          viewport: { once: true, margin: "0px 0px -80px 0px" },
        };

  return (
    <Component
      initial="hidden"
      variants={variants}
      {...triggerProps}
      {...props}
    />
  );
}
