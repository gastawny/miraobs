import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/lib/site-config";

interface LegalPageProps {
  title: string;
  updatedAt?: string;
  children: ReactNode;
}

/**
 * Minimal shell for standalone content pages (privacidade, acessibilidade):
 * a back-to-home header, a single-column readable `<main>` and the shared
 * footer. The `id="conteudo"` is the target of the skip link in the root
 * layout.
 */
export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <>
      <header className="border-b border-black/5 bg-mira-white">
        <div className="mx-auto flex h-16 w-full max-w-[var(--container-max)] items-center px-6 md:px-8">
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-[0.25em] text-mira-purple"
          >
            {siteConfig.brand}
          </Link>
        </div>
      </header>

      <main id="conteudo" className="flex-1 bg-mira-white text-mira-ink">
        <div className="mx-auto w-full max-w-3xl px-6 py-16 md:px-8 md:py-20">
          <Link
            href="/"
            className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-mira-purple hover:underline"
          >
            ← Voltar ao início
          </Link>

          <h1 className="mt-6 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            {title}
          </h1>
          {updatedAt && (
            <p className="mt-2 text-sm text-mira-muted">
              Última atualização: {updatedAt}
            </p>
          )}

          <div className="mt-10 space-y-6 leading-relaxed text-mira-ink/80">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
