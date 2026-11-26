/**
 * Temas de cor do site. O tema ativo fica em `data-theme` no <html> e as
 * paletas estão em `globals.css`. O script `themeScript` (no <head> do layout)
 * aplica a escolha salva antes da primeira pintura; sem escolha, segue o modo
 * escuro do aparelho. Sem React aqui (o layout, servidor, importa o script);
 * os hooks ficam em `components/layout/theme-menu.tsx`.
 */
export const THEMES = [
  { id: "light", label: "Claro", description: "Visual padrão da marca." },
  {
    id: "dark",
    label: "Escuro",
    description: "Fundo escuro, com menos brilho.",
  },
  {
    id: "colorblind",
    label: "Daltonismo",
    description: "Azul e âmbar, com mais contraste.",
  },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const STORAGE_KEY = "mira-theme";
const THEME_IDS: readonly string[] = THEMES.map((theme) => theme.id);
export const DARK_QUERY = "(prefers-color-scheme: dark)";

export const isTheme = (value: unknown): value is ThemeId =>
  typeof value === "string" && THEME_IDS.includes(value);

/** Roda no <head>, antes da pintura: evita o "flash" do tema errado. */
export const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(${JSON.stringify(THEME_IDS)}.indexOf(t)<0)t=matchMedia(${JSON.stringify(DARK_QUERY)}).matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function readTheme(): ThemeId {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : "light";
}

export function readSaved(): ThemeId | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function applyTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
}

/** Aplica e salva a escolha da pessoa. */
export function setTheme(id: ThemeId) {
  applyTheme(id);
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Sem armazenamento (modo privado): vale só nesta visita.
  }
}
