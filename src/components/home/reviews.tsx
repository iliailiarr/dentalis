import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { reviews } from "@/lib/content";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-sand/70 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="reviews-title"
              eyebrow="Отзывы"
              title="Что говорят пациенты"
              description="Истории о комфорте, точности и результате — от людей, которые пришли к нам с опасениями."
            />
            <p className="max-w-xs text-xs leading-relaxed text-graphite-soft md:text-right">
              Демонстрационные отзывы: имена и истории вымышленные.
            </p>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <li key={review.name}>
              <Reveal delay={(index % 3) * 120} className="h-full">
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-cream p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-36px_rgba(36,76,66,0.45)]">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1" role="img" aria-label={`Оценка ${review.rating} из 5`}>
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          aria-hidden="true"
                          className={
                            starIndex < review.rating
                              ? "h-4 w-4 fill-forest text-forest"
                              : "h-4 w-4 text-sand-deep"
                          }
                        />
                      ))}
                    </div>
                    <Quote className="h-7 w-7 text-forest/25" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-6 flex-1 text-[15px] leading-relaxed text-graphite">
                    <p>«{review.text}»</p>
                  </blockquote>

                  <figcaption className="mt-8 flex items-center justify-between border-t border-line pt-5">
                    <span className="font-medium text-graphite">{review.name}</span>
                    <span className="text-xs tracking-wide text-forest uppercase">{review.procedure}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
