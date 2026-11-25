import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CountUp } from "@/components/ui/count-up";
import { Photo } from "@/components/ui/photo";
import {
  clipUp,
  RevealItem,
  Stagger,
  scaleIn,
  slideRight,
} from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { experience, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "experiencia-titulo";

export function Experiencia() {
  return (
    <SectionWrapper
      section={sectionsById.experiencia}
      labelledBy={TITLE_ID}
      className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2"
    >
      <div className="relative w-full max-w-[480px] justify-self-center">
        {/* Retrato em arco revela de baixo para cima. */}
        <RevealItem variants={clipUp}>
          <Photo
            image={experience.portrait}
            sizes="(min-width: 1024px) 480px, 90vw"
            className="aspect-[1/1.15] rounded-t-full"
          />
        </RevealItem>
      </div>

      <div className="flex flex-col gap-[18px]">
        <RevealItem className="flex flex-col gap-[18px]">
          <Eyebrow>{experience.eyebrow}</Eyebrow>
          <SectionTitle
            id={TITLE_ID}
            value={experience.title}
            size="md"
            tinted={false}
          />
        </RevealItem>
        {/* Destaque numérico (estilo dos números do hero); o "12+" conta. */}
        <RevealItem
          as="p"
          variants={scaleIn}
          className="flex origin-left items-center gap-4 text-mira-purple"
        >
          <span className="font-display text-[clamp(56px,6vw,84px)] leading-[0.85] font-bold">
            <CountUp value={experience.years} />
          </span>
          <span className="max-w-[7.5rem] font-display text-lg leading-[1.2] font-semibold">
            {experience.yearsLabel}
          </span>
        </RevealItem>
        <RevealItem
          as="p"
          className="text-[15px] leading-[1.65] text-mira-muted"
        >
          <RichText value={experience.bio} strongClassName="text-mira-ink" />
        </RevealItem>
        <div className="flex flex-col pt-1">
          <RevealItem
            as="h3"
            className="mb-2 font-display text-[17px] font-semibold"
          >
            {experience.highlightsTitle}
          </RevealItem>
          <Stagger as="ul">
            {experience.highlights.map((item, index) => (
              <RevealItem
                as="li"
                key={item.title}
                variants={slideRight}
                className={cn(
                  "flex flex-col gap-1 border-t py-3.5 last:border-b last:border-b-mira-line",
                  index === 0 ? "border-t-mira-purple" : "border-t-mira-line",
                )}
              >
                <span className="font-display text-lg font-semibold">
                  {item.title}
                </span>
                <span className="text-sm leading-normal text-mira-muted">
                  {item.description}
                </span>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </div>
    </SectionWrapper>
  );
}
