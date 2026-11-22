import { createConsoleProvider } from "./providers/console";
import { createMailtrapProvider } from "./providers/mailtrap";
import type { EmailMessage, EmailProvider, SendEmailResult } from "./types";

export type { EmailMessage, EmailProvider, SendEmailResult } from "./types";

/**
 * Registro de adaptadores disponíveis.
 *
 * Para adicionar um provedor: crie `./providers/<nome>.ts` implementando
 * `EmailProvider` e acrescente uma linha aqui. Nenhum outro arquivo muda.
 */
const providers = {
  mailtrap: createMailtrapProvider,
  console: createConsoleProvider,
} satisfies Record<string, () => EmailProvider>;

export type EmailProviderName = keyof typeof providers;

const DEFAULT_PROVIDER: EmailProviderName = "mailtrap";

let instance: EmailProvider | undefined;

/**
 * Devolve o provedor configurado em `EMAIL_PROVIDER` (padrão: `mailtrap`).
 * Instanciado sob demanda e memoizado — validar a chave de API no import
 * quebraria o build, que roda sem as variáveis de ambiente.
 */
export function getEmailProvider(): EmailProvider {
  if (instance) return instance;

  const name = process.env.EMAIL_PROVIDER ?? DEFAULT_PROVIDER;
  const factory = providers[name as EmailProviderName];

  if (!factory) {
    throw new Error(
      `EMAIL_PROVIDER "${name}" desconhecido. Opções: ${Object.keys(providers).join(", ")}.`,
    );
  }

  instance = factory();
  return instance;
}

/** Atalho para o caso comum: resolver o provedor e enviar. */
export async function sendEmail(
  message: EmailMessage,
): Promise<SendEmailResult> {
  return getEmailProvider().send(message);
}
