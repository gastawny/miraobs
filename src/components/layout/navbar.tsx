"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "@/components/ui/logo";
import { navCta, navItems, sections } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const MOBILE_MENU_ID = "menu-mobile";

/** Drawer desliza da direita e os links entram em cascata. */
const drawer: Variants = {
  closed: { x: "100%", transition: { duration: 0.25, ease: "easeIn" } },
  open: {
    x: 0,
    transition: {
      type: "tween",
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      delayChildren: 0.12,
      staggerChildren: 0.05,
    },
  },
};

const drawerItem: Variants = {
  closed: { opacity: 0, x: 24 },
  open: { opacity: 1, x: 0 },
};

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  // Sombra discreta só depois de rolar (no topo, a barra se funde ao hero) e
  // barra de progresso de leitura na base do header.
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  // Destaca a seção que cruza o meio da tela (funciona com seções altas).
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Trava o scroll e fecha com Esc enquanto o menu mobile está aberto.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 bg-mira-white transition-shadow duration-300",
          scrolled && "shadow-[0_1px_0_var(--color-mira-line)]",
        )}
      >
        <nav
          aria-label="Principal"
          className="mx-auto flex w-full max-w-[var(--container-max)] items-center justify-between gap-8 px-5 py-[18px] md:px-10 xl:px-14"
        >
          <a href="#topo" className="flex items-center">
            <Logo priority />
          </a>

          <div className="hidden items-center gap-[30px] font-display text-[15px] font-semibold tracking-[0.04em] md:flex">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative py-2 transition-colors hover:text-mira-purple",
                    active ? "text-mira-purple" : "text-mira-ink",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 bottom-0.5 h-0.5 bg-mira-purple"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
            <ButtonLink href={navCta.href} size="sm" withTriangle>
              {navCta.label}
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center text-mira-ink md:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </nav>
        <motion.div
          aria-hidden="true"
          style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-mira-purple"
        />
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
              tabIndex={-1}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-mira-ink/40 backdrop-blur-sm"
            />
            <motion.nav
              id={MOBILE_MENU_ID}
              aria-label="Menu"
              variants={drawer}
              initial="closed"
              animate="open"
              exit="closed"
              className="absolute right-0 top-0 flex h-full w-72 max-w-[80%] flex-col gap-1 bg-mira-white px-6 pt-24"
            >
              {navItems.map((item) => (
                <motion.a
                  key={item.id}
                  variants={drawerItem}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "border-b border-mira-line py-3 font-display text-lg font-semibold",
                    activeId === item.id ? "text-mira-purple" : "text-mira-ink",
                  )}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div variants={drawerItem} className="mt-6 flex">
                <ButtonLink
                  href={navCta.href}
                  withTriangle
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 justify-center"
                >
                  {navCta.label}
                </ButtonLink>
              </motion.div>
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
