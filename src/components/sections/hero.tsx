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
 * para que a pupila (`hero.pupil`, na imagem) caia exatamente no alvo do
 * quadro (`hero.targets`), em qualquer tamanho de tela. A escala é a menor que
 * cobre o quadro (ou `zoom` × a largura dele). `cqw`/`cqh` = medidas do quadro
 * (container de tamanho). Mobile e desktop têm alvos próprios: os valores vão
 * em variáveis CSS e `mediaVars` escolhe o par ativo por breakpoint. */
const ratio = hero.image.height / hero.image.width;
const { pupil, targets } = hero;
const pct = (n: number) => String(+(n * 100).toFixed(3));

function photoWidth({ x, y, zoom }: { x: number; y: number; zoom: number }) {
  const coverX = Math.max(zoom, x / pupil.x, (1 - x) / (1 - pupil.x));
  const coverY = Math.max(y / pupil.y, (1 - y) / (1 - pupil.y));
  return `max(${pct(coverX)}cqw, ${pct(coverY / ratio)}cqh)`;
}

const mediaStyle = {
  "--w-m": photoWidth(targets.mobile),
  "--w-d": photoWidth(targets.desktop),
  "--tx-m": pct(targets.mobile.x),
  "--ty-m": pct(targets.mobile.y),
  "--tx-d": pct(targets.desktop.x),
  "--ty-d": pct(targets.desktop.y),
} as CSSProperties;

/** `--w` = largura renderizada da foto; `--tx`/`--ty` = alvo da pupila (%). */
const mediaVars =
  "[--w:var(--w-m)] [--tx:var(--tx-m)] [--ty:var(--ty-m)] lg:[--w:var(--w-d)] lg:[--tx:var(--tx-d)] lg:[--ty:var(--ty-d)]";

/** Quadro da foto (proporção da imagem) posicionado em relação ao quadro. */
const photoFrameStyle: CSSProperties = {
  width: "var(--w)",
  height: `calc(var(--w) * ${ratio})`,
  left: `calc(var(--tx) * 1cqw - var(--w) * ${pupil.x})`,
  top: `calc(var(--ty) * 1cqh - var(--w) * ${+(ratio * pupil.y).toFixed(4)})`,
};

const visorStyle: CSSProperties = {
  left: "calc(var(--tx) * 1%)",
  top: "calc(var(--ty) * 1%)",
};

/**
 * Foto + véu + visor centrado na pupila. Mobile: faixa no topo que se
 * dissolve no roxo (o texto vem abaixo, sem véu por cima). Desktop: foto no
 * hero inteiro com véu lateral do lado do texto.
 */
function HeroBackdrop() {
  return (
    <Stagger
      trigger="mount"
      stagger={0.1}
      className="absolute inset-0 -z-10 bg-mira-purple-dark"
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-[min(42svh,400px)] [container-type:size] lg:bottom-0 lg:h-auto",
          mediaVars,
        )}
        style={mediaStyle}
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
              sizes="(max-width: 1023px) 230vw, 110vw"
              className="object-cover"
            />
          </div>
        </RevealItem>

        {/* Véu: no mobile a faixa se dissolve no roxo de baixo; no desktop
            escurece só o lado do texto e deixa a íris aparecer. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-mira-purple-dark/25 via-mira-purple-dark/5 via-50% to-mira-purple-dark lg:bg-linear-to-r lg:from-mira-purple-dark/95 lg:from-0% lg:via-mira-purple-dark/70 lg:via-40% lg:to-mira-purple-dark/0 lg:to-80%"
        />

        {/* Visor focando a pupila. Some entre lg e xl, onde encostaria no
            texto. O anel acompanha o tamanho da pupila (≈7% da largura da
            foto). */}
        <Stagger
          trigger="mount"
          stagger={0.12}
          delay={0.5}
          aria-hidden="true"
          className="absolute size-[56cqw] max-h-[80cqh] max-w-[80cqh] -translate-1/2 lg:size-[min(26vw,440px)] lg:max-h-none lg:max-w-none lg:max-xl:hidden"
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
      </div>
    </Stagger>
  );
}

export function Hero() {
  return (
    <SectionWrapper
      section={sectionsById.topo}
      reveal={false}
      backdrop={<HeroBackdrop />}
      className="flex pt-[calc(min(42svh,400px)-2.5rem)] pb-12 lg:min-h-[clamp(560px,calc(100svh-5.5rem),820px)] lg:items-center lg:py-[clamp(40px,4vw,64px)]"
    >
      <Stagger
        trigger="mount"
        stagger={0.1}
        delay={0.1}
        className="flex w-full max-w-[600px] flex-col gap-5 sm:gap-[22px]"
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
          className="max-w-[500px] text-base leading-relaxed text-mira-on-purple sm:text-lg"
        >
          {hero.description}
        </RevealItem>
        {/* Mobile: botão na largura toda e o link centralizado embaixo. */}
        <RevealItem className="flex flex-col items-stretch gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-[22px] sm:gap-y-2.5">
          <ButtonLink
            href={hero.primaryCta.href}
            variant="light"
            size="lg"
            withTriangle
            className="justify-center sm:justify-start"
          >
            {hero.primaryCta.label}
          </ButtonLink>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex min-h-11 items-center justify-center self-center font-display text-base font-semibold text-mira-white underline decoration-2 underline-offset-[6px] transition-colors hover:text-mira-lilac sm:self-auto"
          >
            {hero.secondaryCta.label}
          </a>
        </RevealItem>
        {/* No mobile, um por linha: número numa coluna fixa e rótulo ao lado
            (os três rótulos alinham e nenhum quebra). A partir de `sm`, os
            três lado a lado com o rótulo embaixo do número. */}
        <RevealItem
          as="dl"
          className="mt-2.5 flex flex-col gap-3 border-t border-mira-purple-rule pt-[22px] sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-5"
        >
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-row-reverse items-baseline justify-end gap-3 sm:flex-col-reverse sm:items-stretch sm:justify-start sm:gap-0.5"
            >
              <dt className="text-[13px] leading-snug text-mira-on-purple">
                {stat.label}
              </dt>
              <dd
                className={cn(
                  "w-[6.5rem] shrink-0 font-display text-[30px] leading-none whitespace-nowrap text-mira-white sm:w-auto sm:text-[34px]",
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
