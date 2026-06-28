import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Icon } from "@/components/ui/icons";
import { useCases } from "@/lib/site-config";

export function QuandoNosChamar() {
  return (
    <SectionWrapper id="quando-nos-chamar" theme="purple">
      <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
        Quando nos chamar
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {useCases.map((useCase) => (
          <div key={useCase.title} className="flex flex-col">
            <Icon name={useCase.icon} className="size-10 text-mira-white/90" />
            <h3 className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.15em]">
              {useCase.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mira-white/75">
              {useCase.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
