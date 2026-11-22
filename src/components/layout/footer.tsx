import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { footerNav, siteConfig } from "@/lib/site-config";

const linkClass =
  "text-mira-muted no-underline transition-colors hover:text-mira-purple";

export function Footer() {
  return (
    <footer className="bg-mira-white text-mira-ink">
      <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-9 px-5 pt-12 pb-7 md:px-10 xl:px-14">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] items-start gap-x-10 gap-y-7">
          <Link href="/" className="self-start">
            <Logo className="h-[72px]" />
          </Link>

          {footerNav.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="flex flex-col gap-2 text-sm"
            >
              <span className="font-display text-[15px] font-bold">
                {group.title}
              </span>
              {group.links.map((link) => (
                <a key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ))}
            </nav>
          ))}

          <nav aria-label="Contato" className="flex flex-col gap-2 text-sm">
            <span className="font-display text-[15px] font-bold">Contato</span>
            <a href={`mailto:${siteConfig.email}`} className={linkClass}>
              {siteConfig.email}
            </a>
            <a href={siteConfig.whatsappUrl} className={linkClass}>
              {siteConfig.phone}
            </a>
            <a href={siteConfig.url} className={linkClass}>
              {siteConfig.displayUrl}
            </a>
          </nav>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t-2 border-mira-purple pt-5 text-[13px] text-mira-muted">
          <span>
            © {new Date().getFullYear()} {siteConfig.brand} · Pesquisa |
            Estratégia | Inclusão
          </span>
          <span className="flex flex-wrap gap-6">
            <Link
              href="/privacidade"
              className="underline hover:text-mira-purple"
            >
              Política de Privacidade
            </Link>
            <Link
              href="/acessibilidade"
              className="underline hover:text-mira-purple"
            >
              Acessibilidade
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
