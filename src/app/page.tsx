import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Advantages } from "@/components/home/advantages";
import { Booking } from "@/components/home/booking";
import { Contacts } from "@/components/home/contacts";
import { Doctors } from "@/components/home/doctors";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Reviews } from "@/components/home/reviews";
import { ServicesPreview } from "@/components/home/services-preview";
import { VisitSteps } from "@/components/home/visit-steps";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Стоматология премиум-класса в Москве",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Advantages />
      <ServicesPreview />
      <About />
      <Doctors />
      <VisitSteps />
      <Reviews />
      <Faq />
      <Booking />
      <Contacts />
    </>
  );
}
