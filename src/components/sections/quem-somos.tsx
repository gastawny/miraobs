import { SectionWrapper } from "@/components/layout/section-wrapper";
import { RevealItem, Stagger } from "@/components/ui/reveal";
import { ScrollWords } from "@/components/ui/scroll-words";
import { Eyebrow } from "@/components/ui/section-heading";
import { about, sectionsById } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const TITLE_ID = "quem-somos-titulo";

/** Cor da borda de cada pilar (escala do roxo ao lilás). */
const pillarBorders = [
  "border-mira-purple",
  "border-mira-purple-light",
  "border-mira-lilac",
];

export function QuemSomos() {
  return (
    <SectionWrapper
      section={sectionsById["quem-somos"]}
      labelledBy={TITLE_ID}
      className="flex flex-col gap-14"
    >
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-4">
        <RevealItem>
          <Eyebrow>{about.eyebrow}</Eyebrow>
        </RevealItem>
        {/* A frase "acende" palavra a palavra conforme a rolagem. */}
        <h2
          id={TITLE_ID}
          className="font-display text-[clamp(26px,3vw,42px)] leading-[1.25] font-light tracking-[-0.01em] text-pretty lg:col-span-3"
        >
          <ScrollWords value={about.statement} />
        </h2>
      </div>

      <Stagger as="div" stagger={0.12} className="grid gap-y-6 md:grid-cols-3">
        {about.pillars.map((pillar, index) => (
          <RevealItem
            key={pillar.title}
            className={cn(
              "flex flex-col gap-2 border-l-2 py-2 pr-8 pl-6",
              pillarBorders[index],
            )}
          >
            <h3 className="font-display text-[22px] font-semibold">
              {pillar.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-mira-muted">
              {pillar.description}
            </p>
          </RevealItem>
        ))}
      </Stagger>
    </SectionWrapper>
  );
}
