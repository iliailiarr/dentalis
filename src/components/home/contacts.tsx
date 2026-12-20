import { ArrowUpRight, Mail, MapPin, Phone, Train } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

const { lat, lng } = siteConfig.coordinates;
const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.009},${lat - 0.0045},${lng + 0.009},${lat + 0.0045}&layer=mapnik&marker=${lat},${lng}`;
const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;

export function Contacts() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="contacts-title"
            eyebrow="Контакты"
            title="Приходите в DENTALIS"
            description="Мы в центре Москвы, рядом с метро. Позвоните, напишите или приезжайте без записи в часы работы администратора."
          />
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col gap-4">
              <article className="rounded-3xl border border-line bg-sand/60 p-7 sm:p-9">
                <p className="text-xs font-medium tracking-[0.24em] text-forest uppercase">Телефон</p>
                <a
                  href={`tel:${siteConfig.phone.href}`}
                  className="mt-3 inline-flex items-center gap-3 font-display text-3xl text-graphite transition-colors hover:text-forest sm:text-4xl"
                >
                  <Phone className="h-6 w-6 text-forest" aria-hidden="true" />
                  {siteConfig.phone.display}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm text-graphite-soft transition-colors hover:text-forest"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </article>

              <article className="rounded-3xl border border-line bg-cream p-7 sm:p-9">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.24em] text-forest uppercase">Адрес</p>
                    <p className="mt-2 text-lg text-graphite">{siteConfig.address.full}</p>
                    <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-graphite-soft">
                      <Train className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {siteConfig.address.metro}
                    </p>
                  </div>
                </div>
              </article>

              <article className="rounded-3xl border border-line bg-cream p-7 sm:p-9">
                <p className="text-xs font-medium tracking-[0.24em] text-forest uppercase">График работы</p>
                <dl className="mt-4 divide-y divide-line text-sm">
                  {siteConfig.schedule.map((item) => (
                    <div key={item.days} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-graphite-soft">{item.days}</dt>
                      <dd className="font-medium text-graphite">{item.hours}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-cream">
              <div className="relative min-h-[340px] flex-1 sm:min-h-[460px]">
                <iframe
                  title="Карта: как добраться до клиники DENTALIS"
                  src={mapEmbedUrl}
                  className="absolute inset-0 h-full w-full grayscale-[25%] contrast-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-col gap-4 border-t border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <p className="text-sm text-graphite-soft">Карта откроется по координатам клиники (демонстрационный адрес).</p>
                <ButtonLink href={mapLink} variant="secondary" size="sm" className="shrink-0">
                  Открыть в картах
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
