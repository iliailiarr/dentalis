import Image from "next/image";
import { ArrowRight, ScanLine } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

const stats = [
  { label: "Опыт команды", value: "12+ лет" },
  { label: "Врачей-специалистов", value: "4" },
  { label: "Средняя оценка", value: "4,9 / 5" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-sand/80 via-cream to-cream" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-10 pb-20 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:pt-20 lg:pb-28">
        <div className="animate-fade-up lg:col-span-6">
          <p className="flex items-center gap-4 text-xs font-medium tracking-[0.28em] text-forest uppercase">
            <span className="h-px w-10 bg-forest" aria-hidden="true" />
            Премиальная стоматология · Москва
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.9rem,7.2vw,5.6rem)] leading-[0.98] font-medium text-graphite"
          >
            Уверенность начинается{" "}
            <em className="font-normal text-forest italic">с улыбки</em>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-graphite-soft sm:text-lg">
            DENTALIS — клиника полного цикла для тех, кто ценит точность, тишину и результат без компромиссов.
            Цифровая диагностика, опытные врачи и план лечения, который вы понимаете и утверждаете до первой процедуры.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/#zapis" size="lg">
              Записаться
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">
              Наши услуги
            </ButtonLink>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-8 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[11px] font-medium tracking-[0.14em] text-graphite-soft uppercase sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-display text-2xl text-graphite sm:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-graphite-soft/80">* Демонстрационные данные.</p>
        </div>

        <div className="animate-fade-up relative lg:col-span-6 [animation-delay:200ms]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-t-[260px] rounded-b-[32px] bg-sand sm:aspect-[5/6] lg:max-w-none">
            <Image
              src="/images/hero.jpg"
              alt="Светлый стоматологический кабинет DENTALIS с современным креслом и панорамным окном"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-4 flex items-center gap-4 rounded-2xl border border-line bg-cream/95 px-5 py-4 shadow-[0_24px_50px_-24px_rgba(36,76,66,0.4)] backdrop-blur sm:left-8">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-forest-mist text-forest">
              <ScanLine className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-graphite">3D-диагностика</p>
              <p className="text-xs text-graphite-soft">Точный план до первой процедуры</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
