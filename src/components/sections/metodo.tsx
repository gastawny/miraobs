import { SectionWrapper } from "@/components/layout/section-wrapper";
import { MiraMark, MiraMarkPaths } from "@/components/ui/mira-mark";
import { method } from "@/lib/site-config";

/** Selo circular "MIRA OBS" com a marca (montanha em fatias) ao centro. */
function MiraBadge() {
  return (
    <div className="relative grid size-40 place-items-center">
      {/* Anel + texto curvado */}
      <svg
        viewBox="0 0 160 160"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <title>MIRA OBS</title>
        <defs>
          <path
            id="badge-arc"
            d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0"
          />
        </defs>
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke="var(--color-mira-purple)"
          strokeWidth="1.5"
        />
        <circle
          cx="80"
          cy="80"
          r="58"
          fill="none"
          stroke="var(--color-mira-purple)"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <text
          fill="var(--color-mira-purple)"
          className="font-display"
          fontSize="13"
          letterSpacing="6"
          fontWeight="700"
        >
          <textPath href="#badge-arc" startOffset="50%" textAnchor="middle">
            MIRA OBS
          </textPath>
        </text>
      </svg>

      {/* Marca da MIRA ao centro */}
      <MiraMark className="relative size-20 text-mira-purple" />
    </div>
  );
}

/** Diagrama de triangulação: Pesquisa (topo), Estratégia (esq.), Inclusão (dir.). */
function TriangulationDiagram() {
  const { pillars } = method;
  return (
    <div className="mt-6">
      <svg
        viewBox="0 0 300 250"
        className="mx-auto w-full max-w-sm text-mira-white"
        aria-hidden="true"
      >
        <title>{method.diagramTitle}</title>
        {/* Triângulo = marca da MIRA; os três pilares ficam nos vértices */}
        <g transform="translate(10 -15.5) scale(1.4)" fill="currentColor">
          <MiraMarkPaths />
        </g>
        <text
          x="150"
          y="18"
          textAnchor="middle"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
        >
          {pillars.top}
        </text>
        <text
          x="50"
          y="240"
          textAnchor="middle"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
        >
          {pillars.left}
        </text>
        <text
          x="250"
          y="240"
          textAnchor="middle"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
        >
          {pillars.right}
        </text>
      </svg>
    </div>
  );
}

export function Metodo() {
  return (
    <SectionWrapper id="metodo" theme="gray" className="!px-0 md:!px-0">
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl shadow-sm md:grid-cols-2">
        {/* Coluna esquerda — claro */}
        <div className="flex flex-col items-center justify-center gap-6 bg-mira-white px-6 py-14 text-center md:px-10">
          <MiraBadge />
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-mira-ink md:text-4xl">
              Método M.I.R.A
            </h2>
            <p className="mt-3 text-sm text-mira-muted">{method.subtitle}</p>
          </div>
        </div>

        {/* Coluna direita — roxo */}
        <div className="bg-mira-purple px-6 py-14 text-mira-white md:px-10">
          <p className="leading-relaxed text-mira-white/85">{method.body}</p>
          <h3 className="mt-8 text-center font-display text-lg font-semibold tracking-wide">
            {method.diagramTitle}
          </h3>
          <TriangulationDiagram />
          <div className="mt-6 text-center">
            <a
              href="#contato"
              className="inline-flex rounded bg-mira-purple-dark px-6 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-mira-white transition-colors hover:bg-mira-black/40"
            >
              Saiba mais
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
