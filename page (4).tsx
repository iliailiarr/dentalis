import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceCard } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Услуги и цены",
  description:
    "Лечение зубов, профессиональная чистка, отбеливание, имплантация, ортодонтия и виниры в DENTALIS. Этапы процедур и демонстрационная стоимость.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-sand/60">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 lg:px-10 lg:pt-16 lg:pb-20">
          <nav aria-label="Хлебные крошки" className="text-sm text-graphite-soft">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="link-underline transition-colors hover:text-forest">
                  Главная
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-graphite">
                Услуги
              </li>
            </ol>
          </nav>

          <div className="animate-fade-up mt-10 max-w-3xl">
            <p className="flex items-center gap-4 text-xs font-medium tracking-[0.28em] text-forest uppercase">
              <span className="h-px w-10 bg-forest" aria-hidden="true" />
              Услуги клиники
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[1] font-medium text-graphite">
              Услуги DENTALIS
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-graphite-soft sm:text-lg">
              Шесть направлений — от профилактики до полной реконструкции улыбки. У каждой услуги — понятные этапы,
              преимущества и демонстрационная стоимость.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Список услуг" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.slug}>
                <Reveal delay={(index % 3) * 120} className="h-full">
                  <ServiceCard service={service} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="consult-title" className="pb-24 sm:pb-28 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid overflow-hidden rounded-[32px] bg-forest text-cream lg:grid-cols-12">
              <div className="relative aspect-[4/3] lg:col-span-5 lg:aspect-auto">
                <Image
                  src="/images/clinic/consult.jpg"
                  alt="Врач проводит консультацию пациентки в кабинете DENTALIS"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center gap-6 p-8 sm:p-12 lg:col-span-7 lg:p-16">
                <p className="text-xs font-medium tracking-[0.28em] text-cream/70 uppercase">Консультация</p>
                <h2 id="consult-title" className="font-display text-4xl leading-[1.05] sm:text-5xl">
                  Не знаете, какая услуга нужна?
                </h2>
                <p className="max-w-xl text-base leading-relaxed text-cream/75">
                  Запишитесь на первичный приём. Врач осмотрит вас, сделает цифровую диагностику и подскажет,
                  что действительно нужно, а что можно отложить.
                </p>
                <div>
                  <ButtonLink href="/#zapis" variant="light" size="lg">
                    Записаться на консультацию
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
