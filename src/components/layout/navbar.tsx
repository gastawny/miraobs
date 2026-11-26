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
import { useEffect, useRef, useState } from "react";
import { ThemeMenu } from "@/components/layout/theme-menu";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "@/components/ui/logo";
import { navCta, navItems, sections } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const MOBILE_MENU_ID = "menu-mobile";
const SECTION_IDS = new Set<string>(sections.map((section) => section.id));
/** Distância mínima entre o header e o conteúdo quando a seção não cabe. */
const MIN_GAP = 24;

/**
 * Onde rolar para mostrar a seção: o conteúdo (sem o padding do container)
 * fica centralizado na área abaixo do header; se não couber, o topo dele fica
 * `MIN_GAP` abaixo do header.
 */
function sectionScrollTop(section: HTMLElement, headerHeight: number) {
  if (section.id === "topo") return 0;
  const content = section.querySelector<HTMLElement>(
    ":scope > [data-section-content]",
  );
  const last = section.lastElementChild;
  const padTop = content
    ? Number.parseFloat(getComputedStyle(content).paddingTop)
    : 0;
  // O último bloco pode ser o container ou um `trailing` (ex.: Movimento).
  const padBottom =
    last instanceof HTMLElement
      ? Number.parseFloat(getComputedStyle(last).paddingBottom)
      : 0;
  const rect = section.getBoundingClientRect();
  const contentTop = rect.top + window.scrollY + padTop;
  const contentHeight = rect.height - padTop - padBottom;
  const available = window.innerHeight - headerHeight;
  const gap = Math.max(MIN_GAP, (available - contentHeight) / 2);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  return Math.min(maxScroll, Math.max(0, contentTop - headerHeight - gap));
}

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
  const headerRef = useRef<HTMLElement>(null);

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

  // Links para seções da página (menu, CTAs, rodapé): rola até a seção com o
  // conteúdo centralizado (ver `sectionScrollTop`) em vez de colá-lo no
  // header. O skip link e links com modificador seguem o comportamento nativo.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") {
        return;
      }
      const url = new URL(link.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      ) {
        return;
      }
      const id = decodeURIComponent(url.hash.slice(1));
      const section = SECTION_IDS.has(id) ? document.getElementById(id) : null;
      if (!section) return;

      event.preventDefault();
      // Próximo frame: o menu mobile já fechou e destravou a rolagem.
      requestAnimationFrame(() => {
        const headerHeight = headerRef.current?.offsetHeight ?? 0;
        window.scrollTo({
          top: sectionScrollTop(section, headerHeight),
          behavior: reduceMotion ? "auto" : "smooth",
        });
        if (window.location.hash !== url.hash) {
          window.history.pushState(null, "", url.hash);
        }
        // Como no salto nativo, o próximo Tab parte da seção.
        if (!section.hasAttribute("tabindex")) {
          section.setAttribute("tabindex", "-1");
          section.addEventListener(
            "blur",
            () => section.removeAttribute("tabindex"),
            { once: true },
          );
        }
        section.focus({ preventScroll: true });
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reduceMotion]);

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
        ref={headerRef}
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

          {/* Barra horizontal a partir de `lg` (5 itens + tema + CTA não
              cabem antes); abaixo disso, hambúrguer + drawer. */}
          <div className="flex items-center gap-1 lg:gap-6 xl:gap-[30px]">
            <div className="hidden items-center gap-6 font-display text-[15px] font-semibold tracking-[0.04em] lg:flex xl:gap-[30px]">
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
            </div>
            <ThemeMenu />
            <ButtonLink
              href={navCta.href}
              size="sm"
              withTriangle
              className="hidden lg:inline-flex"
            >
              {navCta.label}
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex size-11 items-center justify-center text-mira-ink lg:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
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
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              type="button"
              aria-label="Fechar menu"
              tabIndex={-1}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-mira-scrim/50 backdrop-blur-sm"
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
