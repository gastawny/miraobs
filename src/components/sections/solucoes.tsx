"use client";

import { motion, type Variants } from "motion/react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { AutoplayControl, useAutoplay } from "@/components/ui/autoplay";
import { Photo } from "@/components/ui/photo";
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

type Solution = (typeof solutions.items)[number];

/**
 * Texto de uma frente. `ghost`: cópia invisível e inerte, só para reservar a
 * altura da frente mais longa (o painel não muda de altura a cada troca).
 */
function PanelText({
  item,
  ghost = false,
}: {
  item: Solution;
  ghost?: boolean;
}) {
  const Item = ghost ? "li" : motion.li;
  const Note = ghost ? "p" : motion.p;
  const itemProps = ghost ? {} : { "data-reveal": "", variants: panelItem };

  return (
    <>
      <p
        id={ghost ? undefined : PANEL_TITLE_ID}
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
          <Item
            key={entry}
            {...itemProps}
            className="flex items-center gap-3 border-b border-mira-purple-rule py-2.5 text-[15px]"
          >
            <Triangle className="h-[11px] w-2 text-mira-lilac" />
            {entry}
          </Item>
        ))}
      </ul>
      {item.note && (
        <Note
          {...itemProps}
          className="mt-1 border-l-2 border-mira-lilac pl-3.5 text-[15px] leading-relaxed text-mira-on-purple"
        >
          {item.note}
        </Note>
      )}
    </>
  );
}

export function Solucoes() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLElement>(null);
  // Troca a frente aberta a cada 3 s (volta à primeira depois da última).
  // Não mexe no foco: só o clique leva o foco ao painel.
  const autoplay = useAutoplay({
    onAdvance: () => setActive((index) => (index + 1) % solutions.items.length),
  });

  // O botão clicado some (vira o painel): renderiza na hora e leva o foco para
  // o painel aberto, para quem navega por teclado/leitor de tela não se perder.
  // Clicar numa frente para a troca automática.
  const select = (index: number) => {
    autoplay.stop();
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

      <RevealItem
        ref={autoplay.ref}
        className="flex flex-col gap-2.5 md:min-h-[500px] md:flex-row"
      >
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
                  className="relative grid w-full min-w-0 items-center gap-x-12 gap-y-8 bg-mira-purple p-[clamp(24px,3.5vw,48px)] text-mira-white outline-offset-[-4px] lg:grid-cols-2"
                >
                  <AutoplayControl
                    autoplay={autoplay}
                    label="das soluções"
                    className="absolute top-3 right-3 text-mira-white hover:bg-mira-purple-dark"
                  />
                  {/* As três frentes empilhadas na mesma célula: só a ativa
                      aparece; as outras só reservam altura. */}
                  <div className="grid">
                    {solutions.items.map((other, otherIndex) =>
                      otherIndex === index ? (
                        <motion.div
                          key={other.label}
                          data-reveal=""
                          initial="hidden"
                          animate="visible"
                          variants={panelContent}
                          className="col-start-1 row-start-1 flex flex-col gap-4 self-center"
                        >
                          <PanelText item={other} />
                        </motion.div>
                      ) : (
                        <div
                          key={other.label}
                          aria-hidden="true"
                          inert
                          className="invisible col-start-1 row-start-1 flex flex-col gap-4 self-center"
                        >
                          <PanelText item={other} ghost />
                        </div>
                      ),
                    )}
                  </div>
                  <motion.div
                    data-reveal=""
                    initial="hidden"
                    animate="visible"
                    variants={panelPhoto}
                    className="flex w-full justify-center"
                  >
                    <Photo
                      image={item.image}
                      sizes="(min-width: 1024px) 360px, 80vw"
                      className="aspect-square w-full max-w-[360px] rounded-full"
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
