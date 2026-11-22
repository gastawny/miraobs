"use client";

import {
  type MotionValue,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { RichText } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

interface Token {
  id: string;
  text: string;
  strong: boolean;
  /** Espaço em branco — não anima. */
  space: boolean;
}

/** Quebra o RichText em palavras e espaços, preservando o texto original. */
function tokenize(value: RichText): Token[] {
  const tokens: Token[] = [];
  let n = 0;
  for (const part of value) {
    const strong = typeof part !== "string";
    const text = strong ? part.strong : part;
    for (const piece of text.split(/(\s+)/)) {
      if (!piece) continue;
      n += 1;
      tokens.push({
        id: `t${n}`,
        text: piece,
        strong,
        space: /^\s+$/.test(piece),
      });
    }
  }
  return tokens;
}

interface ScrollWordsProps {
  value: RichText;
  strongClassName?: string;
}

/**
 * Frase que "acende" palavra a palavra conforme a rolagem (só opacidade —
 * seguro para "reduzir movimento"). Termina 100% opaca quando o bloco chega
 * a ~40% da altura da tela.
 */
export function ScrollWords({ value, strongClassName }: ScrollWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.4"],
  });
  const tokens = tokenize(value);
  const words = tokens.filter((token) => !token.space);

  return (
    <span ref={ref}>
      {tokens.map((token) => {
        if (token.space) return token.text;
        const index = words.indexOf(token);
        return (
          <Word
            key={token.id}
            token={token}
            progress={scrollYProgress}
            range={[index / words.length, (index + 1) / words.length]}
            strongClassName={strongClassName}
          />
        );
      })}
    </span>
  );
}

function Word({
  token,
  progress,
  range,
  strongClassName,
}: {
  token: Token;
  progress: MotionValue<number>;
  range: [number, number];
  strongClassName?: string;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const Tag = token.strong ? motion.strong : motion.span;
  return (
    <Tag
      data-reveal=""
      style={{ opacity }}
      className={cn(
        token.strong && "font-bold text-mira-purple",
        token.strong && strongClassName,
      )}
    >
      {token.text}
    </Tag>
  );
}
