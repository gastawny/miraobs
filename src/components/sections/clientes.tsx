"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { IconPause, IconPlay } from "@/components/ui/icons";
import { Triangle } from "@/components/ui/triangle";
import { clients, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "clientes-titulo";

export function Clientes() {
  // WCAG 2.2.2: movimento automático contínuo precisa de controle de pausa.
  const [paused, setPaused] = useState(false);

  return (
    <SectionWrapper
      section={sectionsById.clientes}
      labelledBy={TITLE_ID}
      reveal={false}
      className="max-w-none p-0 md:p-0 xl:p-0"
    >
      {/* No mobile o título fica acima da faixa, para o marquee ter largura. */}
      <div className="flex flex-col sm:min-h-[84px] sm:flex-row sm:items-stretch">
        <h2
          id={TITLE_ID}
          className="flex flex-none items-center bg-mira-purple-dark px-[clamp(20px,3vw,40px)] py-3 font-display text-sm leading-[1.35] font-semibold tracking-[0.08em] sm:max-w-[220px]"
        >
          {clients.title}
        </h2>

        <div className="flex min-h-[72px] min-w-0 flex-1 items-stretch">
          <div className="group flex min-w-0 flex-1 items-center overflow-hidden">
            <ul
              className={cn(
                "flex w-max animate-marquee items-center font-display text-[26px] font-light tracking-[0.02em] whitespace-nowrap group-hover:[animation-play-state:paused]",
                paused && "[animation-play-state:paused]",
                "motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:py-3 motion-reduce:whitespace-normal",
              )}
            >
              {clients.names.map((name) => (
                <li key={name} className="flex items-center">
                  <span className="px-7">{name}</span>
                  <Triangle className="size-2.5" />
                </li>
              ))}
              {/* Cópia para o loop contínuo — invisível para leitores de tela. */}
              {clients.names.map((name) => (
                <li
                  key={`dup-${name}`}
                  aria-hidden="true"
                  className="flex items-center motion-reduce:hidden"
                >
                  <span className="px-7">{name}</span>
                  <Triangle className="size-2.5" />
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={
              paused
                ? "Retomar animação das marcas"
                : "Pausar animação das marcas"
            }
            className="flex w-14 flex-none items-center justify-center border-l border-mira-purple-rule text-mira-white transition-colors hover:bg-mira-purple-dark motion-reduce:hidden"
          >
            {paused ? (
              <IconPlay className="size-5" />
            ) : (
              <IconPause className="size-5" />
            )}
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
