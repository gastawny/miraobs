"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { EASE_OUT } from "@/components/ui/reveal";

interface CountUpProps {
  /** Ex.: "12+" — conta até o número e mantém o sufixo. Sem número, só exibe. */
  value: string;
  duration?: number;
}

/**
 * Contagem de 0 até o número ao entrar na tela. O SSR já sai com o valor
 * final (SEO / sem JS), e leitores de tela leem sempre o valor real.
 */
export function CountUp({ value, duration = 1.6 }: CountUpProps) {
  const match = /^(\d+)(.*)$/.exec(value);
  const numeric = match !== null;
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduce = useReducedMotion();
  const count = useMotionValue(target);
  const text = useTransform(count, (n) => `${Math.round(n)}${suffix}`);

  useEffect(() => {
    if (!numeric) return;
    if (reduce) {
      count.set(target);
      return;
    }
    if (!inView) {
      count.set(0);
      return;
    }
    const controls = animate(count, target, { duration, ease: EASE_OUT });
    return () => controls.stop();
  }, [numeric, reduce, inView, count, target, duration]);

  if (!numeric) return value;

  return (
    <>
      <span className="sr-only">{value}</span>
      <motion.span ref={ref} aria-hidden="true">
        {text}
      </motion.span>
    </>
  );
}
