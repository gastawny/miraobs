import { siteConfig } from "@/lib/site-config";
import type { EmailMessage } from "../types";
import {
  colors,
  emailButtons,
  emailLayout,
  escapeHtml,
  eyebrow,
  fonts,
  logoAttachment,
} from "./layout";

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

const PREHEADER_LENGTH = 110;

/** Link do WhatsApp quando o telefone parece celular brasileiro (DDD + 9 dígitos). */
function whatsappUrl(phone: string): string | undefined {
  const digits = phone.replace(/\D/g, "");
  const local =
    digits.length === 13 && digits.startsWith("55") ? digits.slice(2) : digits;
  return /^\d{2}9\d{8}$/.test(local) ? `https://wa.me/55${local}` : undefined;
}

/** `mailto:` com o endereço codificado — `?`/`&` no email não viram parâmetros. */
function mailto(email: string, subject?: string): string {
  const address = encodeURIComponent(email).replace(/%40/g, "@");
  return subject
    ? `mailto:${address}?subject=${encodeURIComponent(subject)}`
    : `mailto:${address}`;
}

function snippet(text: string, max: number): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max).trimEnd()}…` : flat;
}

/**
 * Monta a mensagem do formulário de contato (para a equipe da MIRA).
 *
 * Devolve um `EmailMessage` puro — não sabe qual provedor vai entregá-lo.
 */
export function buildContatoEmail(data: ContatoEmailData): EmailMessage {
  const subject = `Contato pelo site — ${data.topic} — ${data.name}`;
  const whatsapp = whatsappUrl(data.phone);
  const replyHref = mailto(data.email, `Re: ${subject}`);

  // ─── Texto puro ──────────────────────────────────────────────────────────
  const fields: [label: string, value: string][] = [
    ["Nome", data.name],
    ["Empresa", data.company],
    ["E-mail", data.email],
    ["WhatsApp / telefone", data.phone],
    ["Assunto", data.topic],
  ];
  const filled = fields.filter(([, value]) => value);

  const text = [
    "NOVO CONTATO PELO SITE",
    `Mensagem de ${data.name}${data.company ? ` — ${data.company}` : ""}`,
    "",
    data.message,
    "",
    "— Dados do contato —",
    ...filled.map(([label, value]) => `${label}: ${value}`),
    "",
    `Responda este e-mail para falar direto com ${data.name}.`,
    ...(whatsapp ? [`WhatsApp: ${whatsapp}`] : []),
    "",
    `Recebido pelo formulário de contato de ${siteConfig.displayUrl}, com consentimento de uso dos dados (LGPD).`,
  ].join("\n");

  // ─── HTML ────────────────────────────────────────────────────────────────
  const link = (href: string, label: string) =>
    `<a href="${escapeHtml(href)}" style="color:${colors.purple};font-weight:700;text-decoration:underline">${escapeHtml(label)}</a>`;

  const badge = (label: string) =>
    `<span style="display:inline-block;padding:3px 12px;background:${colors.lilac};font-family:${fonts.display};font-size:13px;font-weight:700;letter-spacing:0.04em;color:${colors.purple}">${escapeHtml(label)}</span>`;

  const details: [label: string, html: string][] = [
    ["Nome", escapeHtml(data.name)],
    ["Empresa", data.company && escapeHtml(data.company)],
    ["E-mail", link(mailto(data.email), data.email)],
    [
      "WhatsApp / telefone",
      data.phone &&
        (whatsapp ? link(whatsapp, data.phone) : escapeHtml(data.phone)),
    ],
    ["Assunto", badge(data.topic)],
  ];

  const detailRows = details
    .filter(([, html]) => html)
    .map(
      ([label, html]) =>
        `<tr><td width="38%" valign="top" style="padding:12px 12px 12px 0;border-top:1px solid ${colors.line};font-family:${fonts.body};font-size:13px;line-height:1.5;color:${colors.subtle}">${label}</td><td valign="top" style="padding:12px 0;border-top:1px solid ${colors.line};font-family:${fonts.body};font-size:15px;font-weight:600;line-height:1.5;color:${colors.ink}">${html}</td></tr>`,
    )
    .join("");

  const messageHtml = escapeHtml(data.message).replace(/\r?\n/g, "<br>");

  const content = `
<tr><td class="px" style="padding:28px 40px 0">
${eyebrow("Novo contato pelo site")}
<h1 class="h1" style="margin:0;font-family:${fonts.display};font-size:30px;font-weight:300;line-height:1.15;letter-spacing:-0.01em;color:${colors.ink}">Mensagem de <strong style="font-weight:700;color:${colors.purple}">${escapeHtml(data.name)}</strong></h1>
${data.company ? `<p style="margin:8px 0 0;font-family:${fonts.body};font-size:15px;line-height:1.5;color:${colors.muted}">${escapeHtml(data.company)}</p>` : ""}
</td></tr>
<tr><td class="px" style="padding:24px 40px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="${colors.mist}" style="padding:20px 24px;background:${colors.mist};border-left:3px solid ${colors.purple};font-family:${fonts.body};font-size:16px;line-height:1.65;color:${colors.ink}">${messageHtml}</td>
</tr></table>
</td></tr>
<tr><td class="px" style="padding:32px 40px 0">
${eyebrow("Dados do contato", colors.subtle)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${detailRows}</table>
</td></tr>
<tr><td class="px" style="padding:28px 40px 40px">
${emailButtons([
  { href: replyHref, label: "Responder por e-mail" },
  ...(whatsapp
    ? [
        {
          href: whatsapp,
          label: "Chamar no WhatsApp",
          variant: "outline" as const,
        },
      ]
    : []),
])}
</td></tr>`;

  const html = emailLayout({
    title: subject,
    preheader: `${data.topic} · ${data.company ? `${data.company} · ` : ""}${snippet(data.message, PREHEADER_LENGTH)}`,
    content,
    footer: `Recebido pelo formulário de contato de ${escapeHtml(siteConfig.displayUrl)}, com consentimento de uso dos dados (LGPD).<br>Responder este e-mail fala direto com ${escapeHtml(data.name)}.`,
  });

  return {
    from: process.env.EMAIL_FROM ?? DEFAULT_FROM,
    to: process.env.CONTATO_EMAIL_TO ?? siteConfig.email,
    subject,
    text,
    html,
    // Responder no cliente de email vai direto para quem preencheu o form.
    replyTo: { email: data.email, name: data.name },
    attachments: [logoAttachment],
  };
}
