"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { type ReactNode, useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/icons";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { EASE_OUT, RevealItem } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-heading";
import { partners, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "parceiros-titulo";
const PARTNERS_VISIBLE = 4;
const TESTIMONIALS_VISIBLE = 2;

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
  const partnerCarousel = useCarousel(partners.items.length);
  const testimonialCarousel = useCarousel(partners.testimonials.length);
  const hasPartnerNav = partners.items.length > PARTNERS_VISIBLE;
  const hasTestimonialNav = partners.testimonials.length > TESTIMONIALS_VISIBLE;

  const visiblePartners = windowOf(
    partners.items,
    partnerCarousel.index,
    PARTNERS_VISIBLE,
  );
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

      <RevealItem>
        <section
          aria-roledescription="carrossel"
          aria-label={partners.networkTitle}
          className="flex flex-col gap-5"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-[22px] font-semibold">
              {partners.networkTitle}
            </h3>
            {hasPartnerNav && (
              <CarouselArrows
                onPrev={partnerCarousel.prev}
                onNext={partnerCarousel.next}
                prevLabel="Parceiro anterior"
                nextLabel="Próximo parceiro"
              />
            )}
          </div>
          <div
            aria-live="polite"
            className="relative grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-6"
          >
            <AnimatePresence
              mode="popLayout"
              initial={false}
              custom={partnerCarousel.direction}
            >
              {visiblePartners.map((partner) => {
                const title = partner.name ?? partner.org ?? "";
                const org = partner.name ? partner.org : undefined;
                return (
                  <motion.article
                    key={title}
                    custom={partnerCarousel.direction}
                    {...slideProps}
                    className="flex flex-col gap-4"
                  >
                    <PlaceholderImage
                      label={`Espaço para foto de ${title}`}
                      className="aspect-square w-[76%] rounded-full"
                    />
                    <div className="flex flex-col gap-1 border-l-2 border-mira-purple pl-3.5">
                      <h4 className="font-display text-xl leading-[1.2] font-semibold">
                        {title}
                      </h4>
                      {org && (
                        <p className="text-[13px] font-bold text-mira-purple">
                          {org}
                        </p>
                      )}
                      {partner.role && (
                        <p className="mt-0.5 text-sm leading-normal text-mira-muted">
                          {partner.role}
                        </p>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </section>
      </RevealItem>

      {partners.testimonials.length > 0 && (
        <section
          id="depoimentos"
          aria-roledescription="carrossel"
          aria-label={partners.testimonialsTitle}
          className="grid border-t-2 border-mira-ink lg:grid-cols-3"
        >
          <div className="flex flex-col justify-between gap-6 py-7 pr-8">
            <h3 className="font-display text-[22px] font-semibold">
              {partners.testimonialsTitle}
            </h3>
            {hasTestimonialNav && (
              <CarouselArrows
                onPrev={testimonialCarousel.prev}
                onNext={testimonialCarousel.next}
                prevLabel="Depoimento anterior"
                nextLabel="Próximo depoimento"
                className="gap-4"
              >
                <span className="font-display text-lg font-semibold text-mira-purple">
                  {pad(testimonialCarousel.index + 1)} /{" "}
                  {pad(partners.testimonials.length)}
                </span>
              </CarouselArrows>
            )}
          </div>
          <div
            aria-live="polite"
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
                  <blockquote className="font-display text-[22px] leading-[1.4] font-light">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <PlaceholderImage
                      label={`Espaço para foto de ${testimonial.name}`}
                      className="size-11 shrink-0 rounded-full"
                    />
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold">
                        {testimonial.name}
                      </span>
                      <span className="text-[13px] text-mira-muted">
                        {testimonial.role}
                      </span>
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
