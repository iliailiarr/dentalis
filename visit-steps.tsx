import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { visitSteps } from "@/lib/content";

export function VisitSteps() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-title"
      className="relative overflow-hidden bg-forest py-24 text-cream sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full border border-cream/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[24rem] w-[24rem] rounded-full border border-cream/10"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="visit-title"
            light
            eyebrow="Как проходит визит"
            title="Пять спокойных шагов к результату"
            description="Вы всегда знаете, что будет дальше, сколько это займёт и сколько стоит."
          />
        </Reveal>

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {visitSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120} className="h-full">
                <div className="flex h-full flex-col border-t border-cream/20 pt-8">
                  <span className="font-display text-6xl leading-none text-cream/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-cream">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
