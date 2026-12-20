"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-500",
          scrolled || open
            ? "border-line bg-cream/90 backdrop-blur-xl"
            : "border-transparent bg-cream",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <Logo />

          <nav aria-label="Основная навигация" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-graphite/80 transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phone.href}`}
              className="hidden items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-forest xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-forest" aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
            <div className="hidden sm:block">
              <ButtonLink href="/#zapis" size="sm">
                Записаться
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-cream text-graphite transition-colors hover:border-forest hover:text-forest lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="animate-fade-in fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto overscroll-contain bg-cream lg:hidden"
        >
          <nav aria-label="Мобильная навигация" className="px-5 pt-4 pb-10 sm:px-8">
            <ul className="divide-y divide-line border-y border-line">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex items-center justify-between py-5 font-display text-3xl text-graphite transition-colors hover:text-forest"
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-forest/50">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href="/#zapis" size="lg" className="w-full" onClick={close}>
                Записаться на приём
              </ButtonLink>
              <ButtonLink href={`tel:${siteConfig.phone.href}`} variant="secondary" size="lg" className="w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteConfig.phone.display}
              </ButtonLink>
            </div>

            <div className="mt-10 space-y-2 text-sm text-graphite-soft">
              <p>{siteConfig.address.full}</p>
              {siteConfig.schedule.map((item) => (
                <p key={item.days}>
                  {item.days}: {item.hours}
                </p>
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
