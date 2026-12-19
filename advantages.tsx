import { Armchair, Award, HeartHandshake, ScanLine, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { advantages, type AdvantageIcon } from "@/lib/content";

const iconMap: Record<AdvantageIcon, LucideIcon> = {
  scan: ScanLine,
  award: Award,
  armchair: Armchair,
  heart: HeartHandshake,
};

export function Advantages() {
  return (
    <section id="advantages" aria-labelledby="advantages-title" className="py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="advantages-title"
            eyebrow="Почему DENTALIS"
            title="Всё для спокойного и точного лечения"
            description="Мы соединили современное оборудование, опыт врачей и внимание к каждому пациенту — без лишней суеты и скрытых условий."
          />
        </Reveal>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <li key={item.title}>
                <Reveal delay={index * 120} className="h-full">
                  <article className="group flex h-full flex-col rounded-3xl border border-line bg-sand/60 p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-cream hover:shadow-[0_30px_60px_-34px_rgba(36,76,66,0.4)]">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-cream transition-transform duration-500 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-8 font-display text-2xl text-graphite">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite-soft">{item.text}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
