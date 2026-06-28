"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { navItems, sections, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Solid navbar once scrolled away from the (dark) hero; transparent on top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { threshold: 0.5 },
    );

    const ids = ["hero", ...sections.map((section) => section.id)];
    const observed = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    for (const el of observed) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Over the hero the bar is transparent with light text; treat the open drawer
  // as "solid" so the trigger stays legible.
  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          solid
            ? "border-black/5 bg-mira-white/80 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[var(--container-max)] items-center justify-between px-6 md:px-8">
          <a
            href="#hero"
            className={cn(
              "font-display text-2xl font-bold tracking-[0.25em] transition-colors",
              solid ? "text-mira-purple" : "text-mira-white",
            )}
          >
            {siteConfig.brand}
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "relative font-display text-xs font-semibold uppercase tracking-[0.15em] transition-colors",
                  solid
                    ? activeId === item.id
                      ? "text-mira-purple"
                      : "text-mira-ink/70 hover:text-mira-purple"
                    : activeId === item.id
                      ? "text-mira-white"
                      : "text-mira-white/70 hover:text-mira-white",
                )}
              >
                {item.label}
                {activeId === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className={cn(
                      "absolute -bottom-1.5 left-0 h-0.5 w-full",
                      solid ? "bg-mira-purple" : "bg-mira-white",
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={cn(
              "flex h-10 w-10 items-center justify-center transition-colors md:hidden",
              solid ? "text-mira-ink" : "text-mira-white",
            )}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-mira-black/40 backdrop-blur-sm"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="absolute right-0 top-0 flex h-full w-72 max-w-[80%] flex-col gap-1 bg-mira-white px-6 pt-24"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "border-b border-black/5 py-3 font-display text-sm font-semibold uppercase tracking-[0.15em]",
                    activeId === item.id ? "text-mira-purple" : "text-mira-ink",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-6">
      <span
        className={cn(
          "absolute left-0 block h-0.5 w-6 bg-current transition-transform",
          open ? "top-1.5 rotate-45" : "top-0",
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-1.5 block h-0.5 w-6 bg-current transition-opacity",
          open && "opacity-0",
        )}
      />
      <span
        className={cn(
          "absolute left-0 block h-0.5 w-6 bg-current transition-transform",
          open ? "top-1.5 -rotate-45" : "top-3",
        )}
      />
    </span>
  );
}
