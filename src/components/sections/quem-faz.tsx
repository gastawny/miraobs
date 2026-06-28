import Image from "next/image";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { IconInstagram, IconLinkedin } from "@/components/ui/icons";
import { founder, siteConfig } from "@/lib/site-config";

export function QuemFaz() {
  return (
    <SectionWrapper id="quem-faz" theme="light">
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_280px]">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-mira-ink md:text-5xl">
            Quem faz
          </h2>
          <p className="mt-6 leading-relaxed text-mira-muted">{founder.bio}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="relative aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-xl ring-1 ring-mira-purple/10">
            <Image
              src="/images/jessica_cosa.jpeg"
              alt={`Retrato de ${founder.name}, fundadora da MIRA.`}
              fill
              sizes="260px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex gap-3">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-full bg-mira-purple text-mira-white transition-colors hover:bg-mira-purple-light"
            >
              <IconInstagram className="size-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-9 items-center justify-center rounded-full bg-mira-purple text-mira-white transition-colors hover:bg-mira-purple-light"
            >
              <IconLinkedin className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
