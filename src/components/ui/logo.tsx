import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Altura via utilitário (`h-*`); a largura acompanha a proporção. */
  className?: string;
  priority?: boolean;
}

/** Logotipo MIRA OBS (PNG 620×440). */
export function Logo({ className, priority }: LogoProps) {
  return (
    <Image
      src={siteConfig.logo}
      alt="MIRA OBS"
      width={620}
      height={440}
      priority={priority}
      // No tema escuro o roxo da logo some no fundo: vira clara.
      className={cn(
        "block h-[46px] w-auto dark:brightness-0 dark:invert",
        className,
      )}
    />
  );
}
