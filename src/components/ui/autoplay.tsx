"use client";

import { useReducedMotion } from "motion/react";
import {
  type RefObject,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { IconPause, IconPlay } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** Intervalo padrão da troca automática (Soluções, Cases, eventos). */
export const AUTOPLAY_MS = 3000;

export interface Autoplay<T extends HTMLElement = HTMLElement> {
  /** Bloco observado: só troca com ele na faixa central da tela. */
  ref: RefObject<T | null>;
  /** `false` com "reduzir movimento" (ou desligado): sem troca e sem controle. */
  enabled: boolean;
  /** Contando agora (sem hover, na tela, aba visível e não parado). */
  running: boolean;
  /** Parado pelo usuário (clique no componente, teclado ou botão). */
  stopped: boolean;
  /** Muda a cada passo: reinicia o anel do controle. */
  cycle: number;
  delay: number;
  stop: () => void;
  toggle: () => void;
}

interface AutoplayOptions {
  /** Avança um item (volta ao primeiro depois do último). */
  onAdvance: () => void;
  delay?: number;
  enabled?: boolean;
}

/**
 * Troca automática de carrosséis/acordeões. Pausa enquanto o mouse está em
 * cima, fora da faixa central da tela ou com a aba oculta (retoma de onde
 * parou). Para de vez quando o usuário interage (`stop`, chamado nos cliques
 * do componente) ou quando o foco do teclado entra no bloco (padrão WAI de
 * carrossel); o `AutoplayControl` retoma. WCAG 2.2.2: há sempre um controle
 * visível de pausa.
 */
export function useAutoplay<T extends HTMLElement = HTMLDivElement>({
  onAdvance,
  delay = AUTOPLAY_MS,
  enabled: enabledOption = true,
}: AutoplayOptions): Autoplay<T> {
  const ref = useRef<T>(null);
  const reduceMotion = useReducedMotion();
  const [stopped, setStopped] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [cycle, setCycle] = useState(0);
  /** Tempo que falta para o próximo passo (preservado nas pausas). */
  const remaining = useRef(delay);
  const advance = useEffectEvent(onAdvance);

  const enabled = enabledOption && !reduceMotion;
  const running = enabled && !stopped && inView && !hovered && pageVisible;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "-25% 0px -25% 0px" },
    );
    observer.observe(el);

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setHovered(true);
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setHovered(false);
    };
    // Foco de teclado entrando no bloco para a troca (o clique do mouse já
    // chama `stop` pelo próprio componente).
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Element | null;
      if (target?.matches(":focus-visible")) setStopped(true);
    };
    const onVisibility = () =>
      setPageVisible(document.visibilityState === "visible");

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `advance` é um Effect Event (useEffectEvent) e não entra nas dependências
  useEffect(() => {
    if (!running) return;
    let timer = 0;
    let startedAt = 0;
    const arm = () => {
      startedAt = performance.now();
      timer = window.setTimeout(tick, remaining.current);
    };
    const tick = () => {
      advance();
      remaining.current = delay;
      setCycle((value) => value + 1);
      arm();
    };
    arm();
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(
        0,
        remaining.current - (performance.now() - startedAt),
      );
    };
  }, [running, delay]);

  return {
    ref,
    enabled,
    running,
    stopped,
    cycle,
    delay,
    stop: () => setStopped(true),
    toggle: () => {
      if (stopped) {
        // Retomar recomeça o passo inteiro (o anel volta do zero).
        remaining.current = delay;
        setCycle((value) => value + 1);
      }
      setStopped(!stopped);
    },
  };
}

/**
 * Botão pausar/retomar da troca automática. O anel enche no tempo de cada
 * passo e congela nas pausas. Cor via `currentColor` (`className`).
 */
export function AutoplayControl({
  autoplay,
  label,
  className,
}: {
  autoplay: Autoplay;
  /** Complemento do rótulo acessível (ex.: "das soluções"). */
  label: string;
  className?: string;
}) {
  if (!autoplay.enabled) return null;
  const { stopped, running, cycle, delay, toggle } = autoplay;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${stopped ? "Retomar" : "Pausar"} troca automática ${label}`}
      className={cn(
        "relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors",
        className,
      )}
    >
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.3"
        />
        {!stopped && (
          <circle
            key={cycle}
            cx="22"
            cy="22"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray="1"
            className="animate-autoplay-ring"
            style={{
              animationDuration: `${delay}ms`,
              animationPlayState: running ? "running" : "paused",
            }}
          />
        )}
      </svg>
      {stopped ? (
        <IconPlay className="size-4" />
      ) : (
        <IconPause className="size-4" />
      )}
    </button>
  );
}
