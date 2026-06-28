import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { siteConfig } from "@/lib/site-config";

/*
 * MODELO INICIAL de Política de Privacidade (LGPD). Os trechos entre
 * [colchetes] precisam ser preenchidos com os dados reais da MIRA e revisados
 * por apoio jurídico antes de tratar como versão final.
 */

export const metadata: Metadata = {
  title: "Política de Privacidade — MIRA",
  description:
    "Como a MIRA coleta, usa e protege os dados pessoais, conforme a LGPD.",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-mira-ink">
      {children}
    </h2>
  );
}

export default function PrivacidadePage() {
  return (
    <LegalPage title="Política de Privacidade" updatedAt="23 de junho de 2026">
      <p>
        Esta Política de Privacidade descreve como a MIRA — observatório voltado
        à análise e interpretação da sociedade brasileira — coleta, utiliza,
        armazena e protege dados pessoais, em conformidade com a Lei nº
        13.709/2018 (Lei Geral de Proteção de Dados — LGPD).
      </p>

      <section className="space-y-3">
        <H2>1. Controlador dos dados</H2>
        <p>
          O controlador dos dados pessoais tratados neste site é [RAZÃO SOCIAL],
          inscrita no CNPJ sob nº [CNPJ], com sede em [cidade/UF].
        </p>
      </section>

      <section className="space-y-3">
        <H2>2. Dados que coletamos</H2>
        <p>
          Coletamos apenas os dados que você nos fornece voluntariamente ao
          utilizar o formulário de contato: <strong>nome</strong>,{" "}
          <strong>e-mail</strong> e o <strong>conteúdo da mensagem</strong>.
          Este site não utiliza cookies de rastreamento nem coleta dados de
          navegação para fins publicitários.
        </p>
      </section>

      <section className="space-y-3">
        <H2>3. Finalidade do tratamento</H2>
        <p>
          Os dados são utilizados exclusivamente para responder ao seu contato e
          dar andamento a eventuais propostas de trabalho. Não utilizamos seus
          dados para outras finalidades sem o seu consentimento.
        </p>
      </section>

      <section className="space-y-3">
        <H2>4. Base legal</H2>
        <p>
          O tratamento dos dados informados no formulário tem como base legal o{" "}
          <strong>consentimento</strong> do titular (art. 7º, I, da LGPD),
          manifestado no momento do envio, e o atendimento à sua solicitação.
        </p>
      </section>

      <section className="space-y-3">
        <H2>5. Compartilhamento</H2>
        <p>
          Não vendemos nem compartilhamos seus dados com terceiros para fins
          comerciais. O formulário envia a mensagem diretamente ao nosso e-mail
          ({siteConfig.email}) por meio do seu próprio aplicativo de e-mail.
        </p>
      </section>

      <section className="space-y-3">
        <H2>6. Armazenamento e segurança</H2>
        <p>
          Mantemos os dados apenas pelo tempo necessário ao atendimento da sua
          solicitação e adotamos medidas razoáveis para protegê-los contra
          acesso não autorizado, perda ou divulgação indevida.
        </p>
      </section>

      <section className="space-y-3">
        <H2>7. Direitos do titular</H2>
        <p>
          Nos termos do art. 18 da LGPD, você pode, a qualquer momento,
          solicitar confirmação da existência de tratamento, acesso, correção,
          anonimização, portabilidade, eliminação dos dados e revogação do
          consentimento. Para exercer esses direitos, entre em contato pelo
          e-mail abaixo.
        </p>
      </section>

      <section className="space-y-3">
        <H2>8. Encarregado (DPO) e contato</H2>
        <p>
          Para questões relativas a esta Política ou aos seus dados pessoais,
          fale com o encarregado pelo tratamento de dados: [nome do encarregado]
          —{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-mira-purple underline underline-offset-2"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <H2>9. Alterações desta Política</H2>
        <p>
          Esta Política pode ser atualizada periodicamente. A data da última
          atualização é indicada no topo desta página.
        </p>
      </section>

      <p className="text-sm text-mira-muted">
        Veja também a nossa{" "}
        <Link
          href="/acessibilidade"
          className="text-mira-purple underline underline-offset-2"
        >
          Declaração de Acessibilidade
        </Link>
        .
      </p>
    </LegalPage>
  );
}
