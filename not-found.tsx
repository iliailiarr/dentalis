import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Страница не найдена",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-display text-8xl leading-none text-forest/30 sm:text-9xl">404</p>
      <h1 className="mt-6 font-display text-4xl text-graphite sm:text-5xl">Страница не найдена</h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-graphite-soft">
        Возможно, ссылка устарела. Вернитесь на главную или выберите нужную услугу.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" size="lg">
          На главную
        </ButtonLink>
        <ButtonLink href="/services" variant="secondary" size="lg">
          Наши услуги
        </ButtonLink>
      </div>
    </section>
  );
}
