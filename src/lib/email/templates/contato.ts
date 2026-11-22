import { siteConfig } from "@/lib/site-config";
import type { EmailMessage } from "../types";

export interface ContatoEmailData {
  name: string;
  /** Opcional — string vazia quando não informado. */
  company: string;
  email: string;
  /** Opcional — string vazia quando não informado. */
  phone: string;
  topic: string;
  message: string;
}

/**
 * Remetente padrão. A Mailtrap só envia de domínios verificados (Sending
 * Domains); no sandbox qualquer remetente é aceito.
 */
const DEFAULT_FROM = `MIRA <${siteConfig.email}>`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Monta a mensagem do formulário de contato.
 *
 * Devolve um `EmailMessage` puro — não sabe qual provedor vai entregá-lo.
 */
export function buildContatoEmail(data: ContatoEmailData): EmailMessage {
  const fields: [label: string, value: string][] = [
    ["Nome", data.name],
    ["Empresa", data.company],
    ["Email", data.email],
    ["WhatsApp / telefone", data.phone],
    ["Assunto", data.topic],
  ];
  const filled = fields.filter(([, value]) => value);

  const text = [
    ...filled.map(([label, value]) => `${label}: ${value}`),
    "",
    data.message,
  ].join("\n");

  const html = [
    '<div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#231f2b">',
    '<h2 style="color:#503b7c;margin:0 0 16px">Novo contato pelo site</h2>',
    ...filled.map(([label, value]) =>
      label === "Email"
        ? `<p><strong>${label}:</strong> <a href="mailto:${escapeHtml(value)}">${escapeHtml(value)}</a></p>`
        : `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`,
    ),
    '<hr style="border:none;border-top:1px solid #ddd3ea;margin:16px 0">',
    `<p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
    "</div>",
  ].join("");

  return {
    from: process.env.EMAIL_FROM ?? DEFAULT_FROM,
    to: process.env.CONTATO_EMAIL_TO ?? siteConfig.email,
    subject: `Contato pelo site — ${data.topic} — ${data.name}`,
    text,
    html,
    // Responder no cliente de email vai direto para quem preencheu o form.
    replyTo: { email: data.email, name: data.name },
  };
}
