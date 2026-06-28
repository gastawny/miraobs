import Image from "next/image";
import { hero } from "@/lib/site-config";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-mira-black text-mira-white"
    >
      {/* Imagem de fundo. */}
      <Image
        src="/images/focus.webp"
        alt="Close-up do olhar de uma mulher negra brasileira sobreposto a uma cena urbana movimentada, com pessoas diversas ao fundo."
        fill
        priority
        sizes="100vw"
        className="object-cover object-[42%_center]"
      />
      {/* Escurecimento à esquerda para legibilidade do texto; lado direito mais
          aberto para mostrar a cena. */}
      <div className="absolute inset-0 bg-gradient-to-r from-mira-black/85 via-mira-black/55 to-mira-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-mira-black/70 via-transparent to-mira-black/35" />
      <div className="absolute inset-0 bg-mira-purple-dark/15 mix-blend-multiply" />

      <div className="relative mx-auto w-full max-w-[var(--container-max)] px-6 py-32 md:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-mira-purple-light" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-mira-purple-light">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl">
            {hero.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <a
            href="#contato"
            className="mt-10 inline-flex items-center rounded-md bg-mira-purple px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-mira-white transition-colors hover:bg-mira-purple-light"
          >
            {hero.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
