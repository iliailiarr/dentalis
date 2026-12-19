import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-cream/90 italic">
              {siteConfig.slogan}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-label="Навигация по сайту" className="lg:col-span-2 lg:col-start-6">
            <h2 className="text-xs font-medium tracking-[0.24em] text-cream/50 uppercase">Клиника</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-cream/80 transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy" className="link-underline text-cream/80 transition-colors hover:text-cream">
                  Политика конфиденциальности
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Услуги" className="lg:col-span-2">
            <h2 className="text-xs font-medium tracking-[0.24em] text-cream/50 uppercase">Услуги</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="link-underline text-cream/80 transition-colors hover:text-cream"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.24em] text-cream/50 uppercase">Контакты</h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/80">
              <li>
                <a href={`tel:${siteConfig.phone.href}`} className="font-medium text-cream transition-colors hover:text-white">
                  {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="link-underline transition-colors hover:text-cream">
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.address.full}</li>
              {siteConfig.schedule.map((item) => (
                <li key={item.days} className="text-cream/60">
                  {item.days}: {item.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} DENTALIS. Все права защищены.</p>
          <p className="max-w-xl md:text-right">{siteConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
