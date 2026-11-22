"use client";

import { motion, type Variants } from "motion/react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { EASE_OUT, RevealItem } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-heading";
import { Triangle } from "@/components/ui/triangle";
import { sectionsById, solutions } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "solucoes-titulo";
const PANEL_TITLE_ID = "solucoes-painel-titulo";

const layoutTransition = { duration: 0.55, ease: EASE_OUT };

/** Conteúdo do painel entra depois que a coluna termina de expandir. */
const panelContent: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay: 0.3, delayChildren: 0.35, staggerChildren: 0.05 },
  },
};

const panelItem: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

const panelPhoto: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { delay: 0.35, duration: 0.6, ease: EASE_OUT },
  },
};

export function Solucoes() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLElement>(null);

  // O botão clicado some (vira o painel): renderiza na hora e leva o foco para
  // o painel aberto, para quem navega por teclado/leitor de tela não se perder.
  const select = (index: number) => {
    flushSync(() => setActive(index));
    panelRef.current?.focus();
  };

  return (
    <SectionWrapper
      section={sectionsById.solucoes}
      labelledBy={TITLE_ID}
      className="flex flex-col gap-10"
    >
      <SectionHeader
        id={TITLE_ID}
        eyebrow={solutions.eyebrow}
        value={solutions.title}
        intro={solutions.intro}
        tinted={false}
      />

      <RevealItem className="flex flex-col gap-2.5 md:min-h-[500px] md:flex-row">
        {solutions.items.map((item, index) => {
          const isActive = index === active;
          return (
            // Cada coluna anima o próprio tamanho (layout) ao trocar a frente.
            <motion.div
              key={item.label}
              layout
              transition={layoutTransition}
              className={cn(
                "flex min-w-0",
                isActive
                  ? "flex-auto"
                  : "md:w-[clamp(64px,8vw,104px)] md:flex-none",
              )}
            >
              {isActive ? (
                <section
                  ref={panelRef}
                  tabIndex={-1}
                  aria-labelledby={PANEL_TITLE_ID}
                  data-surface="purple"
                  className="grid w-full min-w-0 items-center gap-x-12 gap-y-8 bg-mira-purple p-[clamp(24px,3.5vw,48px)] text-mira-white outline-offset-[-4px] lg:grid-cols-2"
                >
                  <motion.div
                    data-reveal=""
                    initial="hidden"
                    animate="visible"
                    variants={panelContent}
                    className="flex flex-col gap-4"
                  >
                    <p
                      id={PANEL_TITLE_ID}
                      className="font-display text-[15px] font-semibold uppercase tracking-[0.2em] text-mira-lilac"
                    >
                      {item.label}
                    </p>
                    <h3 className="font-display text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-light tracking-[-0.02em]">
                      {item.tagline}
                    </h3>
                    <p className="text-base leading-relaxed text-mira-on-purple">
                      {item.description}
                    </p>
                    <ul className="mt-1.5 flex flex-col border-t border-mira-purple-rule">
                      {item.items.map((entry) => (
                        <motion.li
                          key={entry}
                          data-reveal=""
                          variants={panelItem}
                          className="flex items-center gap-3 border-b border-mira-purple-rule py-2.5 text-[15px]"
                        >
                          <Triangle className="h-[11px] w-2 text-mira-lilac" />
                          {entry}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div
                    data-reveal=""
                    initial="hidden"
                    animate="visible"
                    variants={panelPhoto}
                    className="flex w-full justify-center"
                  >
                    <PlaceholderImage
                      tone="dark"
                      label={`Espaço para foto da frente ${item.label}`}
                      caption={`Foto · ${item.label}`}
                      className="aspect-square w-full max-w-[360px] items-center justify-center rounded-full"
                    />
                  </motion.div>
                </section>
              ) : (
                <motion.button
                  layout
                  transition={layoutTransition}
                  type="button"
                  aria-expanded={false}
                  onClick={() => select(index)}
                  className="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 bg-mira-white px-6 font-display text-mira-purple transition-colors hover:bg-mira-lilac md:flex-col md:px-0 md:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="text-[26px] leading-none font-light transition-transform duration-300 group-hover:rotate-90"
                  >
                    +
                  </span>
                  <span className="text-[clamp(22px,2.4vw,32px)] font-semibold tracking-[0.06em] md:rotate-180 md:[writing-mode:vertical-rl]">
                    {item.label}
                  </span>
                  <Triangle className="h-5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </RevealItem>
    </SectionWrapper>
  );
}
