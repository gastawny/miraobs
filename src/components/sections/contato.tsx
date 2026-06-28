"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { IconMail, IconPhone } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site-config";

export function Contato() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Contato pelo site — ${name || "Sem nome"}`;
    const body = `Nome: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <SectionWrapper id="contato" theme="light">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* Coluna esquerda — chamada + contatos */}
        <div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-mira-ink md:text-5xl">
            Vamos conversar?
          </h2>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group flex items-center gap-4"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-mira-purple text-mira-white">
                <IconMail className="size-5" />
              </span>
              <span className="text-mira-ink underline-offset-4 group-hover:underline">
                {siteConfig.email}
              </span>
            </a>
            <a
              href={`tel:+55${siteConfig.phone.replace(/\D/g, "")}`}
              className="group flex items-center gap-4"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-mira-purple text-mira-white">
                <IconPhone className="size-5" />
              </span>
              <span className="text-mira-ink underline-offset-4 group-hover:underline">
                {siteConfig.phone}
              </span>
            </a>
          </div>
        </div>

        {/* Coluna direita — formulário (card roxo) */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-mira-purple p-6 text-mira-white md:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="contato-nome"
                className="font-display text-xs font-semibold uppercase tracking-[0.15em]"
              >
                Nome <span className="text-mira-white/60">*</span>
              </label>
              <input
                id="contato-nome"
                name="nome"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="rounded-md bg-mira-white px-4 py-3 text-mira-ink outline-none ring-mira-purple-light focus:ring-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="contato-email"
                className="font-display text-xs font-semibold uppercase tracking-[0.15em]"
              >
                Email <span className="text-mira-white/60">*</span>
              </label>
              <input
                id="contato-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-md bg-mira-white px-4 py-3 text-mira-ink outline-none ring-mira-purple-light focus:ring-2"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <label
              htmlFor="contato-mensagem"
              className="font-display text-xs font-semibold uppercase tracking-[0.15em]"
            >
              Deixe-nos uma mensagem…
            </label>
            <textarea
              id="contato-mensagem"
              name="mensagem"
              rows={5}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="resize-none rounded-md bg-mira-white px-4 py-3 text-mira-ink outline-none ring-mira-purple-light focus:ring-2"
            />
          </div>

          <div className="mt-5 flex items-start gap-3">
            <input
              id="contato-consentimento"
              name="consentimento"
              type="checkbox"
              required
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-mira-black"
            />
            <label
              htmlFor="contato-consentimento"
              className="text-xs leading-relaxed text-mira-white/85"
            >
              Autorizo o uso dos meus dados para responder a este contato,
              conforme a{" "}
              <Link
                href="/privacidade"
                className="font-semibold underline underline-offset-2"
              >
                Política de Privacidade
              </Link>
              .
            </label>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-mira-black px-7 py-3 font-display text-xs font-semibold uppercase tracking-[0.2em] text-mira-white transition-colors hover:bg-mira-purple-dark"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </SectionWrapper>
  );
}
