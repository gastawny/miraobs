"use client";

import type { Variants } from "motion/react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import {
  EASE_OUT,
  RevealItem,
  Stagger,
  slideRight,
} from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { Triangle } from "@/components/ui/triangle";
import { method, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "metodo-titulo";

/*
 * Geometria (W = largura do diagrama): raio 0,33W, centros a ~0,2W do
 * centroide. Os círculos se sobrepõem o bastante para o "M.I.R.A." caber
 * inteiro na interseção dos três (centroide a 55,1% da altura). Paddings em %
 * são relativos a W e põem cada rótulo no meio da área só daquele círculo.
 */
const circle =
  "absolute box-border flex aspect-square w-[66%] rounded-full border-2";
const circleLabel = "font-display text-[clamp(15px,1.6vw,20px)] font-semibold";

/** Triangulação: os três círculos partem afastados e convergem na interseção. */
const converge: Variants = {
  hidden: ({ x, y }: { x: number; y: number }) => ({ opacity: 0, x, y }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 1.1, ease: EASE_OUT },
  },
};

/** O selo M.I.R.A. "carimba" no centro depois que os círculos se encontram. */
const stamp: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 16, delay: 0.5 },
  },
};

/** Cada passo entra e, em seguida, seus triângulos aparecem um a um. */
const step: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT,
      delayChildren: 0.25,
      staggerChildren: 0.12,
    },
  },
};

const pop: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 400, damping: 18 },
  },
};

export function Metodo() {
  return (
    <SectionWrapper
      section={sectionsById.metodo}
      labelledBy={TITLE_ID}
      className="flex flex-col gap-[clamp(40px,5vw,64px)]"
    >
      <div className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-5">
          <RevealItem>
            <Eyebrow>{method.eyebrow}</Eyebrow>
          </RevealItem>
          <Stagger
            as="h2"
            id={TITLE_ID}
            stagger={0.12}
            className="font-display text-[clamp(30px,3.6vw,52px)] leading-[1.08] font-light tracking-[-0.02em] [overflow-wrap:anywhere]"
          >
            {method.acronym.map((word) => (
              <RevealItem
                as="span"
                key={word.initial}
                variants={slideRight}
                className="block"
              >
                <strong className="font-bold text-mira-purple">
                  {word.initial}
                </strong>
                {word.rest}
              </RevealItem>
            ))}
          </Stagger>
          <RevealItem
            as="p"
            className="max-w-[520px] text-base leading-[1.65] text-mira-muted"
          >
            {method.body}
          </RevealItem>
        </div>

        <Stagger
          role="img"
          aria-label={method.diagram.label}
          stagger={0}
          className="relative aspect-[1/0.955] w-full max-w-[480px] justify-self-center"
        >
          <RevealItem
            variants={converge}
            custom={{ x: 0, y: -48 }}
            className={cn(
              circle,
              "top-0 left-[17%] justify-center border-mira-purple bg-mira-purple/16 pt-[15%]",
            )}
          >
            <span className={circleLabel}>{method.diagram.top}</span>
          </RevealItem>
          <RevealItem
            variants={converge}
            custom={{ x: -48, y: 28 }}
            className={cn(
              circle,
              "bottom-0 left-0 items-end border-mira-purple-light bg-mira-purple-light/16 pb-[23%] pl-[9%]",
            )}
          >
            <span className={circleLabel}>{method.diagram.left}</span>
          </RevealItem>
          <RevealItem
            variants={converge}
            custom={{ x: 48, y: 28 }}
            className={cn(
              circle,
              "right-0 bottom-0 items-end justify-end border-mira-purple bg-mira-purple/10 pr-[7%] pb-[23%]",
            )}
          >
            <span className={circleLabel}>{method.diagram.right}</span>
          </RevealItem>
          {/* Centroide da interseção dos três círculos. */}
          <span className="absolute top-[55.1%] left-1/2 -translate-1/2">
            <RevealItem
              as="span"
              variants={stamp}
              className="block font-display text-[clamp(17px,1.9vw,24px)] font-bold tracking-[0.06em] whitespace-nowrap text-mira-purple"
            >
              {method.diagram.center}
            </RevealItem>
          </span>
        </Stagger>
      </div>

      <Stagger
        as="ol"
        stagger={0.15}
        className="grid divide-y-2 divide-mira-purple md:grid-cols-3 md:divide-x-2 md:divide-y-0"
      >
        {method.steps.map((label, index) => {
          const last = index === method.steps.length - 1;
          return (
            <RevealItem
              as="li"
              key={label}
              variants={step}
              data-surface={last ? "purple" : undefined}
              className={cn(
                "flex flex-col gap-2.5 px-6 pt-6 pb-[26px]",
                last ? "bg-mira-purple text-mira-white" : "bg-mira-white",
              )}
            >
              {/* 1, 2 e 3 triângulos: a progressão do método. */}
              <span className="flex gap-1">
                {method.steps.slice(0, index + 1).map((marker) => (
                  <RevealItem
                    as="span"
                    key={marker}
                    variants={pop}
                    className="flex origin-bottom"
                  >
                    <Triangle
                      className={cn(
                        "h-5 w-3.5",
                        last ? "text-mira-white" : "text-mira-purple",
                      )}
                    />
                  </RevealItem>
                ))}
              </span>
              <span className="font-display text-[22px] leading-[1.2] font-semibold">
                {label}
              </span>
            </RevealItem>
          );
        })}
      </Stagger>
    </SectionWrapper>
  );
}
