import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, Wallet } from "lucide-react";
import { AppointmentForm } from "@/components/booking/appointment-form";
import { ServiceCard } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getService, services } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Услуга не найдена" };
  }

  return {
    title: `${service.title} в Москве`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — DENTALIS`,
      description: service.summary,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-sand/60">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-8 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:pt-12 lg:pb-28">
          <div className="animate-fade-up lg:col-span-6">
            <nav aria-label="Хлебные крошки" className="text-sm text-graphite-soft">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="link-underline transition-colors hover:text-forest">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="link-underline transition-colors hover:text-forest">
                    Услуги
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-graphite">
                  {service.title}
                </li>
              </ol>
            </nav>

            <p className="mt-10 flex items-center gap-4 text-xs font-medium tracking-[0.28em] text-forest uppercase">
              <span className="h-px w-10 bg-forest" aria-hidden="true" />
              Услуга клиники
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[1] font-medium text-graphite">
              {service.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-graphite-soft sm:text-lg">
              {service.intro}
            </p>

            <dl className="mt-10 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-2xl border border-line bg-cream p-5">
                <dt className="flex items-center gap-2 text-xs tracking-wide text-graphite-soft uppercase">
                  <Clock className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  Длительность
                </dt>
                <dd className="mt-2 font-medium text-graphite">{service.duration}</dd>
              </div>
              <div className="rounded-2xl border border-line bg-cream p-5">
                <dt className="flex items-center gap-2 text-xs tracking-wide text-graphite-soft uppercase">
                  <Wallet className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  Стоимость
                </dt>
                <dd className="mt-2 font-medium text-graphite">{service.price}</dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#zapis" size="lg">
                Записаться на процедуру
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg">
                Все услуги
              </ButtonLink>
            </div>
          </div>

          <div className="animate-fade-up relative lg:col-span-6 [animation-delay:200ms]">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-t-[240px] rounded-b-[32px] bg-sand lg:max-w-none">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-service-title" className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading id="about-service-title" eyebrow="О процедуре" title={`Как устроено лечение: ${service.title.toLowerCase()}`} />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6 text-lg leading-relaxed text-graphite-soft">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-sand/70 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading id="steps-title" eyebrow="Этапы" title="Как проходит процедура" />
          </Reveal>

          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 110} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-line bg-cream p-8">
                    <span className="font-display text-5xl leading-none text-forest/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-6 font-display text-2xl text-graphite">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite-soft">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="advantages-title" className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading id="advantages-title" eyebrow="Преимущества" title="Почему выбирают нас для этой процедуры" />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {service.advantages.map((advantage) => (
                <li
                  key={advantage}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-cream p-6 text-[15px] leading-relaxed text-graphite"
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-cream">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {advantage}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="prices-title" className="bg-sand/70 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading id="prices-title" eyebrow="Стоимость" title="Ориентировочные цены" />
              <p className="max-w-sm text-xs leading-relaxed text-graphite-soft md:text-right">
                Демонстрационные цены для ознакомления. Точная стоимость формируется после осмотра и фиксируется в плане лечения.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-cream">
              <table className="w-full text-left">
                <caption className="sr-only">Демонстрационная стоимость услуги «{service.title}»</caption>
                <thead className="bg-sand/60 text-xs tracking-[0.18em] text-graphite-soft uppercase">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-medium sm:px-8">
                      Позиция
                    </th>
                    <th scope="col" className="px-6 py-4 text-right font-medium sm:px-8">
                      Стоимость
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {service.prices.map((item) => (
                    <tr key={item.name}>
                      <td className="px-6 py-5 text-[15px] text-graphite sm:px-8">{item.name}</td>
                      <td className="px-6 py-5 text-right font-display text-2xl text-forest sm:px-8">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="zapis" aria-labelledby="service-booking-title" className="scroll-mt-24 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="service-booking-title"
              eyebrow="Запись"
              title={`Записаться: ${service.title.toLowerCase()}`}
              description="Услуга уже выбрана в форме. Укажите удобную дату и время — администратор подтвердит визит и ответит на вопросы о подготовке."
            />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-7">
            <AppointmentForm defaultService={service.slug} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="related-title" className="bg-sand/70 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading id="related-title" eyebrow="Другие услуги" title="Вам может подойти" />
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-forest-deep"
              >
                Все услуги
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ServiceCard service={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
