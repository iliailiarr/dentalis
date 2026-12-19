import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { doctors } from "@/lib/team";

export function Doctors() {
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="doctors-title"
              eyebrow="Врачи"
              title="Специалисты, которым доверяют улыбку"
              description="Каждый врач ведёт свою область и сопровождает пациента от диагностики до наблюдения."
            />
            <p className="max-w-xs text-xs leading-relaxed text-graphite-soft md:text-right">
              Демонстрационные данные: имена, стаж и фотографии врачей являются иллюстративными.
            </p>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <li key={doctor.id}>
              <Reveal delay={index * 110} className="h-full">
                <article className="group flex h-full flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
                    <Image
                      src={doctor.image}
                      alt={doctor.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <p className="absolute top-4 left-4 rounded-full bg-cream/95 px-4 py-2 text-xs font-medium text-forest shadow-sm backdrop-blur">
                      Стаж {doctor.experience} лет
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col pt-6">
                    <h3 className="font-display text-3xl text-graphite">{doctor.name}</h3>
                    <p className="mt-1 text-sm font-medium text-forest">{doctor.role}</p>
                    <p className="mt-4 text-sm leading-relaxed text-graphite-soft">{doctor.bio}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {doctor.specialties.map((specialty) => (
                        <li
                          key={specialty}
                          className="rounded-full border border-line bg-sand/50 px-3 py-1.5 text-xs text-graphite-soft"
                        >
                          {specialty}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
