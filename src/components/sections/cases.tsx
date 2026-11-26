"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type ReactNode, useState } from "react";
import { flushSync } from "react-dom";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { AutoplayControl, useAutoplay } from "@/components/ui/autoplay";
import { IconChevronDown, IconExternal } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import {
  EASE_OUT,
  RevealItem,
  Stagger,
  slideRight,
} from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-heading";
import { type CaseStudy, cases, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "cases-titulo";
/** Painel lateral (desktop). */
const DETAIL_ID = "cases-detalhe";
/** A partir daqui o detalhe fica ao lado da lista (`lg`). */
const DESKTOP_QUERY = "(min-width: 1024px)";
/** Altura da navbar sticky: acima disso o item ficou escondido. */
const NAV_OFFSET = 88;

const pad = (n: number) => String(n).padStart(2, "0");
const itemId = (index: number) => `case-${index + 1}`;
const panelId = (index: number) => `case-${index + 1}-detalhe`;

/** Campos de detalhe — só os preenchidos em `site-config.ts` aparecem. */
const detailFields: { key: keyof CaseStudy; label: string }[] = [
  { key: "challenge", label: "O desafio" },
  { key: "role", label: "Nossa atuação" },
  { key: "contribution", label: "A contribuição" },
];

/** Texto do case (sem a foto). `compact` omite rótulo e título. */
function CaseText({
  item,
  index,
  compact = false,
}: {
  item: CaseStudy;
  index: number;
  compact?: boolean;
}) {
  const details = detailFields.flatMap(({ key, label }) => {
    const value = item[key];
    return typeof value === "string" && value ? [{ label, value }] : [];
  });

  return (
    <>
      {!compact && (
        <>
          <p className="text-[13px] font-bold tracking-[0.06em] text-mira-purple">
            CASE {pad(index + 1)} · {item.tag}
          </p>
          <h3 className="font-display text-[clamp(24px,2.4vw,32px)] leading-[1.2] font-semibold">
            {item.title}
          </h3>
        </>
      )}
      <p
        className={cn(
          "leading-[1.65] text-mira-muted",
          compact ? "text-[15px]" : "text-base",
        )}
      >
        {item.summary}
      </p>
      {details.length > 0 && (
        <dl className="grid gap-4 border-t border-mira-line pt-[18px] sm:grid-cols-3">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-col gap-1">
              <dt className="font-display text-base font-bold">
                {detail.label}
              </dt>
              <dd className="text-sm leading-normal text-mira-muted">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {item.link && (
        <div>
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex min-h-12 items-center gap-2 bg-mira-purple px-[22px] font-display text-[15px] font-semibold text-mira-white transition-colors hover:bg-mira-purple-dark"
          >
            {item.link.label}
            <span className="sr-only"> (abre em nova aba)</span>
            <IconExternal className="size-4" />
          </a>
        </div>
      )}
    </>
  );
}

/**
 * Conteúdo de um case. `compact` (acordeão no mobile) omite rótulo e título,
 * que já estão no botão logo acima. No desktop o texto de todos os cases fica
 * empilhado na mesma célula (só o ativo aparece; os outros, invisíveis e
 * inertes, reservam a altura do mais longo): o painel não muda de altura a
 * cada troca. `control` fica sobre a foto (pausar a troca automática).
 */
function CaseDetail({
  item,
  index,
  compact = false,
  control,
}: {
  item: CaseStudy;
  index: number;
  compact?: boolean;
  control?: ReactNode;
}) {
  const gap = compact ? "gap-4" : "gap-[22px]";

  return (
    <div className={cn("flex flex-col", gap)}>
      <div className="relative">
        <Photo
          image={item.image}
          sizes={compact ? "92vw" : "(min-width: 1024px) 600px, 92vw"}
          className="aspect-[3/2] w-full"
        />
        {control && <div className="absolute top-3 right-3">{control}</div>}
      </div>
      {compact ? (
        <CaseText item={item} index={index} compact />
      ) : (
        <div className="grid">
          {cases.items.map((other, otherIndex) =>
            otherIndex === index ? (
              <div
                key={other.title}
                className={cn("col-start-1 row-start-1 flex flex-col", gap)}
              >
                <CaseText item={other} index={otherIndex} />
              </div>
            ) : (
              <div
                key={other.title}
                aria-hidden="true"
                inert
                className={cn(
                  "invisible col-start-1 row-start-1 flex flex-col",
                  gap,
                )}
              >
                <CaseText item={other} index={otherIndex} />
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Cases: no desktop, lista à esquerda e detalhe ao lado; no mobile, acordeão —
 * o detalhe abre logo abaixo do item tocado (sempre um aberto).
 */
export function Cases() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const selected = cases.items[active];
  // Troca o case aberto a cada 3 s (volta ao primeiro depois do último), sem
  // rolar a página: só o clique traz o item de volta para a tela.
  const autoplay = useAutoplay({
    onAdvance: () => setActive((index) => (index + 1) % cases.items.length),
  });

  const control = (
    <AutoplayControl
      autoplay={autoplay}
      label="dos cases"
      className="bg-mira-white/90 text-mira-purple hover:bg-mira-white"
    />
  );

  const select = (index: number) => {
    // Clicar em qualquer case para a troca automática.
    autoplay.stop();
    if (index === active) return;
    // Renderiza já (o painel anterior fecha) para medir a nova posição.
    flushSync(() => setActive(index));
    if (window.matchMedia(DESKTOP_QUERY).matches) return;
    // No acordeão, fechar um case acima empurra o item tocado para cima,
    // às vezes para fora da tela: traz o item de volta (sob a navbar).
    const item = document.getElementById(itemId(index));
    if (item && item.getBoundingClientRect().top < NAV_OFFSET) {
      item.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <SectionWrapper
      section={sectionsById.cases}
      labelledBy={TITLE_ID}
      className="flex flex-col gap-10"
    >
      <SectionHeader
        id={TITLE_ID}
        eyebrow={cases.eyebrow}
        value={cases.title}
        intro={cases.intro}
      />

      <div
        ref={autoplay.ref}
        className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-2"
      >
        <Stagger
          as="ol"
          aria-label="Selecione um case"
          className="flex flex-col border-t-2 border-mira-ink"
        >
          {cases.items.map((item, index) => {
            const isActive = index === active;
            return (
              <RevealItem
                as="li"
                key={item.title}
                id={itemId(index)}
                variants={slideRight}
                className="border-b border-mira-line"
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`${panelId(index)} ${DETAIL_ID}`}
                  onClick={() => select(index)}
                  className={cn(
                    "relative isolate grid min-h-[84px] w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)_20px] items-center gap-3 p-4 text-left text-mira-ink transition-colors lg:grid-cols-[52px_minmax(0,1fr)]",
                    !isActive && "hover:bg-mira-mist/60",
                  )}
                >
                  {/* Destaque que desliza até o case selecionado. */}
                  {isActive && (
                    <motion.span
                      layoutId="case-highlight"
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 border-l-[3px] border-mira-purple bg-mira-mist"
                    />
                  )}
                  <span
                    className={cn(
                      "font-display text-[30px] leading-none lg:text-[34px]",
                      isActive
                        ? "font-bold text-mira-purple"
                        : "font-light text-mira-purple-light",
                    )}
                  >
                    {pad(index + 1)}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span
                      className={cn(
                        "text-xs font-bold",
                        isActive ? "text-mira-purple" : "text-mira-subtle",
                      )}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={cn(
                        "font-display text-lg leading-[1.3]",
                        isActive ? "font-semibold" : "font-normal",
                      )}
                    >
                      {item.title}
                    </span>
                  </span>
                  {/* Indica que o item abre (só no acordeão). */}
                  <IconChevronDown
                    className={cn(
                      "size-5 text-mira-purple transition-transform duration-300 lg:hidden",
                      isActive && "rotate-180",
                    )}
                  />
                </button>

                {/* Mobile: o case abre na sequência, colado ao item. Fecha na
                    hora (sem animação de saída) para a posição do próximo
                    item ser medida certo em `select`. */}
                {isActive && (
                  <motion.div
                    id={panelId(index)}
                    data-reveal=""
                    initial={{ opacity: 0, y: -8 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4, ease: EASE_OUT },
                    }}
                    className="border-l-[3px] border-mira-purple bg-mira-mist px-4 pt-1 pb-6 lg:hidden"
                  >
                    <CaseDetail
                      item={item}
                      index={index}
                      compact
                      control={control}
                    />
                  </motion.div>
                )}
              </RevealItem>
            );
          })}
        </Stagger>

        {/* Desktop: detalhe ao lado da lista. */}
        <RevealItem className="hidden lg:block">
          {/* Com a troca automática rodando, o leitor de tela não anuncia
              cada case (padrão WAI de carrossel). */}
          <article
            id={DETAIL_ID}
            aria-live={autoplay.running ? "off" : "polite"}
          >
            {/* Troca suave: o case anterior sai antes do próximo entrar. */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: EASE_OUT },
                }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
              >
                <CaseDetail item={selected} index={active} control={control} />
              </motion.div>
            </AnimatePresence>
          </article>
        </RevealItem>
      </div>
    </SectionWrapper>
  );
}
