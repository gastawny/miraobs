"use server";

import { type SendEmailResult, sendEmail } from "@/lib/email";
import { buildContatoEmail } from "@/lib/email/templates/contato";
import { contact } from "@/lib/site-config";

const MAX_NAME = 100;
const MAX_COMPANY = 100;
const MAX_EMAIL = 254;
const MAX_PHONE = 30;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOPICS: readonly string[] = contact.topics;

export type ContatoField =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "topic"
  | "message"
  | "consent";

export interface ContatoFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
}

export interface ContatoFormState {
  status: "idle" | "success" | "error";
  /** Mensagem geral exibida acima do formulário. */
  message?: string;
  fieldErrors?: Partial<Record<ContatoField, string>>;
  /** Valores devolvidos para repopular o form quando a validação falha. */
  values?: ContatoFormValues;
}

export async function enviarContato(
  _prevState: ContatoFormState,
  formData: FormData,
): Promise<ContatoFormState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();

  const values: ContatoFormValues = {
    name: field("nome"),
    company: field("empresa"),
    email: field("email"),
    phone: field("telefone"),
    topic: field("tema"),
    message: field("mensagem"),
    consent: formData.get("consentimento") === "on",
  };
  const { name, company, email, phone, topic, message, consent } = values;
  const fieldErrors: Partial<Record<ContatoField, string>> = {};

  if (!name) fieldErrors.name = "Informe seu nome.";
  else if (name.length > MAX_NAME)
    fieldErrors.name = `Máximo de ${MAX_NAME} caracteres.`;

  if (company.length > MAX_COMPANY)
    fieldErrors.company = `Máximo de ${MAX_COMPANY} caracteres.`;

  if (!email) fieldErrors.email = "Informe seu e-mail.";
  else if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email))
    fieldErrors.email = "Informe um e-mail válido.";

  if (phone.length > MAX_PHONE)
    fieldErrors.phone = `Máximo de ${MAX_PHONE} caracteres.`;

  if (!TOPICS.includes(topic)) fieldErrors.topic = "Escolha uma das opções.";

  if (!message) fieldErrors.message = "Conte qual é o seu desafio.";
  else if (message.length > MAX_MESSAGE)
    fieldErrors.message = `Máximo de ${MAX_MESSAGE} caracteres.`;

  if (!consent)
    fieldErrors.consent = "É preciso autorizar o uso dos seus dados.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Confira os campos destacados.",
      fieldErrors,
      values,
    };
  }

  // try/catch cobre também a resolução do provedor (env ausente/ inválida),
  // que lança antes de qualquer envio — sem isso a action viraria um 500.
  let result: SendEmailResult;
  try {
    result = await sendEmail(
      buildContatoEmail({ name, company, email, phone, topic, message }),
    );
  } catch (cause) {
    result = {
      ok: false,
      error: cause instanceof Error ? cause.message : String(cause),
    };
  }

  if (!result.ok) {
    // Detalhe do provedor fica no log do servidor; usuário vê texto genérico.
    console.error("[contato] falha ao enviar email:", result.error);
    return {
      status: "error",
      message:
        "Não conseguimos enviar sua mensagem agora. Tente novamente em instantes.",
      values,
    };
  }

  return {
    status: "success",
    message: "Mensagem enviada! Responderemos em breve.",
  };
}
