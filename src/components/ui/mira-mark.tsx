interface MiraMarkProps {
  className?: string;
}

/**
 * Fatias (paths) do símbolo da MIRA, sem o `<svg>` externo — para reaproveitar
 * dentro de outros SVGs (ex.: o diagrama de triangulação). Não definem `fill`,
 * então herdam a cor do elemento ancestral (use `fill="currentColor"`).
 */
export function MiraMarkPaths() {
  return (
    <>
      <path opacity="0.15" d="M142.6 114.6L100 32.5 66.4 97.4l76.2 17.2z" />
      <path
        opacity="0.4"
        d="M55.6 118.1l87.6-2.1-.6-1.4-76.2-17.2-10.8 20.7z"
      />
      <path opacity="0.6" d="M49.7 129.3l94.3-11.8-.8-1.5-87.6 2.1-5.9 11.2z" />
      <path
        opacity="0.8"
        d="M35.7 156.6l109.4-37.2-1.1-1.9-94.3 11.8-14 27.3z"
      />
      <path d="M145.1 119.4L35.7 156.6 30 167.5h140" />
    </>
  );
}

/**
 * Símbolo da MIRA — montanha/triângulo em fatias horizontais com opacidade
 * crescente (do topo translúcido à base sólida). Desenha com `currentColor`,
 * então a cor vem da classe utilitária (`text-mira-*`) e a opacidade de cada
 * fatia é preservada em qualquer cor.
 */
export function MiraMark({ className }: MiraMarkProps) {
  return (
    <svg
      viewBox="30 32.5 140 135"
      fill="currentColor"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      <MiraMarkPaths />
    </svg>
  );
}
