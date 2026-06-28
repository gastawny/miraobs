import Image from "next/image";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { partners } from "@/lib/site-config";

export function Parceiros() {
  return (
    <SectionWrapper id="parceiros" theme="dark">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Parceiros
          </h2>
          <ul className="mt-8 space-y-3">
            {partners.map((partner) => (
              <li key={partner}>
                <span className="font-display text-sm font-medium uppercase tracking-[0.12em] text-mira-white/75 transition-colors">
                  {partner}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[3/2] overflow-hidden rounded-xl ring-1 ring-mira-white/10">
          <Image
            src="/images/deficiency.png"
            alt="Equipe diversa em reunião de trabalho, incluindo um homem em cadeira de rodas."
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
