import Image from "next/image";
import { Check } from "lucide-react";
import { AppointmentForm } from "@/components/booking/appointment-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const perks = [
  "Ответим в рабочее время и подтвердим визит по телефону",
  "Первичный приём с осмотром и цифровой диагностикой",
  "Перенос записи без штрафов, если предупредить за 24 часа",
];

export function Booking() {
  return (
    <section id="zapis" aria-labelledby="booking-title" className="bg-sand/70 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            id="booking-title"
            eyebrow="Запись на приём"
            title="Выберите удобное время за пару минут"
            description="Оставьте имя, телефон и желаемое время — администратор подтвердит визит и ответит на вопросы."
          />

          <ul className="mt-10 space-y-4">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-[15px] leading-relaxed text-graphite">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-cream">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {perk}
              </li>
            ))}
          </ul>

          <div className="relative mt-12 hidden aspect-[16/10] overflow-hidden rounded-3xl bg-sand lg:block">
            <Image
              src="/images/clinic/booking.jpg"
              alt="Администратор клиники DENTALIS помогает пациенту с записью"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <AppointmentForm />
        </Reveal>
      </div>
    </section>
  );
}
