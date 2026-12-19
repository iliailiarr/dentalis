import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutApproach, aboutParagraphs, equipment } from "@/lib/content";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <Reveal className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-[200px] rounded-b-3xl bg-sand">
              <Image
                src="/images/clinic/interior.jpg"
                alt="Интерьер приёмной DENTALIS со светлыми натуральными материалами"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/clinic/reception.jpg"
                alt="Зона ресепшн клиники DENTALIS"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/clinic/approach.jpg"
                alt="Врач ведёт приём пациента в кабинете DENTALIS"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <SectionHeading
              id="about-title"
              eyebrow="О клинике"
              title="Тихое пространство для точной медицины"
              description={
                <div className="space-y-4">
                  {aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              }
            />
          </Reveal>

          <Reveal delay={150}>
            <h3 className="mt-14 text-xs font-medium tracking-[0.24em] text-graphite uppercase">
              Наш подход
            </h3>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {aboutApproach.map((item, index) => (
                <li key={item.title} className="flex gap-6 py-6">
                  <span className="font-display text-3xl leading-none text-forest/60">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-graphite">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-graphite-soft">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={200}>
            <h3 className="mt-12 text-xs font-medium tracking-[0.24em] text-graphite uppercase">
              Оборудование
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {equipment.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-graphite">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest-mist text-forest">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
