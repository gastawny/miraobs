import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ButtonLink } from "@/components/ui/button-link";
import { RevealItem, Stagger, slideRight } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeader } from "@/components/ui/section-heading";
import { sectionsById, useCases } from "@/lib/site-config";

const TITLE_ID = "quando-titulo";

export function QuandoNosChamar() {
  return (
    <SectionWrapper
      section={sectionsById.quando}
      labelledBy={TITLE_ID}
      className="flex flex-col gap-12"
    >
      <SectionHeader
        id={TITLE_ID}
        eyebrow={useCases.eyebrow}
        value={useCases.title}
        intro={useCases.intro}
        tinted={false}
      />

      {/* Lista longa: gatilho próprio, cada verbo entra ao chegar na tela. */}
      <Stagger
        as="ul"
        stagger={0.07}
        className="flex flex-col border-t-2 border-mira-purple"
      >
        {useCases.items.map((item) => (
          <RevealItem
            as="li"
            key={item.verb}
            variants={slideRight}
            className="grid items-baseline gap-x-8 gap-y-1 border-b border-mira-line py-[clamp(16px,2vw,24px)] md:grid-cols-2"
          >
            <span className="font-display text-[clamp(30px,3.4vw,50px)] leading-[1.05] tracking-[-0.02em]">
              <span className="font-light">{item.verb}</span>{" "}
              <strong className="font-bold text-mira-purple">
                {item.object}
              </strong>
            </span>
            <span className="text-base leading-normal text-mira-muted">
              {item.description}
            </span>
          </RevealItem>
        ))}
      </Stagger>

      <Stagger>
        <RevealItem
          data-surface="purple"
          className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bg-mira-purple px-[clamp(24px,4vw,48px)] py-[clamp(24px,3.5vw,40px)] text-mira-white"
        >
          <p className="font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-light tracking-[-0.015em]">
            <RichText
              value={useCases.cta.title}
              strongClassName="text-current"
            />
          </p>
          <ButtonLink
            href={useCases.cta.href}
            variant="light"
            withTriangle
            className="font-bold"
          >
            {useCases.cta.label}
          </ButtonLink>
        </RevealItem>
      </Stagger>
    </SectionWrapper>
  );
}
