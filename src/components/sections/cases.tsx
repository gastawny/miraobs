"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import {
  clipUp,
  EASE_OUT,
  RevealItem,
  Stagger,
  slideRight,
} from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-heading";
import { type CaseStudy, cases, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "cases-titulo";

const pad = (n: number) => String(n).padStart(2, "0");

/** Campos de detalhe — só os preenchidos em `site-config.ts` aparecem. */
const detailFields: { key: keyof CaseStudy; label: string }[] = [
  { key: "challenge", label: "O desafio" },
  { key: "role", label: "Nossa atuação" },
  { key: "contribution", label: "A contribuição" },
];

export function Cases() {
  const [active, setActive] = useState(0);
  const selected = cases.items[active];
  const details = detailFields.flatMap(({ key, label }) => {
    const value = selected[key];
    return typeof value === "string" && value ? [{ label, value }] : [];
  });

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

      <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-2">
        <Stagger
          as="ol"
          aria-label="Selecione um case"
          className="flex flex-col border-t-2 border-mira-ink"
        >
          {cases.items.map((item, index) => {
            const isActive = index === active;
            return (
              <RevealItem as="li" key={item.title} variants={slideRight}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                  className={cn(
                    "relative isolate grid min-h-[84px] w-full cursor-pointer grid-cols-[52px_minmax(0,1fr)] items-center gap-3 border-b border-mira-line p-4 text-left text-mira-ink transition-colors",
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
                      "font-display text-[34px] leading-none",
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
                </button>
              </RevealItem>
            );
          })}
        </Stagger>

        <RevealItem>
          <article aria-live="polite">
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
                className="flex flex-col gap-[22px]"
              >
                <div className="grid h-[clamp(180px,20vw,260px)] grid-cols-[2fr_1fr] gap-2.5">
                  <PlaceholderImage
                    label="Espaço para imagem do case"
                    caption="Imagem do projeto"
                    className="items-end p-3"
                  />
                  <motion.div
                    data-reveal=""
                    initial="hidden"
                    animate="visible"
                    variants={clipUp}
                  >
                    <PlaceholderImage
                      label="Espaço para imagem de detalhe do case"
                      className="size-full rounded-t-full bg-mira-lilac"
                    />
                  </motion.div>
                </div>
                <p className="text-[13px] font-bold tracking-[0.06em] text-mira-purple">
                  CASE {pad(active + 1)} · {selected.tag}
                </p>
                <h3 className="font-display text-[clamp(24px,2.4vw,32px)] leading-[1.2] font-semibold">
                  {selected.title}
                </h3>
                <p className="text-base leading-[1.65] text-mira-muted">
                  {selected.summary}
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
                {selected.link && (
                  <div>
                    <a
                      href={selected.link.href}
                      className="inline-flex min-h-12 items-center bg-mira-purple px-[22px] font-display text-[15px] font-semibold text-mira-white transition-colors hover:bg-mira-purple-dark"
                    >
                      {selected.link.label}
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </article>
        </RevealItem>
      </div>
    </SectionWrapper>
  );
}
