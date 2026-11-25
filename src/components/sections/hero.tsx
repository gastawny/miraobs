"use client";

import type { Variants } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ButtonLink } from "@/components/ui/button-link";
import { CountUp } from "@/components/ui/count-up";
import { EASE_OUT, growX, RevealItem, Stagger } from "@/components/ui/reveal";
import { hero, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** A foto "entra em foco": parte levemente ampliada e assenta (sem opacidade,
 *  para não atrasar o LCP). */
const photoFocus: Variants = {
  hidden: { scale: 1.08 },
  visible: { scale: 1, transition: { duration: 1.6, ease: EASE_OUT } },
};

/** Cantoneira do visor: entra afastada e "fecha" no enquadramento da pupila. */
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
    offset: { x: -40, y: -40 },
    className: "top-0 left-0 border-t-[3px] border-l-[3px]",
  },
  {
    offset: { x: 40, y: -40 },
    className: "top-0 right-0 border-t-[3px] border-r-[3px]",
  },
  {
    offset: { x: -40, y: 40 },
    className: "bottom-0 left-0 border-b-[3px] border-l-[3px]",
  },
  {
    offset: { x: 40, y: 40 },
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

/* Geometria da foto: em vez de `object-cover`, a foto é escalada e deslocada
 * para que a pupila (`hero.pupil`, na imagem) caia exatamente no alvo
 * (`hero.target`, no hero), em qualquer tamanho de tela. A escala é a menor
 * que ainda cobre o hero inteiro. `cqw`/`cqh` = medidas do hero (o backdrop é
 * um container de tamanho). */
const ratio = hero.image.height / hero.image.width;
const { pupil, target } = hero;
const coverX = Math.max(target.x / pupil.x, (1 - target.x) / (1 - pupil.x));
const coverY = Math.max(target.y / pupil.y, (1 - target.y) / (1 - pupil.y));
const pct = (n: number) => +(n * 100).toFixed(3);

/** `--w` = largura renderizada da foto. */
const backdropStyle = {
  "--w": `max(${pct(coverX)}cqw, ${pct(coverY / ratio)}cqh)`,
} as CSSProperties;

/** Quadro da foto (proporção da imagem) posicionado em relação ao hero. */
const photoFrameStyle: CSSProperties = {
  width: "var(--w)",
  height: `calc(var(--w) * ${ratio})`,
  left: `calc(${pct(target.x)}cqw - var(--w) * ${pupil.x})`,
  top: `calc(${pct(target.y)}cqh - var(--w) * ${+(ratio * pupil.y).toFixed(4)})`,
};

const visorStyle: CSSProperties = {
  left: `${pct(target.x)}%`,
  top: `${pct(target.y)}%`,
};

/** Foto full-bleed + véu roxo + visor centrado na pupila. */
function HeroBackdrop() {
  return (
    <Stagger
      trigger="mount"
      stagger={0.1}
      className="absolute inset-0 -z-10 [container-type:size]"
      style={backdropStyle}
    >
      <RevealItem
        variants={photoFocus}
        className="absolute inset-0 overflow-hidden bg-mira-purple"
      >
        <div className="absolute" style={photoFrameStyle}>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="(max-width: 767px) 210vw, 110vw"
            className="object-cover"
          />
        </div>
      </RevealItem>

      {/* Véu: uniforme até o tablet (o texto fica sobre o olho); no desktop
          escurece só o lado do texto e deixa a íris aparecer. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-mira-purple-dark/80 lg:bg-transparent lg:bg-linear-to-r lg:from-mira-purple-dark/95 lg:from-0% lg:via-mira-purple-dark/70 lg:via-40% lg:to-mira-purple-dark/0 lg:to-80%"
      />

      {/* Visor focando a pupila (só a partir de xl — abaixo disso falta espaço ao lado do texto).
          O anel acompanha o tamanho da pupila (≈7% da largura da foto). */}
      <Stagger
        trigger="mount"
        stagger={0.12}
        delay={0.5}
        aria-hidden="true"
        className="absolute size-[min(26vw,440px)] -translate-1/2 max-xl:hidden"
        style={visorStyle}
      >
        {corners.map((corner) => (
          <RevealItem
            key={corner.className}
            as="span"
            variants={cornerFocus}
            custom={corner.offset}
            className={cn(
              "absolute size-[18%] border-mira-white",
              corner.className,
            )}
          />
        ))}
        <RevealItem
          as="span"
          variants={ringFocus}
          className="absolute top-1/2 left-1/2 size-[calc(var(--w)*0.085)] -translate-1/2 rounded-full border-2 border-mira-white ring-1 ring-mira-purple/35"
        />
        <RevealItem
          as="span"
          variants={growY}
          className="absolute top-[22%] left-1/2 h-[56%] w-0.5 -translate-x-1/2 bg-[linear-gradient(var(--color-mira-white)_0_38%,transparent_38%_62%,var(--color-mira-white)_62%)]"
        />
        <RevealItem
          as="span"
          variants={growLine}
          className="absolute top-1/2 left-[22%] h-0.5 w-[56%] -translate-y-1/2 bg-[linear-gradient(90deg,var(--color-mira-white)_0_38%,transparent_38%_62%,var(--color-mira-white)_62%)]"
        />
      </Stagger>
    </Stagger>
  );
}

export function Hero() {
  return (
    <SectionWrapper
      section={sectionsById.topo}
      reveal={false}
      backdrop={<HeroBackdrop />}
      className="flex min-h-[clamp(560px,calc(100svh-5.5rem),820px)] items-center py-[clamp(40px,4vw,64px)]"
    >
      <Stagger
        trigger="mount"
        stagger={0.1}
        delay={0.1}
        className="flex max-w-[600px] flex-col gap-[22px]"
      >
        {/* Uma linha só, até em 320px: corpo e espaçamento encolhem no mobile. */}
        <RevealItem
          as="p"
          className="flex items-center gap-3.5 font-display text-[clamp(11px,3.4vw,14px)] font-semibold whitespace-nowrap text-mira-lilac uppercase tracking-[0.12em] sm:tracking-[0.24em]"
        >
          <RevealItem
            as="span"
            variants={growX}
            aria-hidden="true"
            className="h-0.5 w-12 bg-mira-lilac max-sm:hidden"
          />
          {hero.eyebrow}
        </RevealItem>
        <h1 className="font-display text-[clamp(40px,4.4vw,64px)] font-light leading-[0.98] tracking-[-0.03em]">
          <RevealItem as="span" className="block">
            {hero.titleLead}
          </RevealItem>{" "}
          <RevealItem as="span" className="block">
            <strong className="font-bold">{hero.titleAccent}</strong>
          </RevealItem>
        </h1>
        <RevealItem
          as="p"
          className="max-w-[500px] text-lg leading-relaxed text-mira-on-purple"
        >
          {hero.description}
        </RevealItem>
        <RevealItem className="flex flex-wrap items-center gap-x-[22px] gap-y-2.5">
          <ButtonLink
            href={hero.primaryCta.href}
            variant="light"
            size="lg"
            withTriangle
          >
            {hero.primaryCta.label}
          </ButtonLink>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex min-h-11 items-center font-display text-base font-semibold text-mira-white underline decoration-2 underline-offset-[6px] transition-colors hover:text-mira-lilac"
          >
            {hero.secondaryCta.label}
          </a>
        </RevealItem>
        <RevealItem
          as="dl"
          className="mt-2.5 flex flex-wrap gap-x-10 gap-y-5 border-t border-mira-purple-rule pt-[22px]"
        >
          {hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-0.5">
              <dt className="text-[13px] leading-snug text-mira-on-purple">
                {stat.label}
              </dt>
              <dd
                className={cn(
                  "font-display text-[34px] leading-none text-mira-white",
                  "light" in stat && stat.light ? "font-light" : "font-bold",
                )}
              >
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </RevealItem>
      </Stagger>
    </SectionWrapper>
  );
}
