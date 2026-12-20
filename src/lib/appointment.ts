import { getService, services } from "@/lib/services";

export const CONSULTATION_OPTION = {
  value: "consultation",
  label: "Консультация — подберу услугу",
} as const;

export const APPOINTMENT_TIMES = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
] as const;

export type AppointmentFields = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  consent: boolean;
};

export type AppointmentErrors = Partial<Record<keyof AppointmentFields, string>>;

export type AppointmentRecord = AppointmentFields & { phone: string };

const NAME_PATTERN = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s'-]*[A-Za-zА-Яа-яЁё]$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const SERVICE_VALUES = new Set<string>([
  CONSULTATION_OPTION.value,
  ...services.map((service) => service.slug),
]);
const TIME_VALUES = new Set<string>(APPOINTMENT_TIMES);

/** Приводит российский номер к формату +7XXXXXXXXXX. Возвращает null, если номер некорректен. */
export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let local: string | null = null;

  if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) {
    local = digits.slice(1);
  } else if (digits.length === 10) {
    local = digits;
  }

  if (!local || !/^[3-9]\d{9}$/.test(local)) return null;
  return `+7${local}`;
}

/** Текущая дата в часовом поясе Москвы в формате YYYY-MM-DD. */
export function todayInMoscow(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function getServiceLabel(value: string): string {
  if (value === CONSULTATION_OPTION.value) return CONSULTATION_OPTION.label;
  return getService(value)?.title ?? value;
}

/**
 * Единый источник правил валидации: используется и в форме (клиент),
 * и в API-маршруте (сервер), поэтому данные проверяются дважды.
 */
export function parseAppointment(raw: unknown): {
  data: AppointmentRecord | null;
  errors: AppointmentErrors;
} {
  const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const text = (key: string): string => {
    const value = source[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const name = text("name").replace(/\s+/g, " ");
  const phone = text("phone");
  const service = text("service");
  const date = text("date");
  const time = text("time");
  const consent = source.consent === true;

  const errors: AppointmentErrors = {};
  const normalizedPhone = normalizePhone(phone);

  if (name.length < 2 || name.length > 60 || !NAME_PATTERN.test(name)) {
    errors.name = "Укажите имя: от 2 букв, без цифр и символов";
  }
  if (!normalizedPhone) {
    errors.phone = "Введите номер в формате +7 (900) 000-00-00";
  }
  if (!SERVICE_VALUES.has(service)) {
    errors.service = "Выберите услугу из списка";
  }
  if (!DATE_PATTERN.test(date) || Number.isNaN(Date.parse(date))) {
    errors.date = "Выберите дату визита";
  } else if (date < todayInMoscow()) {
    errors.date = "Дата не может быть в прошлом";
  }
  if (!TIME_VALUES.has(time)) {
    errors.time = "Выберите удобное время";
  }
  if (!consent) {
    errors.consent = "Нужно согласие на обработку персональных данных";
  }

  if (!normalizedPhone || Object.keys(errors).length > 0) {
    return { data: null, errors };
  }

  return {
    data: { name, phone: normalizedPhone, service, date, time, consent: true },
    errors,
  };
}
