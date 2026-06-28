"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import type { SectionTheme } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const themeClasses: Record<SectionTheme, string> = {
  dark: "bg-mira-black text-mira-white",
  light: "bg-mira-white text-mira-ink",
  gray: "bg-mira-gray text-mira-ink",
  purple: "bg-mira-purple text-mira-white",
};

interface SectionWrapperProps {
  id: string;
  theme?: SectionTheme;
  className?: string;
  children: ReactNode;
}

/**
 * Full-bleed section with a themed flat background and a scroll-reveal on its
 * inner container. Every home section should be wrapped by this component.
 */
export function SectionWrapper({
  id,
  theme = "light",
  className,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      data-section-theme={theme}
      className={cn("w-full", themeClasses[theme])}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "mx-auto w-full max-w-[var(--container-max)] px-6 py-20 md:px-8 md:py-28",
          className,
        )}
      >
        {children}
      </motion.div>
    </section>
  );
}
