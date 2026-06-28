import { SectionWrapper } from "@/components/layout/section-wrapper";
import { services } from "@/lib/site-config";

/** Triângulo placeholder. Substituir o preenchimento por uma foto (clip-path). */
function TriangleThumb() {
  return (
    <svg
      viewBox="0 0 120 110"
      className="h-24 w-28 shrink-0 md:h-28 md:w-32"
      aria-hidden="true"
    >
      <title>Ilustração</title>
      <defs>
        <linearGradient id="tri-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-mira-purple-light)" />
          <stop offset="100%" stopColor="var(--color-mira-purple-dark)" />
        </linearGradient>
      </defs>
      <path d="M10 100 L60 8 L110 100 Z" fill="url(#tri-grad)" />
      <path
        d="M10 100 L60 8 L110 100 Z"
        fill="none"
        stroke="var(--color-mira-purple)"
        strokeWidth="2"
      />
    </svg>
  );
}

export function NosFazemos() {
  return (
    <SectionWrapper id="nos-fazemos" theme="gray">
      <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight text-mira-ink md:text-5xl">
        Nós fazemos
      </h2>

      <div className="mx-auto mt-14 max-w-3xl space-y-12">
        {services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:text-left"
          >
            <TriangleThumb />
            <div>
              <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-mira-purple md:text-2xl">
                {service.title}
              </h3>
              <p className="mt-2 text-mira-muted">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
