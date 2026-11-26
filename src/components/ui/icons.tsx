import type { ReactNode } from "react";

interface IconProps {
  className?: string;
}

/**
 * Inline SVG icon set. All icons draw with `currentColor` and a 24×24 viewBox,
 * so size/color come from Tailwind classes on the element (`text-*`, `size-*`).
 * Sempre decorativos: o rótulo acessível fica no controle que os contém.
 */
function StrokeIcon({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function IconMail({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3 7l9 6 9-6" />
    </StrokeIcon>
  );
}

export function IconWhatsapp({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      <path d="M9 9.5c.3 1.8 2 3.6 3.9 4.2l1.3-1.1 1.8.8c-.2 1-1 1.7-2 1.6-3-.3-5.9-3.2-6.1-6.2-.1-1 .6-1.8 1.6-2l.8 1.8z" />
    </StrokeIcon>
  );
}

export function IconArrowLeft({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </StrokeIcon>
  );
}

export function IconArrowRight({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </StrokeIcon>
  );
}

/** Item expansível (acordeão): aponta para baixo; girar 180° quando aberto. */
export function IconChevronDown({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M6 9l6 6 6-6" />
    </StrokeIcon>
  );
}

/** Link externo (abre em nova aba). */
export function IconExternal({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M7 17L17 7M9 7h8v8" />
    </StrokeIcon>
  );
}

/** Tema de cores (contraste): círculo com metade preenchida. */
export function IconTheme({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function IconPause({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M9 5v14M15 5v14" />
    </StrokeIcon>
  );
}

export function IconPlay({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M7 5l12 7-12 7z" />
    </StrokeIcon>
  );
}
