import { SectionWrapper } from "@/components/layout/section-wrapper";
import { clients } from "@/lib/site-config";

export function Clientes() {
  return (
    <SectionWrapper id="clientes" theme="light" className="text-center">
      <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-mira-ink md:text-5xl">
        Clientes
      </h2>
      <p className="mt-3 text-mira-muted">
        Atuamos com empresas e instituições de diferentes setores.
      </p>

      {/* Placeholders de logo (texto). Trocar por <img> dos logos em public/. */}
      <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-mira-gray sm:grid-cols-3 lg:grid-cols-3">
        {clients.map((client) => (
          <div
            key={client}
            className="flex h-24 items-center justify-center bg-mira-white px-4"
          >
            <span className="font-display text-sm font-semibold uppercase tracking-wide text-mira-muted">
              {client}
            </span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
