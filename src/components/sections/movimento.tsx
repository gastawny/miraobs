import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ExternalLink } from "@/components/ui/external-link";
import { Photo } from "@/components/ui/photo";
import {
  clipRight,
  clipUp,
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
        {/* Foto principal + detalhe em arco. */}
        <div className="mt-2 grid h-[clamp(220px,24vw,300px)] grid-cols-[2fr_1fr] gap-2.5">
          <RevealItem variants={clipRight}>
            <Photo
              image={events.photos.main}
              sizes="(min-width: 1024px) 260px, 62vw"
              className="size-full"
            />
          </RevealItem>
          <RevealItem variants={clipUp}>
            <Photo
              image={events.photos.detail}
              sizes="(min-width: 1024px) 130px, 31vw"
              className="size-full rounded-t-full"
            />
          </RevealItem>
        </div>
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
            className="grid gap-x-8 gap-y-2.5 border-b border-mira-purple-rule py-[22px] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-sm font-semibold text-mira-lilac">
                {event.year ? `${event.kind} · ${event.year}` : event.kind}
              </span>
              <h3 className="font-display text-[22px] leading-[1.2] font-semibold">
                {event.name}
              </h3>
            </div>
            <div className="flex flex-col gap-2.5">
              <p className="text-[15px] leading-normal text-mira-on-purple">
                {event.description}
              </p>
              {event.links && event.links.length > 0 && (
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                  {event.links.map((link) => (
                    <li key={link.href}>
                      <ExternalLink
                        href={link.href}
                        className="min-h-6 font-display text-sm font-semibold text-mira-white hover:text-mira-lilac"
                      >
                        {link.label}
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </RevealItem>
        ))}
      </Stagger>
    </SectionWrapper>
  );
}
