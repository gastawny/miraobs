import { siteConfig } from "@/lib/site-config";
import type { EmailAttachment } from "../types";
import { LOGO_HEIGHT, LOGO_PNG_BASE64, LOGO_WIDTH } from "./logo";

/**
 * Casca visual dos emails da MIRA. HTML de email segue regras próprias:
 * layout em tabelas, estilos inline e nada de flex/grid/CSS vars — é o que
 * Gmail, Outlook e Apple Mail renderizam de forma consistente.
 */

/** Paleta da marca — espelha os tokens de `globals.css` (email não lê CSS vars). */
export const colors = {
  purple: "#503b7c",
  purpleLight: "#8c76b8",
  lilac: "#d9cfea",
  mist: "#f5f1fa",
  line: "#ddd3ea",
  white: "#fefefe",
  ink: "#231f2b",
  muted: "#4f4958",
  subtle: "#6f6878",
} as const;

/** Josefin/Quicksand carregam onde há webfont (Apple Mail, iOS); o resto usa o fallback. */
export const fonts = {
  display: "'Josefin Sans','Trebuchet MS',Helvetica,Arial,sans-serif",
  body: "'Quicksand','Segoe UI',Helvetica,Arial,sans-serif",
} as const;

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;600;700&family=Quicksand:wght@500;600;700&display=swap";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const LOGO_CID = "mira-logo";

/** Anexo inline da logo — todo email montado com `emailLayout` precisa dele. */
export const logoAttachment: EmailAttachment = {
  filename: "mira-obs-logo.png",
  content: LOGO_PNG_BASE64,
  contentType: "image/png",
  contentId: LOGO_CID,
};

/** Rótulo curto em caixa alta (como os eyebrows do site). */
export function eyebrow(text: string, color: string = colors.purple): string {
  return `<p style="margin:0 0 10px;font-family:${fonts.display};font-size:12px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:${color}">${escapeHtml(text)}</p>`;
}

interface EmailButton {
  href: string;
  label: string;
  variant?: "solid" | "outline";
}

/**
 * Botões retangulares da marca, lado a lado (empilham no mobile). Célula de
 * tabela pintada + link em bloco: o formato que funciona até no Outlook.
 */
export function emailButtons(buttons: EmailButton[]): string {
  const cells = buttons.map(({ href, label, variant = "solid" }, index) => {
    const solid = variant === "solid";
    const fill = solid ? colors.purple : colors.white;
    const ink = solid ? colors.white : colors.purple;
    const gap = index < buttons.length - 1 ? "padding:0 12px 0 0" : "padding:0";
    const triangle = solid
      ? `&nbsp;&nbsp;<span style="font-size:11px;color:${colors.lilac}">&#9650;</span>`
      : "";
    return `<td class="stack-gap" style="${gap}"><table role="presentation" class="btn" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${fill}" style="background:${fill};border:2px solid ${colors.purple}"><a href="${escapeHtml(href)}" style="display:inline-block;padding:12px 22px;font-family:${fonts.display};font-size:15px;font-weight:700;line-height:1.2;color:${ink};text-decoration:none">${escapeHtml(label)}${triangle}</a></td></tr></table></td>`;
  });
  return `<table role="presentation" class="stack" cellpadding="0" cellspacing="0" border="0"><tr>${cells.join("")}</tr></table>`;
}

/** Faixas lilás / roxo-claro / roxo, como no rodapé da seção de contato. */
function stripes(): string {
  const bar = (color: string, gap: boolean) =>
    `<tr><td height="6" bgcolor="${color}" style="height:6px;background:${color};font-size:0;line-height:0">&nbsp;</td></tr>${gap ? '<tr><td height="4" style="height:4px;font-size:0;line-height:0">&nbsp;</td></tr>' : ""}`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${bar(colors.lilac, true)}${bar(colors.purpleLight, true)}${bar(colors.purple, false)}</table>`;
}

interface EmailLayoutProps {
  /** `<title>` do documento — use o assunto. */
  title: string;
  /** Prévia exibida na lista da caixa de entrada (oculta no corpo). */
  preheader: string;
  /** Linhas (`<tr>`) do cartão principal, abaixo da logo. */
  content: string;
  /** Texto miúdo abaixo do cartão (HTML já escapado). */
  footer: string;
}

export function emailLayout({
  title,
  preheader,
  content,
  footer,
}: EmailLayoutProps): string {
  // Espaçadores invisíveis: impedem o cliente de completar a prévia com o
  // texto do corpo.
  const preheaderFill = "&#847;&zwnj;&nbsp;".repeat(60);

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(title)}</title>
<link href="${FONTS_URL}" rel="stylesheet">
<!--[if mso]><style>table,td,p,a,h1,span{font-family:Arial,sans-serif!important}</style><![endif]-->
<style>
  body{margin:0;padding:0;width:100%!important;-webkit-text-size-adjust:100%}
  a{color:${colors.purple}}
  @media (max-width:620px){
    .px{padding-left:24px!important;padding-right:24px!important}
    .h1{font-size:26px!important}
    .stack,.stack>tbody,.stack>tbody>tr,.stack>tbody>tr>td{display:block!important;width:100%!important}
    .stack-gap{padding:0 0 12px!important}
    .btn{width:100%!important}
    .btn a{display:block!important;text-align:center!important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${colors.mist}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${escapeHtml(preheader)}${preheaderFill}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${colors.mist}" style="background:${colors.mist}">
<tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="${colors.white}" style="width:100%;max-width:600px;background:${colors.white};border:1px solid ${colors.line}">
<tr><td class="px" style="padding:32px 40px 0">
<img src="cid:${LOGO_CID}" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}" alt="MIRA OBS" style="display:block;width:${LOGO_WIDTH}px;height:auto;border:0;font-family:${fonts.display};font-size:24px;font-weight:700;color:${colors.purple}">
</td></tr>
${content}
<tr><td style="padding:0">${stripes()}</td></tr>
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">
<tr><td class="px" style="padding:24px 40px 0;font-family:${fonts.body};font-size:12px;line-height:1.6;color:${colors.subtle};text-align:center">
${footer}<br><span style="font-family:${fonts.display};font-weight:600;letter-spacing:0.08em">${escapeHtml(siteConfig.brand)} · ${escapeHtml(siteConfig.tagline)}</span>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
