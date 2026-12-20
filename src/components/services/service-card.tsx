import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Service } from "@/lib/services";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-cream transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_60px_-34px_rgba(36,76,66,0.45)]">
      <Link
        href={`/services/${service.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sand"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-forest">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{service.duration}</span>
        </div>

        <h3 className="mt-3 font-display text-3xl text-graphite">
          <Link href={`/services/${service.slug}`} className="transition-colors hover:text-forest">
            {service.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite-soft">{service.summary}</p>

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="text-sm text-graphite">
            <span className="text-graphite-soft">Стоимость </span>
            <span className="font-medium">{service.price}</span>
          </p>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors hover:text-forest-deep"
          >
            Подробнее
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
