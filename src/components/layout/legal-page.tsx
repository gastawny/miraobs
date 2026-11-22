import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Logo } from "@/components/ui/logo";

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
      <header className="border-b border-mira-line bg-mira-white">
        <div className="mx-auto flex w-full max-w-[var(--container-max)] items-center px-5 py-[18px] md:px-10 xl:px-14">
          <Link href="/" className="flex items-center">
            <Logo priority />
          </Link>
        </div>
      </header>

      <main id="conteudo" className="flex-1 bg-mira-white text-mira-ink">
        <div className="mx-auto w-full max-w-3xl px-6 py-16 md:px-8 md:py-20">
          <Link
            href="/"
            className="font-display text-sm font-semibold text-mira-purple hover:underline"
          >
            ← Voltar ao início
          </Link>

          <h1 className="mt-6 font-display text-4xl font-light tracking-[-0.02em] md:text-5xl">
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
