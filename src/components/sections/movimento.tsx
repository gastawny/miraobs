"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { AutoplayControl, useAutoplay } from "@/components/ui/autoplay";
import { ExternalLink } from "@/components/ui/external-link";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { RevealItem, Stagger, slideRight } from "@/components/ui/reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { type EventItem, events, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "movimento-titulo";
const TRACK_ID = "movimento-trilho";
/** Espaço entre os cards (`gap-6`), usado no passo das setas. */
const GAP = 24;

const pad = (n: number) => String(n).padStart(2, "0");

/*
 * O trilho sangra até a borda direita da tela, mas o primeiro card alinha com
 * o container das outras seções: o recuo inicial repete o padding do
 * container (e, acima de 1280px, a margem que centraliza o container).
 */
const bleedPadding =
  "px-5 md:px-10 xl:px-[max(3.5rem,calc((100%-var(--container-max))/2+3.5rem))]";
const bleedScrollPadding =
  "scroll-px-5 md:scroll-px-10 xl:scroll-px-[max(3.5rem,calc((100%-var(--container-max))/2+3.5rem))]";

interface Rail {
  /** Fração visível do trilho (largura do indicador). */
  thumb: number;
  /** Posição do indicador (0–1 da faixa). */
  offset: number;
  atStart: boolean;
  atEnd: boolean;
}

function readRail(el: HTMLElement): Rail {
  const max = el.scrollWidth - el.clientWidth;
  const thumb = el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1;
  const progress = max > 0 ? el.scrollLeft / max : 0;
  return {
    thumb,
    offset: progress * (1 - thumb),
    atStart: el.scrollLeft <= 2,
    atEnd: el.scrollLeft >= max - 2,
  };
}

const arrowButton =
  "flex size-[52px] cursor-pointer items-center justify-center border-[1.5px] border-mira-white transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/** Card de um evento: foto (com detalhe sobreposto, se houver) + texto. */
function EventCard({ event, index }: { event: EventItem; index: number }) {
  const { inset } = event;

  return (
    <RevealItem
      as="li"
      variants={slideRight}
      className="group relative flex w-[min(78vw,340px)] shrink-0 snap-start flex-col"
    >
      <div className="relative">
        <Photo
          image={event.image}
          sizes="340px"
          className="aspect-[4/5] rounded-tr-[120px]"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 bg-mira-white px-3 py-1.5 font-display text-xs font-semibold tracking-[0.12em] text-mira-purple uppercase">
          {event.year ? `${event.kind} · ${event.year}` : event.kind}
        </span>
        {inset && (
          <Photo
            image={inset.image}
            sizes={inset.shape === "strip" ? "320px" : "160px"}
            className={cn(
              "absolute border-[5px] border-mira-purple",
              inset.shape === "strip"
                ? "-bottom-8 -left-3 aspect-[890/224] w-[94%] -rotate-2"
                : "-right-4 -bottom-8 aspect-square w-[44%] rounded-full",
            )}
          />
        )}
      </div>

      <div className="mt-12 flex flex-col gap-2.5">
        <span
          aria-hidden="true"
          className="font-display text-sm font-semibold text-mira-lilac"
        >
          {pad(index + 1)}
        </span>
        <h3 className="font-display text-[22px] leading-[1.2] font-semibold">
          {event.name}
        </h3>
        <p className="text-[15px] leading-normal text-mira-on-purple">
          {event.description}
        </p>
        {event.links && event.links.length > 0 && (
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 pt-0.5">
            {event.links.map((link) => (
              <li key={link.href}>
                <ExternalLink
                  href={link.href}
                  className="min-h-6 font-display text-sm font-semibold text-mira-white hover:text-mira-lilac"
                >
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RevealItem>
  );
}

export function Movimento() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [rail, setRail] = useState<Rail>({
    thumb: 1,
    offset: 0,
    atStart: true,
    atEnd: false,
  });

  // Mede o trilho ao montar e sempre que ele muda de tamanho.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => setRail(readRail(el));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /** Avança/volta um card. */
  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const amount = card
      ? card.getBoundingClientRect().width + GAP
      : el.clientWidth * 0.8;
    el.scrollBy({
      left: direction * amount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  // Avança um card a cada 3 s; no fim do trilho, volta ao primeiro.
  const autoplay = useAutoplay({
    onAdvance: () => {
      const el = trackRef.current;
      if (!el) return;
      if (readRail(el).atEnd) {
        el.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
      } else {
        step(1);
      }
    },
  });

  /** Setas: param a troca automática. */
  const stepByUser = (direction: 1 | -1) => {
    autoplay.stop();
    step(direction);
  };

  return (
    <SectionWrapper
      section={sectionsById.movimento}
      labelledBy={TITLE_ID}
      className="grid items-end gap-x-12 gap-y-6 pb-10 md:pb-12 lg:grid-cols-3"
      trailing={
        <div ref={autoplay.ref} className="pb-[clamp(72px,8vw,112px)]">
          {/* Arrastar, tocar, rolar na horizontal ou usar o teclado no trilho
              para a troca automática (a rolagem dela mesma não conta). */}
          <section
            ref={trackRef}
            id={TRACK_ID}
            aria-roledescription="carrossel"
            aria-label="Eventos, publicações e participações"
            onScroll={(event) => setRail(readRail(event.currentTarget))}
            onPointerDown={autoplay.stop}
            onKeyDown={autoplay.stop}
            onWheel={(event) => {
              if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
                autoplay.stop();
              }
            }}
            className={cn(
              "snap-x snap-mandatory overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              bleedScrollPadding,
            )}
          >
            <Stagger
              as="ul"
              stagger={0.08}
              className={cn("flex w-max gap-6", bleedPadding)}
            >
              {events.items.map((event, index) => (
                <EventCard key={event.name} event={event} index={index} />
              ))}
            </Stagger>
          </section>

          {/* Indicador de rolagem (decorativo: as setas fazem a navegação). */}
          <div className="mx-auto mt-8 max-w-[var(--container-max)] px-5 md:px-10 xl:px-14">
            <div
              aria-hidden="true"
              className="relative h-0.5 bg-mira-purple-rule"
            >
              <span
                className="absolute inset-y-0 bg-mira-white transition-[left] duration-150"
                style={{
                  width: `${rail.thumb * 100}%`,
                  left: `${rail.offset * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      }
    >
      <RevealItem className="flex flex-col gap-5 lg:col-span-2">
        <Eyebrow className="text-mira-lilac">{events.eyebrow}</Eyebrow>
        <SectionTitle
          id={TITLE_ID}
          value={events.title}
          size="md"
          tinted={false}
        />
      </RevealItem>
      <RevealItem className="flex flex-col gap-6">
        <p className="text-[15px] leading-relaxed text-mira-on-purple">
          {events.intro}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Evento anterior"
            aria-controls={TRACK_ID}
            disabled={rail.atStart}
            onClick={() => stepByUser(-1)}
            className={cn(
              arrowButton,
              "text-mira-white hover:bg-mira-purple-dark",
            )}
          >
            <IconArrowLeft className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label="Próximo evento"
            aria-controls={TRACK_ID}
            disabled={rail.atEnd}
            onClick={() => stepByUser(1)}
            className={cn(
              arrowButton,
              "bg-mira-white text-mira-purple hover:bg-mira-lilac",
            )}
          >
            <IconArrowRight className="size-[18px]" />
          </button>
          <AutoplayControl
            autoplay={autoplay}
            label="dos eventos"
            className="ml-1 text-mira-white hover:bg-mira-purple-dark"
          />
        </div>
      </RevealItem>
    </SectionWrapper>
  );
}
