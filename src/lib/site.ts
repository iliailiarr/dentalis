export const siteConfig = {
  name: "DENTALIS",
  slogan: "Уверенность начинается с улыбки",
  description:
    "DENTALIS — премиальная стоматологическая клиника в центре Москвы: цифровая 3D-диагностика, опытные врачи, тихие кабинеты и индивидуальный план лечения с фиксированной сметой.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: {
    display: "+7 (495) 210-45-18",
    href: "+74952104518",
  },
  email: "hello@dentalis-demo.ru",
  address: {
    street: "ул. Тверская, 18, стр. 2",
    city: "Москва",
    full: "Москва, ул. Тверская, 18, стр. 2",
    metro: "Станция метро «Охотный Ряд», выход на Тверскую — 3 минуты пешком",
  },
  coordinates: {
    lat: 55.7655,
    lng: 37.6053,
  },
  schedule: [
    { days: "Понедельник — пятница", hours: "08:00 – 21:00" },
    { days: "Суббота", hours: "09:00 – 19:00" },
    { days: "Воскресенье", hours: "10:00 – 17:00" },
  ],
  openingHours: ["Mo-Fr 08:00-21:00", "Sa 09:00-19:00", "Su 10:00-17:00"],
  nav: [
    { label: "Услуги", href: "/services" },
    { label: "О клинике", href: "/#about" },
    { label: "Врачи", href: "/#doctors" },
    { label: "Отзывы", href: "/#reviews" },
    { label: "Вопросы", href: "/#faq" },
    { label: "Контакты", href: "/#contacts" },
  ],
  demoNotice:
    "Врачи, отзывы, цены и контактные данные на этом сайте являются демонстрационными.",
} as const;
