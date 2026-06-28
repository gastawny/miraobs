import Image from "next/image";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { about } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Retratos da diversidade brasileira (idade, raça, deficiência). */
const people = [
  {
    src: "/images/photo.jpg",
    alt: "Senhora idosa fotografando em uma rua de uma comunidade brasileira.",
    position: "object-center",
  },
  {
    src: "/images/robot.png",
    alt: "Robô humanoide de mãos dadas com mão humana, representando a colaboração entre humanos e inteligência artificial.",
    position: "object-center",
  },
  {
    src: "/images/shout.jpg",
    alt: "Mulher negra falando ao megafone diante de uma comunidade urbana.",
    position: "object-[38%_center]",
  },
];

export function QuemSomos() {
  return (
    <SectionWrapper id="quem-somos" theme="light" className="text-center">
      <h2 className="mx-auto max-w-3xl font-display text-2xl font-bold uppercase leading-tight tracking-tight text-mira-ink md:text-4xl">
        {about.statement}
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {people.map((person) => (
          <div key={person.src} className="flex justify-center">
            <div className="relative aspect-square w-40 overflow-hidden rounded-full ring-1 ring-mira-purple/10 md:w-48">
              <Image
                src={person.src}
                alt={person.alt}
                fill
                sizes="(min-width: 768px) 192px, 160px"
                className={cn("object-cover", person.position)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-2xl space-y-4 text-mira-muted">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed md:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
    </SectionWrapper>
  );
}
