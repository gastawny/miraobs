import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { siteConfig } from "@/lib/site-config";

/*
 * MODELO INICIAL de Declaração de Acessibilidade, alinhada à WCAG 2.2 (nível
 * AA), à ABNT NBR 17225 e ao eMAG. Revise o status de conformidade conforme as
 * auditorias forem realizadas.
 */

export const metadata: Metadata = {
  title: "Declaração de Acessibilidade — MIRA",
  description:
    "Compromisso e recursos de acessibilidade do site da MIRA (WCAG 2.2 / ABNT NBR 17225).",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-mira-ink">
      {children}
    </h2>
  );
}

export default function AcessibilidadePage() {
  return (
    <LegalPage
      title="Declaração de Acessibilidade"
      updatedAt="23 de junho de 2026"
    >
      <p>
        A inclusão é o princípio que orienta o trabalho da MIRA — e isso vale
        também para esta experiência digital. Buscamos que o site possa ser
        utilizado pelo maior número possível de pessoas, independentemente de
        suas habilidades ou da tecnologia que utilizam.
      </p>

      <section className="space-y-3">
        <H2>Padrões adotados</H2>
        <p>
          Este site tem como meta de conformidade as Diretrizes de
          Acessibilidade para Conteúdo Web (WCAG 2.2) no nível AA, a norma
          brasileira ABNT NBR 17225 e o Modelo de Acessibilidade em Governo
          Eletrônico (eMAG).
        </p>
      </section>

      <section className="space-y-3">
        <H2>Recursos de acessibilidade já implementados</H2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Estrutura HTML semântica com marcos de navegação e hierarquia de
            títulos.
          </li>
          <li>Idioma da página declarado (português do Brasil).</li>
          <li>Link “Pular para o conteúdo” para quem navega por teclado.</li>
          <li>Indicador de foco visível em todos os elementos interativos.</li>
          <li>
            Respeito à preferência de “reduzir movimento” do sistema operacional
            (as animações são desativadas automaticamente).
          </li>
          <li>Formulário de contato com rótulos associados a cada campo.</li>
          <li>
            Textos alternativos e ícones decorativos ocultos para leitores de
            tela.
          </li>
          <li>Navegação operável por teclado e mouse.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <H2>Limitações conhecidas</H2>
        <p>
          O site está em evolução contínua. Algumas imagens ainda são
          provisórias e o conteúdo segue passando por revisões de contraste e de
          linguagem para ampliar a compreensão. Estamos trabalhando para
          corrigir eventuais barreiras remanescentes.
        </p>
      </section>

      <section className="space-y-3">
        <H2>Fale conosco sobre acessibilidade</H2>
        <p>
          Encontrou alguma barreira de acesso ou tem sugestões? Escreva para{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-mira-purple underline underline-offset-2"
          >
            {siteConfig.email}
          </a>
          . Seu retorno nos ajuda a tornar a experiência mais inclusiva.
        </p>
      </section>

      <p className="text-sm text-mira-muted">
        Veja também a nossa{" "}
        <Link
          href="/privacidade"
          className="text-mira-purple underline underline-offset-2"
        >
          Política de Privacidade
        </Link>
        .
      </p>
    </LegalPage>
  );
}
