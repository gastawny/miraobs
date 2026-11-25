import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo } from "@/components/ui/photo";
import { clipUp, growX, RevealItem, Stagger } from "@/components/ui/reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { Triangle } from "@/components/ui/triangle";
import { packaging, sectionsById } from "@/lib/site-config";

const TITLE_ID = "embalagens-titulo";

export function Embalagens() {
  return (
    <SectionWrapper
      section={sectionsById.embalagens}
      labelledBy={TITLE_ID}
      className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2"
    >
      {/* Foto inteira (3:2) apoiada na linha de base, como numa prateleira;
          o triângulo da marca "sobe" no canto, sobre o fundo liso da foto. */}
      <div className="relative w-full max-w-[560px] justify-self-center">
        <RevealItem variants={clipUp}>
          <Photo
            image={packaging.image}
            sizes="(min-width: 1024px) 560px, 90vw"
            className="aspect-[3/2] rounded-tl-[clamp(64px,10vw,140px)]"
          />
        </RevealItem>
        <RevealItem
          as="span"
          className="absolute right-6 -bottom-4 flex md:right-8"
        >
          <Triangle className="h-11 w-8 text-mira-purple md:h-[72px] md:w-[52px]" />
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
