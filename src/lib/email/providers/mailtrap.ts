import { MailtrapClient } from "mailtrap";
import {
  type EmailMessage,
  type EmailProvider,
  type SendEmailResult,
  toAddress,
  toAddressList,
} from "../types";

/**
 * Adaptador Mailtrap (Email API/SMTP).
 *
 * Único lugar do projeto que importa o SDK da Mailtrap — trocar de provedor é
 * escrever um irmão deste arquivo e registrá-lo em `../index.ts`.
 *
 * Com `MAILTRAP_SANDBOX_ID` definido, as mensagens caem nessa inbox de teste
 * (Email Sandbox) em vez de serem entregues — bom para dev/preview.
 */
export function createMailtrapProvider(): EmailProvider {
  const token = process.env.MAILTRAP_API_TOKEN;

  if (!token) {
    throw new Error(
      "MAILTRAP_API_TOKEN não configurado — defina no .env para habilitar o envio de email.",
    );
  }

  const rawSandboxId = process.env.MAILTRAP_SANDBOX_ID;
  const sandboxId = rawSandboxId ? Number(rawSandboxId) : undefined;

  if (sandboxId !== undefined && !Number.isInteger(sandboxId)) {
    throw new Error(
      `MAILTRAP_SANDBOX_ID inválido ("${rawSandboxId}") — use o ID numérico da inbox.`,
    );
  }

  const client = new MailtrapClient({
    token,
    ...(sandboxId !== undefined ? { sandbox: true, sandboxId } : {}),
  });

  return {
    name: sandboxId !== undefined ? "mailtrap-sandbox" : "mailtrap",

    async send(message: EmailMessage): Promise<SendEmailResult> {
      try {
        const response = await client.send({
          from: toAddress(message.from),
          to: toAddressList(message.to),
          subject: message.subject,
          text: message.text,
          ...(message.html ? { html: message.html } : {}),
          ...(message.replyTo ? { reply_to: toAddress(message.replyTo) } : {}),
          ...(message.attachments?.length
            ? {
                attachments: message.attachments.map((file) => ({
                  filename: file.filename,
                  content: file.content,
                  type: file.contentType,
                  ...(file.contentId
                    ? { content_id: file.contentId, disposition: "inline" }
                    : { disposition: "attachment" }),
                })),
              }
            : {}),
        });

        const id = response.message_ids[0];
        if (!id) {
          return { ok: false, error: "Mailtrap não retornou um id de envio." };
        }

        return { ok: true, id };
      } catch (cause) {
        // Falha de API/rede (o SDK lança MailtrapError) — nunca vaza para fora
        // da camada de email.
        return {
          ok: false,
          error: cause instanceof Error ? cause.message : String(cause),
        };
      }
    },
  };
}
