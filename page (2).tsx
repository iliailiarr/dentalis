import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Как DENTALIS обрабатывает персональные данные пациентов и посетителей сайта.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "1. Какие данные мы получаем",
    text: "При записи на приём мы получаем имя, номер телефона, выбранную услугу, желаемые дату и время. Эти данные необходимы для связи с вами и подтверждения визита.",
  },
  {
    title: "2. Зачем мы их используем",
    text: "Данные используются только для обработки заявки, подтверждения визита и связи с вами по поводу записи. Мы не передаём их третьим лицам для маркетинга.",
  },
  {
    title: "3. Как долго храним",
    text: "Заявки хранятся в защищённой базе данных клиники в течение срока, необходимого для оказания услуг и выполнения требований законодательства. Вы можете запросить удаление данных.",
  },
  {
    title: "4. Ваши права",
    text: "Вы вправе запросить сведения о своих данных, их исправление или удаление, а также отозвать согласие на обработку, написав нам на электронную почту или позвонив в клинику.",
  },
  {
    title: "5. Файлы cookie и аналитика",
    text: "Сайт использует только технически необходимые файлы cookie. Сторонние рекламные трекеры на сайте не подключены.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-12 pb-24 sm:px-8 sm:pt-16 lg:pt-20">
      <nav aria-label="Хлебные крошки" className="text-sm text-graphite-soft">
        <Link href="/" className="link-underline transition-colors hover:text-forest">
          Главная
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-graphite">Политика конфиденциальности</span>
      </nav>

      <h1 className="mt-8 font-display text-4xl leading-[1.05] text-graphite [overflow-wrap:anywhere] sm:text-6xl">
        Политика конфиденциальности
      </h1>
      <p className="mt-6 text-base leading-relaxed text-graphite-soft">
        Настоящая политика описывает, как клиника {siteConfig.name} обрабатывает персональные данные. Текст носит
        демонстрационный характер и приведён для ознакомления с интерфейсом сайта.
      </p>

      <div className="mt-14 space-y-10">
        {sections.map((section) => (
          <article key={section.title} className="border-t border-line pt-8">
            <h2 className="font-display text-2xl text-graphite">{section.title}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-graphite-soft">{section.text}</p>
          </article>
        ))}
      </div>

      <p className="mt-14 border-t border-line pt-8 text-sm text-graphite-soft">
        Контакт по вопросам данных:{" "}
        <a href={`mailto:${siteConfig.email}`} className="font-medium text-forest underline underline-offset-4">
          {siteConfig.email}
        </a>
      </p>
    </section>
  );
}
