import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ButtonLink } from "@/components/ui/button-link";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { clipUp, growX, RevealItem, Stagger } from "@/components/ui/reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { packaging, sectionsById } from "@/lib/site-config";

const TITLE_ID = "embalagens-titulo";

export function Embalagens() {
  return (
    <SectionWrapper
      section={sectionsById.embalagens}
      labelledBy={TITLE_ID}
      className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2"
    >
      {/* O triângulo "sobe" sobre a linha de base. */}
      <div className="relative aspect-[1/0.9] w-full max-w-[520px] justify-self-center">
        <RevealItem variants={clipUp} className="absolute inset-0">
          <PlaceholderImage
            label="Espaço para foto de embalagens"
            caption="Foto · embalagens"
            className="size-full items-end justify-center pb-6 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
          />
        </RevealItem>
        <RevealItem
          as="span"
          variants={growX}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-4 h-0.5 bg-mira-purple"
        />
      </div>

      <div className="flex flex-col gap-5">
        <RevealItem className="flex flex-col gap-5">
          <Eyebrow>{packaging.eyebrow}</Eyebrow>
          <SectionTitle id={TITLE_ID} value={packaging.title} />
        </RevealItem>
        <RevealItem as="p" className="font-display text-xl leading-snug">
          {packaging.subtitle}
        </RevealItem>
        <RevealItem
          as="p"
          className="text-[15px] leading-[1.65] text-mira-muted"
        >
          {packaging.body}
        </RevealItem>
        <Stagger as="ul" className="mt-1 grid gap-x-7 sm:grid-cols-2">
          {packaging.items.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="flex flex-col gap-0.5 border-t border-mira-line py-3.5"
            >
              <strong className="text-[15px]">{item.title}</strong>
              <span className="text-sm leading-normal text-mira-muted">
                {item.description}
              </span>
            </RevealItem>
          ))}
        </Stagger>
        <RevealItem>
          <ButtonLink href={packaging.cta.href}>
            {packaging.cta.label}
          </ButtonLink>
        </RevealItem>
      </div>
    </SectionWrapper>
  );
}
