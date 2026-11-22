import type { ReactNode } from "react";
import { Triangle } from "@/components/ui/triangle";
import { cn } from "@/lib/utils";

const variants = {
  solid: "bg-mira-purple text-mira-white hover:bg-mira-purple-dark",
  light: "bg-mira-white text-mira-purple hover:bg-mira-lilac",
} as const;

const sizes = {
  sm: "min-h-[46px] px-[22px] text-[15px]",
  md: "min-h-[52px] px-[26px] text-base",
  lg: "min-h-[54px] px-7 text-base",
} as const;

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Triângulo da marca depois do texto. */
  withTriangle?: boolean;
  onClick?: () => void;
  className?: string;
}

/** CTA retangular da marca (âncoras da home). */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  size = "md",
  withTriangle = false,
  onClick,
  className,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-3 font-display font-semibold no-underline transition-colors",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
      {withTriangle && (
        <Triangle className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      )}
    </a>
  );
}
