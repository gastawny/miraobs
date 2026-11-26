"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { type ReactNode, useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { AutoplayControl, useAutoplay } from "@/components/ui/autoplay";
import { ExternalLink } from "@/components/ui/external-link";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/icons";
import { EASE_OUT, RevealItem, Stagger } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-heading";
import { partners, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "parceiros-titulo";
const TESTIMONIALS_VISIBLE = 2;
/** Depoimentos são longos: mais tempo que os 3 s das outras trocas. */
const TESTIMONIALS_DELAY = 8000;

const pad = (n: number) => String(n).padStart(2, "0");

/** Janela circular de `size` itens a partir de `start`. */
function windowOf<T>(list: readonly T[], start: number, size: number): T[] {
  const count = Math.min(size, list.length);
  return Array.from(
    { length: count },
    (_, k) => list[(start + k) % list.length],
  );
}

/** Índice circular + direção do último passo (1 = próximo, -1 = anterior). */
function useCarousel(length: number) {
  const [state, setState] = useState({ index: 0, direction: 1 });
  return {
    ...state,
    prev: () =>
      setState(({ index }) => ({
        index: (index - 1 + length) % length,
        direction: -1,
      })),
    next: () =>
      setState(({ index }) => ({
        index: (index + 1) % length,
        direction: 1,
      })),
  };
}

/** Cartões deslizam no sentido da navegação; os demais reposicionam (layout). */
const slide: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -48,
    transition: { duration: 0.25 },
  }),
};

const slideProps = {
  layout: true,
  variants: slide,
  initial: "enter",
  animate: "center",
  exit: "exit",
  transition: { layout: { duration: 0.5, ease: EASE_OUT } },
} as const;

const arrowButton =
  "flex size-[52px] cursor-pointer items-center justify-center border-[1.5px] border-mira-purple transition-colors";

function CarouselArrows({
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  children,
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center", className)}>
      <button
        type="button"
        aria-label={prevLabel}
        onClick={onPrev}
        className={cn(
          arrowButton,
          "bg-mira-white text-mira-purple hover:bg-mira-mist",
        )}
      >
        <IconArrowLeft className="size-[18px]" />
      </button>
      {children}
      <button
        type="button"
        aria-label={nextLabel}
        onClick={onNext}
        className={cn(
          arrowButton,
          "bg-mira-purple text-mira-white hover:bg-mira-purple-dark",
          !children && "border-l-0",
        )}
      >
        <IconArrowRight className="size-[18px]" />
      </button>
    </div>
  );
}

export function Parceiros() {
  const testimonialCarousel = useCarousel(partners.testimonials.length);
  const hasTestimonialNav = partners.testimonials.length > TESTIMONIALS_VISIBLE;
  const autoplay = useAutoplay<HTMLElement>({
    onAdvance: testimonialCarousel.next,
    delay: TESTIMONIALS_DELAY,
    enabled: hasTestimonialNav,
  });

  const visibleTestimonials = windowOf(
    partners.testimonials,
    testimonialCarousel.index,
    TESTIMONIALS_VISIBLE,
  );

  return (
    <SectionWrapper
      section={sectionsById.parceiros}
      labelledBy={TITLE_ID}
      className="flex flex-col gap-12"
    >
      <SectionHeader
        id={TITLE_ID}
        eyebrow={partners.eyebrow}
        value={partners.title}
        intro={partners.intro}
      />

      <section aria-labelledby="parceiros-rede" className="flex flex-col gap-5">
        <RevealItem
          as="h3"
          id="parceiros-rede"
          className="font-display text-[22px] font-semibold"
        >
          {partners.networkTitle}
        </RevealItem>
        <Stagger
          as="ul"
          stagger={0.06}
          className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {partners.items.map((partner) => {
            const title = partner.name ?? partner.org ?? "";
            const org = partner.name ? partner.org : undefined;
            return (
              <RevealItem
                as="li"
                key={title}
                className="flex flex-col gap-1 border-l-2 border-mira-purple py-1 pl-3.5"
              >
                <span className="font-display text-xl leading-[1.2] font-semibold">
                  {partner.href ? (
                    <ExternalLink
                      href={partner.href}
                      className="decoration-mira-lilac hover:text-mira-purple"
                    >
                      {title}
                    </ExternalLink>
                  ) : (
                    title
                  )}
                </span>
                {org && (
                  <span className="text-[13px] font-bold text-mira-purple">
                    {org}
                  </span>
                )}
              </RevealItem>
            );
          })}
        </Stagger>
      </section>

      {partners.testimonials.length > 0 && (
        <section
          ref={autoplay.ref}
          id="depoimentos"
          aria-roledescription="carrossel"
          aria-label={partners.testimonialsTitle}
          className="grid border-t-2 border-mira-ink lg:grid-cols-3"
        >
          <div className="flex flex-col gap-6 py-7 pr-8 lg:sticky lg:top-24 lg:self-start">
            <h3 className="font-display text-[22px] font-semibold">
              {partners.testimonialsTitle}
            </h3>
            {hasTestimonialNav && (
              <div className="flex flex-wrap items-center gap-4">
                {/* Usar as setas para a troca automática. */}
                <CarouselArrows
                  onPrev={() => {
                    autoplay.stop();
                    testimonialCarousel.prev();
                  }}
                  onNext={() => {
                    autoplay.stop();
                    testimonialCarousel.next();
                  }}
                  prevLabel="Depoimento anterior"
                  nextLabel="Próximo depoimento"
                  className="gap-4"
                >
                  <span className="font-display text-lg font-semibold text-mira-purple">
                    {pad(testimonialCarousel.index + 1)} /{" "}
                    {pad(partners.testimonials.length)}
                  </span>
                </CarouselArrows>
                <AutoplayControl
                  autoplay={autoplay}
                  label="dos depoimentos"
                  className="text-mira-purple hover:bg-mira-mist"
                />
              </div>
            )}
          </div>
          <div
            aria-live={autoplay.running ? "off" : "polite"}
            className="relative grid md:grid-cols-2 lg:col-span-2"
          >
            <AnimatePresence
              mode="popLayout"
              initial={false}
              custom={testimonialCarousel.direction}
            >
              {visibleTestimonials.map((testimonial) => (
                <motion.figure
                  key={testimonial.name}
                  custom={testimonialCarousel.direction}
                  {...slideProps}
                  className="flex flex-col justify-between gap-[22px] border-l border-mira-line p-7"
                >
                  <blockquote className="flex flex-col gap-3 text-base leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="font-display text-[56px] leading-[0.6] font-bold text-mira-purple"
                    >
                      “
                    </span>
                    {testimonial.quote.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </blockquote>
                  <figcaption className="flex flex-col gap-0.5 border-t border-mira-line pt-4">
                    <span className="text-sm font-bold">
                      {testimonial.name}
                    </span>
                    <span className="text-[13px] text-mira-muted">
                      {testimonial.role}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}
    </SectionWrapper>
  );
}
