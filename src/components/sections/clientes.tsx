"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { IconPause, IconPlay } from "@/components/ui/icons";
import { Triangle } from "@/components/ui/triangle";
import { clients, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "clientes-titulo";

/** Logo numa caixa de tamanho fixo: proporções diferentes ficam equilibradas. */
function ClientLogo({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="relative mx-7 block h-12 w-[132px] md:h-14 md:w-[150px]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="150px"
        className="object-contain"
      />
    </span>
  );
}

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
      <div className="flex flex-col border-y border-mira-line sm:min-h-[96px] sm:flex-row sm:items-stretch">
        <h2
          id={TITLE_ID}
          data-surface="purple"
          className="flex flex-none items-center bg-mira-purple-dark px-[clamp(20px,3vw,40px)] py-3 font-display text-sm leading-[1.35] font-semibold tracking-[0.08em] text-mira-white sm:max-w-[220px]"
        >
          {clients.title}
        </h2>

        {/* Faixa sempre clara (também no tema escuro): as logos têm fundo
            branco ou texto escuro. */}
        <div
          data-surface="light"
          className="flex min-h-[84px] min-w-0 flex-1 items-stretch bg-mira-white"
        >
          <div className="group flex min-w-0 flex-1 items-center overflow-hidden">
            <ul
              className={cn(
                "flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]",
                paused && "[animation-play-state:paused]",
                "motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 motion-reduce:py-4",
              )}
            >
              {clients.items.map((client) => (
                <li key={client.name} className="flex items-center">
                  <ClientLogo src={client.logo} alt={client.name} />
                  <Triangle className="size-2.5 text-mira-lilac" />
                </li>
              ))}
              {/* Cópia para o loop contínuo — invisível para leitores de tela. */}
              {clients.items.map((client) => (
                <li
                  key={`dup-${client.name}`}
                  aria-hidden="true"
                  className="flex items-center motion-reduce:hidden"
                >
                  <ClientLogo src={client.logo} alt="" />
                  <Triangle className="size-2.5 text-mira-lilac" />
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
            className="flex w-14 flex-none items-center justify-center border-l border-mira-line text-mira-purple transition-colors hover:bg-mira-mist motion-reduce:hidden"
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
