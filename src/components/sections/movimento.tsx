import { SectionWrapper } from "@/components/layout/section-wrapper";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import {
  clipRight,
  RevealItem,
  Stagger,
  slideRight,
} from "@/components/ui/reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { events, sectionsById } from "@/lib/site-config";

const TITLE_ID = "movimento-titulo";

export function Movimento() {
  return (
    <SectionWrapper
      section={sectionsById.movimento}
      labelledBy={TITLE_ID}
      className="grid items-start gap-x-[72px] gap-y-10 lg:grid-cols-3"
    >
      <div className="flex flex-col gap-5">
        <RevealItem className="flex flex-col gap-5">
          <Eyebrow className="text-mira-lilac">{events.eyebrow}</Eyebrow>
          <SectionTitle
            id={TITLE_ID}
            value={events.title}
            size="md"
            tinted={false}
          />
        </RevealItem>
        <RevealItem
          as="p"
          className="text-[15px] leading-relaxed text-mira-on-purple"
        >
          {events.intro}
        </RevealItem>
        <RevealItem variants={clipRight} className="mt-2">
          <PlaceholderImage
            tone="dark"
            label={events.photoLabel}
            className="aspect-[3/2] rounded-r-full"
          />
        </RevealItem>
      </div>

      <Stagger
        as="ol"
        stagger={0.1}
        className="flex flex-col border-t border-mira-purple-rule lg:col-span-2"
      >
        {events.items.map((event) => (
          <RevealItem
            as="li"
            key={event.name}
            variants={slideRight}
            className="grid items-baseline gap-x-6 gap-y-1.5 border-b border-mira-purple-rule py-[22px] md:grid-cols-4"
          >
            <span className="font-display text-[26px] font-semibold">
              {event.name}
            </span>
            <span className="text-[15px] leading-normal text-mira-on-purple md:col-span-2">
              {event.description}
            </span>
            <span className="font-display text-sm font-semibold text-mira-lilac md:text-right">
              {event.year ? `${event.kind} · ${event.year}` : event.kind}
            </span>
          </RevealItem>
        ))}
      </Stagger>
    </SectionWrapper>
  );
}
