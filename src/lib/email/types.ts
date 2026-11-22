/**
 * Contrato agnóstico de provedor de email.
 *
 * Nada neste arquivo pode importar/mencionar um provedor concreto (Mailtrap,
 * SES, SMTP…). Os adaptadores em `./providers/` implementam `EmailProvider`;
 * o resto da aplicação só conhece estes tipos.
 */

export interface EmailAddress {
  email: string;
  name?: string;
}

/** Destinatário aceito em formato curto ("a@b.com") ou com nome. */
export type EmailRecipient = string | EmailAddress;

export interface EmailMessage {
  from: EmailRecipient;
  to: EmailRecipient | EmailRecipient[];
  subject: string;
  /** Corpo em texto puro — obrigatório (fallback e melhor entregabilidade). */
  text: string;
  /** Corpo HTML opcional. */
  html?: string;
  /** Para onde vai o "Responder" do cliente de email. */
  replyTo?: EmailRecipient;
  attachments?: EmailAttachment[];
}

export interface EmailAttachment {
  filename: string;
  /** Conteúdo em base64. */
  content: string;
  /** MIME type (ex.: `image/png`). */
  contentType: string;
  /**
   * Com `contentId`, o anexo vai embutido (inline) e o HTML o referencia por
   * `cid:<contentId>` — usado para a logo no corpo do email.
   */
  contentId?: string;
}

/**
 * Resultado explícito em vez de exceção: o chamador (server action) sempre
 * precisa tratar a falha para devolver estado ao formulário.
 */
export type SendEmailResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

export interface EmailProvider {
  /** Identificador do adaptador — usado em logs. */
  readonly name: string;
  send(message: EmailMessage): Promise<SendEmailResult>;
}

/** "Nome <a@b.com>" (com ou sem aspas no nome). */
const NAMED_ADDRESS = /^\s*"?([^"<]*?)"?\s*<([^<>\s]+)>\s*$/;

/**
 * Normaliza um destinatário para objeto `{ email, name? }`. Aceita o formato
 * curto ("a@b.com") e o RFC 5322 ("Nome <a@b.com>"), como vem do `.env`.
 */
export function toAddress(recipient: EmailRecipient): EmailAddress {
  if (typeof recipient !== "string") return recipient;

  const match = NAMED_ADDRESS.exec(recipient);
  if (!match) return { email: recipient.trim() };

  const [, name, email] = match;
  return name ? { name, email } : { email };
}

/** Normaliza um ou vários destinatários para uma lista de objetos. */
export function toAddressList(
  recipients: EmailRecipient | EmailRecipient[],
): EmailAddress[] {
  const list = Array.isArray(recipients) ? recipients : [recipients];
  return list.map(toAddress);
}
