"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * App-wide client providers. `reducedMotion="user"` makes every `motion`
 * component respect the OS "reduce motion" setting (disables transform/layout
 * animations, keeps opacity) — WCAG 2.3.3. CSS-level motion (smooth scroll,
 * transitions) is handled by the media query in `globals.css`.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
