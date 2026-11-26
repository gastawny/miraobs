"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconTheme } from "@/components/ui/icons";
import {
  applyTheme,
  DARK_QUERY,
  isTheme,
  readSaved,
  readTheme,
  STORAGE_KEY,
  setTheme,
  THEMES,
  type ThemeId,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Observa o `data-theme` do <html> (trocado aqui, por outra aba ou pelo SO). */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

/** Tema ativo (no servidor, "light"). */
function useTheme(): ThemeId {
  return useSyncExternalStore(subscribe, readTheme, () => "light");
}

/**
 * Mantém o tema em dia: sem escolha salva, acompanha o modo escuro do
 * aparelho; com outra aba trocando o tema, aplica aqui também.
 */
function useThemeSync() {
  useEffect(() => {
    const media = matchMedia(DARK_QUERY);
    const onSystemChange = () => {
      if (!readSaved()) applyTheme(media.matches ? "dark" : "light");
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isTheme(event.newValue)) {
        applyTheme(event.newValue);
      }
    };
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
}

const PANEL_ID = "menu-tema";

/** Amostra da paleta: o próprio `data-theme` troca os tokens só aqui dentro. */
function ThemeSwatch({ id }: { id: ThemeId }) {
  return (
    <span
      data-theme={id}
      aria-hidden="true"
      className="flex shrink-0 overflow-hidden rounded-full border border-mira-line"
    >
      <span className="size-4 bg-mira-white" />
      <span className="size-4 bg-mira-purple" />
      <span className="size-4 bg-mira-lilac" />
    </span>
  );
}

/**
 * Seletor de tema (Claro, Escuro, Daltonismo): botão de ícone que abre um
 * painel com radios nativos (setas trocam a opção). Fecha com Esc (o foco
 * volta ao botão), clique fora ou quando o foco sai. O painel só existe
 * aberto, então o HTML do servidor não depende do tema.
 */
export function ThemeMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useThemeSync();

  useEffect(() => {
    if (!open) return;
    // Clique ou foco fora do seletor fecha o painel.
    const onOutside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Tema de cores"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex size-11 cursor-pointer items-center justify-center transition-colors hover:text-mira-purple",
          open ? "text-mira-purple" : "text-mira-ink",
        )}
      >
        <IconTheme className="size-[22px]" />
      </button>

      {open && (
        <div
          id={PANEL_ID}
          className="absolute top-full right-0 z-50 mt-2 w-[min(18rem,calc(100vw-2.5rem))] border border-mira-line border-t-2 border-t-mira-purple bg-mira-white p-3 text-mira-ink shadow-[0_16px_32px_-16px_var(--color-mira-scrim)]"
        >
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-2 px-2 font-display text-sm font-bold">
              Tema de cores
            </legend>
            {THEMES.map((option) => (
              <label
                key={option.id}
                className="flex cursor-pointer items-center gap-3 p-2 transition-colors hover:bg-mira-mist has-checked:bg-mira-mist"
              >
                <input
                  type="radio"
                  name="mira-tema"
                  value={option.id}
                  checked={theme === option.id}
                  onChange={() => setTheme(option.id)}
                  className="size-4 shrink-0 accent-mira-purple"
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-display text-[15px] font-semibold">
                    {option.label}
                  </span>
                  <span className="text-[13px] leading-snug text-mira-muted">
                    {option.description}
                  </span>
                </span>
                <ThemeSwatch id={option.id} />
              </label>
            ))}
          </fieldset>
        </div>
      )}
    </div>
  );
}
