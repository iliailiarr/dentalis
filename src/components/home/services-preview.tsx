import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/lib/services";

export function ServicesPreview() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-sand/70 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="services-title"
              eyebrow="Услуги"
              title="Популярные услуги"
              description="От профилактики до сложной реконструкции улыбки. У каждой услуги — понятный план, этапы и демонстрационная стоимость."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-forest-deep"
            >
              Все услуги и цены
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}
