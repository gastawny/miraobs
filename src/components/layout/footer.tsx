import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-mira-black text-mira-white">
      <div className="mx-auto grid w-full max-w-[var(--container-max)] gap-8 px-6 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl font-bold tracking-[0.25em] text-mira-purple-light">
            {siteConfig.brand}
          </p>
          <p className="mt-3 max-w-xs text-sm text-mira-white/60">
            {siteConfig.tagline}
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <p className="mb-1 font-display text-xs font-semibold uppercase tracking-[0.15em] text-mira-white/60">
            Navegação
          </p>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="text-sm text-mira-white/70 transition-colors hover:text-mira-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          <p className="mb-1 font-display text-xs font-semibold uppercase tracking-[0.15em] text-mira-white/60">
            Contato
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm text-mira-white/70 transition-colors hover:text-mira-white"
          >
            {siteConfig.email}
          </a>
          <a
            href={`tel:+55${siteConfig.phone.replace(/\D/g, "")}`}
            className="text-sm text-mira-white/70 transition-colors hover:text-mira-white"
          >
            {siteConfig.phone}
          </a>

          <p className="mb-1 mt-4 font-display text-xs font-semibold uppercase tracking-[0.15em] text-mira-white/60">
            Legal
          </p>
          <Link
            href="/privacidade"
            className="text-sm text-mira-white/70 transition-colors hover:text-mira-white"
          >
            Política de Privacidade
          </Link>
          <Link
            href="/acessibilidade"
            className="text-sm text-mira-white/70 transition-colors hover:text-mira-white"
          >
            Acessibilidade
          </Link>
        </div>
      </div>

      <div className="border-t border-mira-white/10">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-6 py-5 md:px-8">
          <p className="text-xs text-mira-white/60">
            © {new Date().getFullYear()} {siteConfig.brand}. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
