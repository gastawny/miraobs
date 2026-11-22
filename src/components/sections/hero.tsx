"use client";

import type { Variants } from "motion/react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ButtonLink } from "@/components/ui/button-link";
import { CountUp } from "@/components/ui/count-up";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import {
  clipUp,
  EASE_OUT,
  growX,
  RevealItem,
  Stagger,
  scaleIn,
  slideRight,
} from "@/components/ui/reveal";
import { Triangle } from "@/components/ui/triangle";
import { hero, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Cantoneira do visor: entra afastada e "fecha" no enquadramento. */
const cornerFocus: Variants = {
  hidden: ({ x, y }: { x: number; y: number }) => ({ opacity: 0, x, y }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

const corners = [
  {
    offset: { x: -28, y: -28 },
    className: "top-0 left-0 border-t-[3px] border-l-[3px]",
  },
  {
    offset: { x: 28, y: -28 },
    className: "top-0 right-0 border-t-[3px] border-r-[3px]",
  },
  {
    offset: { x: -28, y: 28 },
    className: "bottom-0 left-0 border-b-[3px] border-l-[3px]",
  },
  {
    offset: { x: 28, y: 28 },
    className: "right-0 bottom-0 border-r-[3px] border-b-[3px]",
  },
];

/** Mira: o anel entra grande e assenta; as linhas crescem do centro. */
const ringFocus: Variants = {
  hidden: { opacity: 0, scale: 1.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

const growY: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.7, ease: EASE_OUT } },
};

const growLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.7, ease: EASE_OUT } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
};

export function Hero() {
  return (
    <SectionWrapper
      section={sectionsById.topo}
      reveal={false}
      className="pt-[clamp(32px,5vw,64px)] pb-[clamp(48px,5vw,72px)]"
    >
      <div className="grid items-center gap-x-[72px] gap-y-14 lg:grid-cols-2">
        <Stagger
          trigger="mount"
          stagger={0.1}
          delay={0.1}
          className="flex flex-col gap-[26px]"
        >
          <RevealItem
            as="p"
            className="flex items-center gap-3.5 font-display text-sm font-semibold uppercase tracking-[0.24em] text-mira-purple"
          >
            <RevealItem
              as="span"
              variants={growX}
              aria-hidden="true"
              className="h-0.5 w-12 bg-mira-purple"
            />
            {hero.eyebrow}
          </RevealItem>
          <h1 className="font-display text-[clamp(44px,5.8vw,88px)] font-light leading-[0.98] tracking-[-0.03em]">
            <RevealItem as="span" className="block">
              {hero.titleLead}
            </RevealItem>{" "}
            <RevealItem as="span" className="block">
              <strong className="font-bold text-mira-purple">
                {hero.titleAccent}
              </strong>
            </RevealItem>
          </h1>
          <RevealItem
            as="p"
            className="max-w-[500px] text-lg leading-relaxed text-mira-muted"
          >
            {hero.description}
          </RevealItem>
          <RevealItem className="flex flex-wrap items-center gap-x-[22px] gap-y-2.5">
            <ButtonLink href={hero.primaryCta.href} size="lg" withTriangle>
              {hero.primaryCta.label}
            </ButtonLink>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-11 items-center font-display text-base font-semibold text-mira-purple underline decoration-2 underline-offset-[6px] hover:text-mira-purple-dark"
            >
              {hero.secondaryCta.label}
            </a>
          </RevealItem>
          <RevealItem
            as="dl"
            className="mt-2.5 flex flex-wrap gap-x-10 gap-y-5 border-t border-mira-line pt-[22px]"
          >
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-0.5">
                <dt className="text-[13px] leading-snug text-mira-muted">
                  {stat.label}
                </dt>
                <dd
                  className={cn(
                    "font-display text-[34px] leading-none text-mira-purple",
                    "light" in stat && stat.light ? "font-light" : "font-bold",
                  )}
                >
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </RevealItem>
        </Stagger>

        {/* Composição: foto com cantoneiras de visor e mira de observação.
            Entra como um visor focando: foto revela, cantoneiras fecham,
            mira assenta e os elementos de apoio chegam por último. */}
        <Stagger
          trigger="mount"
          stagger={0.12}
          delay={0.25}
          className="relative aspect-[4/4.6] w-full max-w-[540px] justify-self-center"
        >
          <RevealItem variants={clipUp} className="absolute inset-[22px]">
            <PlaceholderImage
              label={hero.mainPhotoLabel}
              className="size-full"
            />
          </RevealItem>
          {corners.map((corner) => (
            <RevealItem
              key={corner.className}
              as="span"
              variants={cornerFocus}
              custom={corner.offset}
              aria-hidden="true"
              className={cn(
                "absolute size-16 border-mira-purple",
                corner.className,
              )}
            />
          ))}
          {/* Mira (crosshair). */}
          <RevealItem
            as="span"
            variants={ringFocus}
            aria-hidden="true"
            className="absolute top-[46%] left-1/2 size-[84px] -translate-1/2 rounded-full border-2 border-mira-white ring-1 ring-mira-purple/35"
          />
          <RevealItem
            as="span"
            variants={growY}
            aria-hidden="true"
            className="absolute top-[calc(46%-70px)] left-1/2 h-[140px] w-0.5 -translate-x-1/2 bg-[linear-gradient(var(--color-mira-white)_0_38%,transparent_38%_62%,var(--color-mira-white)_62%)]"
          />
          <RevealItem
            as="span"
            variants={growLine}
            aria-hidden="true"
            className="absolute top-[46%] left-[calc(50%-70px)] h-0.5 w-[140px] -translate-y-1/2 bg-[linear-gradient(90deg,var(--color-mira-white)_0_38%,transparent_38%_62%,var(--color-mira-white)_62%)]"
          />
          <RevealItem
            as="span"
            variants={slideRight}
            className="absolute top-10 left-[22px] bg-mira-purple px-3.5 py-2 font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-mira-white"
          >
            {hero.badge}
          </RevealItem>
          <RevealItem
            variants={scaleIn}
            className="absolute bottom-[9%] -left-7 aspect-square w-[38%] max-sm:left-0"
          >
            <PlaceholderImage
              label={hero.secondaryPhotoLabel}
              className="size-full rounded-full border-8 border-mira-white bg-mira-lilac"
            />
          </RevealItem>
          <RevealItem
            as="span"
            variants={rise}
            className="absolute right-11 bottom-11 flex"
          >
            <Triangle className="h-[72px] w-[52px] text-mira-purple" />
          </RevealItem>
        </Stagger>
      </div>
    </SectionWrapper>
  );
}
