"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { type ReactNode, useActionState } from "react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { IconMail, IconWhatsapp } from "@/components/ui/icons";
import { growX, RevealItem, Stagger, slideRight } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { Eyebrow } from "@/components/ui/section-heading";
import { Triangle } from "@/components/ui/triangle";
import {
  type ContatoField,
  type ContatoFormState,
  enviarContato,
} from "@/lib/actions/contato";
import { contact, sectionsById, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "contato-titulo";
const FORM_TITLE_ID = "contato-form-titulo";

const initialState: ContatoFormState = { status: "idle" };

const inputClass =
  "min-h-12 border-[1.5px] border-mira-purple-light bg-mira-white px-3.5 text-base text-mira-ink transition-colors hover:border-mira-purple aria-[invalid=true]:border-mira-purple";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  /** Recebe os atributos de acessibilidade a aplicar no controle. */
  children: (a11y: {
    id: string;
    "aria-invalid"?: true;
    "aria-describedby"?: string;
  }) => ReactNode;
}

/** Label + controle + erro ligado via aria-describedby/aria-invalid. */
function Field({ id, label, error, children }: FieldProps) {
  const errorId = `${id}-erro`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="text-[13px] font-semibold text-mira-purple">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contato() {
  const [state, formAction, isPending] = useActionState(
    enviarContato,
    initialState,
  );
  const errors: Partial<Record<ContatoField, string>> = state.fieldErrors ?? {};
  const values = state.values;

  return (
    <SectionWrapper
      section={sectionsById.contato}
      labelledBy={TITLE_ID}
      className="grid items-start gap-x-[72px] gap-y-12 pb-[clamp(56px,6vw,80px)] lg:grid-cols-2"
      trailing={
        // Faixas decorativas da marca — crescem da esquerda, uma após a outra.
        <Stagger
          aria-hidden="true"
          stagger={0.15}
          className="flex flex-col gap-2 pb-10"
        >
          <RevealItem
            as="span"
            variants={growX}
            className="h-2.5 bg-mira-lilac"
          />
          <RevealItem
            as="span"
            variants={growX}
            className="h-2.5 bg-mira-purple-light"
          />
          <RevealItem
            as="span"
            variants={growX}
            className="h-2.5 bg-mira-purple"
          />
        </Stagger>
      }
    >
      <div className="flex flex-col gap-[22px]">
        <RevealItem className="flex flex-col gap-[22px]">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2
            id={TITLE_ID}
            className="font-display text-[clamp(48px,6.4vw,96px)] leading-[0.92] font-light tracking-[-0.035em]"
          >
            <RichText value={contact.title} />
          </h2>
        </RevealItem>
        <RevealItem
          as="p"
          className="max-w-[460px] text-[17px] leading-relaxed text-mira-muted"
        >
          {contact.intro}
        </RevealItem>

        <div className="flex flex-col gap-3 pt-2">
          <RevealItem variants={slideRight}>
            <a
              href={siteConfig.whatsappUrl}
              data-surface="purple"
              className="group grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-4 bg-mira-purple px-5 py-[18px] text-mira-white transition-colors hover:bg-mira-purple-dark"
            >
              <span className="flex size-[52px] items-center justify-center rounded-full bg-mira-white text-mira-purple">
                <IconWhatsapp className="size-6" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-display text-xl font-bold">
                  {contact.whatsappLabel}
                </span>
                <span className="text-[15px] text-mira-on-purple">
                  {siteConfig.phone}
                </span>
              </span>
              <Triangle
                direction="right"
                className="h-3.5 w-2.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </RevealItem>
          <RevealItem variants={slideRight}>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-4 border-[1.5px] border-mira-purple bg-mira-white px-5 py-[18px] text-mira-ink transition-colors hover:bg-mira-lilac/40"
            >
              <span className="flex size-[52px] items-center justify-center rounded-full bg-mira-purple text-mira-white">
                <IconMail className="size-6" />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-display text-xl font-bold">
                  {contact.emailLabel}
                </span>
                <span className="text-[15px] [overflow-wrap:anywhere] text-mira-purple">
                  {siteConfig.email}
                </span>
              </span>
              <Triangle
                direction="right"
                className="h-3.5 w-2.5 text-mira-purple transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </RevealItem>
          <RevealItem as="p" className="mt-1 text-sm text-mira-muted">
            Site:{" "}
            <a
              href={siteConfig.url}
              className="font-bold text-mira-purple hover:text-mira-purple-dark"
            >
              {siteConfig.displayUrl}
            </a>
          </RevealItem>
        </div>
      </div>

      <RevealItem>
        <form
          action={formAction}
          aria-labelledby={FORM_TITLE_ID}
          className="flex flex-col gap-[18px] border-t-[6px] border-mira-purple bg-mira-white p-[clamp(24px,3.5vw,44px)]"
        >
          <h3 id={FORM_TITLE_ID} className="font-display text-[26px] font-bold">
            {contact.formTitle}
          </h3>
          <p className="-mt-1.5 mb-1 text-sm text-mira-muted">
            {contact.formIntro}
          </p>

          <div className="grid gap-[18px] sm:grid-cols-2">
            <Field id="contato-nome" label="Nome *" error={errors.name}>
              {(a11y) => (
                <input
                  {...a11y}
                  name="nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Seu nome"
                  required
                  maxLength={100}
                  defaultValue={values?.name}
                  className={inputClass}
                />
              )}
            </Field>
            <Field id="contato-empresa" label="Empresa" error={errors.company}>
              {(a11y) => (
                <input
                  {...a11y}
                  name="empresa"
                  type="text"
                  autoComplete="organization"
                  placeholder="Nome da empresa"
                  maxLength={100}
                  defaultValue={values?.company}
                  className={inputClass}
                />
              )}
            </Field>
            <Field id="contato-email" label="E-mail *" error={errors.email}>
              {(a11y) => (
                <input
                  {...a11y}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@empresa.com.br"
                  required
                  maxLength={254}
                  defaultValue={values?.email}
                  className={inputClass}
                />
              )}
            </Field>
            <Field
              id="contato-telefone"
              label="WhatsApp / telefone"
              error={errors.phone}
            >
              {(a11y) => (
                <input
                  {...a11y}
                  name="telefone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000"
                  maxLength={30}
                  defaultValue={values?.phone}
                  className={inputClass}
                />
              )}
            </Field>
          </div>

          <Field
            id="contato-tema"
            label="Como podemos ajudar?"
            error={errors.topic}
          >
            {(a11y) => (
              <select
                {...a11y}
                name="tema"
                defaultValue={values?.topic ?? contact.topics[0]}
                className={cn(inputClass, "px-3")}
              >
                {contact.topics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            )}
          </Field>

          <Field
            id="contato-mensagem"
            label="Seu desafio *"
            error={errors.message}
          >
            {(a11y) => (
              <textarea
                {...a11y}
                name="mensagem"
                rows={4}
                required
                maxLength={5000}
                placeholder="Conte o que sua empresa precisa entender ou decidir…"
                defaultValue={values?.message}
                className={cn(inputClass, "resize-y py-3")}
              />
            )}
          </Field>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-start gap-2.5">
              <input
                id="contato-consentimento"
                name="consentimento"
                type="checkbox"
                required
                defaultChecked={values?.consent}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={
                  errors.consent ? "contato-consentimento-erro" : undefined
                }
                className="m-0 size-5 shrink-0 accent-mira-purple"
              />
              <label
                htmlFor="contato-consentimento"
                className="text-sm leading-normal text-mira-muted"
              >
                Autorizo o uso dos meus dados para responder a este contato,
                conforme a{" "}
                <Link
                  href="/privacidade"
                  className="font-semibold text-mira-purple underline underline-offset-2"
                >
                  Política de Privacidade
                </Link>
                .
              </label>
            </div>
            {errors.consent && (
              <p
                id="contato-consentimento-erro"
                className="text-[13px] font-semibold text-mira-purple"
              >
                {errors.consent}
              </p>
            )}
          </div>

          <p className="text-[13px] text-mira-muted">* Campos obrigatórios</p>

          <button
            type="submit"
            disabled={isPending}
            className="flex min-h-[54px] cursor-pointer items-center justify-center gap-3 bg-mira-purple font-display text-[17px] font-bold tracking-[0.03em] text-mira-white transition-colors hover:bg-mira-purple-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? "Enviando…" : contact.submit}
            <Triangle />
          </button>

          {/* <output> já é role=status/aria-live=polite: anuncia o resultado
              a leitores de tela sem mover o foco. */}
          <output
            className={cn(
              "text-sm font-semibold empty:hidden",
              state.status === "success" ? "text-mira-purple" : "text-mira-ink",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {state.message && (
                <motion.span
                  key={state.message}
                  className="block"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  {state.message}
                </motion.span>
              )}
            </AnimatePresence>
          </output>
        </form>
      </RevealItem>
    </SectionWrapper>
  );
}
