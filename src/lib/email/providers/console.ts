import type { EmailProvider } from "../types";

/**
 * Adaptador de desenvolvimento: imprime o email no terminal em vez de enviar.
 *
 * Ative com `EMAIL_PROVIDER=console` para trabalhar no formulário sem chave de
 * API e sem gastar quota.
 */
export function createConsoleProvider(): EmailProvider {
  return {
    name: "console",

    async send(message) {
      console.info(
        [
          "",
          "─── email (provider: console) ".padEnd(60, "─"),
          `De:       ${JSON.stringify(message.from)}`,
          `Para:     ${JSON.stringify(message.to)}`,
          `Responder:${JSON.stringify(message.replyTo ?? "—")}`,
          `Assunto:  ${message.subject}`,
          `Anexos:   ${message.attachments?.map((file) => file.filename).join(", ") || "—"}`,
          "",
          message.text,
          "─".repeat(60),
          "",
        ].join("\n"),
      );

      return { ok: true, id: `console-${Date.now()}` };
    },
  };
}
