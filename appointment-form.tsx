"use client";

import Link from "next/link";
import { useCallback, useState, type FormEvent, type ReactNode } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  APPOINTMENT_TIMES,
  CONSULTATION_OPTION,
  parseAppointment,
  todayInMoscow,
  type AppointmentErrors,
  type AppointmentFields,
} from "@/lib/appointment";
import { services } from "@/lib/services";
import { Toast, type ToastState } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type AppointmentFormProps = {
  defaultService?: string;
};

type SubmittedInfo = {
  id: number;
  name: string;
  date: string;
  time: string;
  service: string;
};

const emptyValues: AppointmentFields = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  consent: false,
};

/** Маска телефона: +7 (900) 000-00-00 */
export function formatPhoneInput(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  let result = "+7";
  if (rest.length > 0) result += ` (${rest.slice(0, 3)}`;
  if (rest.length >= 3) result += ")";
  if (rest.length > 3) result += ` ${rest.slice(3, 6)}`;
  if (rest.length > 6) result += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) result += `-${rest.slice(8, 10)}`;
  return result;
}

function inputClass(hasError: boolean): string {
  return cn(
    "mt-2 w-full rounded-2xl border bg-cream px-4 py-3.5 text-[15px] text-graphite placeholder:text-graphite-soft/50 transition-colors focus:outline-none focus:ring-4",
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-line focus:border-forest focus:ring-forest/10",
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-sm font-medium text-graphite">
        {label}
        <span className="text-forest" aria-hidden="true"> *</span>
      </label>
      {children}
      <p
        id={`${id}-error`}
        className={cn("mt-2 min-h-[1.25rem] text-sm text-red-700", !error && "sr-only")}
        role={error ? "alert" : undefined}
      >
        {error ?? "Ошибок нет"}
      </p>
    </div>
  );
}

function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    weekday: "long",
  });
}

export function AppointmentForm({ defaultService = "" }: AppointmentFormProps) {
  const [values, setValues] = useState<AppointmentFields>({ ...emptyValues, service: defaultService });
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedInfo | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const today = todayInMoscow();

  function handleChange<K extends keyof AppointmentFields>(key: K, value: AppointmentFields[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) {
      setErrors(parseAppointment(next).errors);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);

    const { data, errors: found } = parseAppointment(values);
    setErrors(found);

    if (!data) {
      event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: number;
        message?: string;
        errors?: AppointmentErrors;
      } | null;

      if (!response.ok || !payload?.ok || typeof payload.id !== "number") {
        if (payload?.errors) setErrors(payload.errors);
        throw new Error(payload?.message ?? "Сервер временно недоступен. Попробуйте ещё раз или позвоните нам.");
      }

      setSubmitted({
        id: payload.id,
        name: data.name,
        date: data.date,
        time: data.time,
        service: data.service,
      });
      setValues({ ...emptyValues });
      setErrors({});
      setAttempted(false);
      setToast({
        tone: "success",
        title: "Заявка отправлена",
        text: `${data.name}, спасибо! Заявка №${payload.id} принята. Администратор свяжется с вами для подтверждения времени.`,
      });
    } catch (error) {
      setToast({
        tone: "error",
        title: "Заявка не отправлена",
        text: error instanceof Error ? error.message : "Попробуйте ещё раз или позвоните нам.",
      });
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    const serviceTitle =
      submitted.service === CONSULTATION_OPTION.value
        ? CONSULTATION_OPTION.label
        : services.find((service) => service.slug === submitted.service)?.title ?? submitted.service;

    return (
      <div className="animate-fade-up rounded-[28px] border border-line bg-cream p-8 shadow-[0_40px_80px_-40px_rgba(36,76,66,0.35)] sm:p-10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-mist text-forest">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-3xl text-graphite">Заявка принята</h3>
        <p className="mt-3 text-sm leading-relaxed text-graphite-soft">
          {submitted.name}, мы сохранили вашу заявку под номером №{submitted.id}. Администратор позвонит, чтобы подтвердить визит.
        </p>
        <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-graphite-soft">Услуга</dt>
            <dd className="text-right font-medium text-graphite">{serviceTitle}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-graphite-soft">Желаемая дата</dt>
            <dd className="text-right font-medium text-graphite capitalize">{formatDate(submitted.date)}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-graphite-soft">Время</dt>
            <dd className="text-right font-medium text-graphite">{submitted.time}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-forest-deep"
        >
          Отправить ещё одну заявку
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {toast ? <Toast toast={toast} onClose={closeToast} /> : null}
      </div>
    );
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-describedby="booking-note"
        className="rounded-[28px] border border-line bg-cream p-6 shadow-[0_40px_80px_-40px_rgba(36,76,66,0.35)] sm:p-10"
      >
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <Field id="booking-name" label="Имя" error={errors.name}>
              <input
                id="booking-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Как к вам обращаться"
                value={values.name}
                onChange={(event) => handleChange("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby="booking-name-error"
                className={inputClass(Boolean(errors.name))}
              />
            </Field>
          </div>

          <div className="sm:col-span-1">
            <Field id="booking-phone" label="Телефон" error={errors.phone}>
              <input
                id="booking-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (900) 000-00-00"
                value={values.phone}
                onChange={(event) => handleChange("phone", formatPhoneInput(event.target.value))}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby="booking-phone-error"
                className={inputClass(Boolean(errors.phone))}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field id="booking-service" label="Услуга" error={errors.service}>
              <select
                id="booking-service"
                name="service"
                value={values.service}
                onChange={(event) => handleChange("service", event.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby="booking-service-error"
                className={cn(inputClass(Boolean(errors.service)), "select-chevron")}
              >
                <option value="" disabled>
                  Выберите услугу
                </option>
                <option value={CONSULTATION_OPTION.value}>{CONSULTATION_OPTION.label}</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="sm:col-span-1">
            <Field id="booking-date" label="Удобная дата" error={errors.date}>
              <input
                id="booking-date"
                name="date"
                type="date"
                min={today}
                value={values.date}
                onChange={(event) => handleChange("date", event.target.value)}
                aria-invalid={Boolean(errors.date)}
                aria-describedby="booking-date-error"
                className={cn(inputClass(Boolean(errors.date)), "min-h-[3.25rem]")}
              />
            </Field>
          </div>

          <div className="sm:col-span-1">
            <Field id="booking-time" label="Удобное время" error={errors.time}>
              <select
                id="booking-time"
                name="time"
                value={values.time}
                onChange={(event) => handleChange("time", event.target.value)}
                aria-invalid={Boolean(errors.time)}
                aria-describedby="booking-time-error"
                className={cn(inputClass(Boolean(errors.time)), "select-chevron")}
              >
                <option value="" disabled>
                  Выберите время
                </option>
                {APPOINTMENT_TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>

        <div className="mt-7">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-graphite-soft">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(event) => handleChange("consent", event.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby="booking-consent-error"
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-forest"
            />
            <span>
              Даю согласие на обработку персональных данных и принимаю{" "}
              <Link href="/privacy" className="font-medium text-forest underline underline-offset-4">
                политику конфиденциальности
              </Link>
              <span className="text-forest" aria-hidden="true"> *</span>
            </span>
          </label>
          <p
            id="booking-consent-error"
            className={cn("mt-2 text-sm text-red-700", !errors.consent && "sr-only")}
            role={errors.consent ? "alert" : undefined}
          >
            {errors.consent ?? "Ошибок нет"}
          </p>
        </div>

        {Object.keys(errors).length > 0 ? (
          <p className="mt-6 flex items-center gap-2 text-sm text-red-700" role="status">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Проверьте выделенные поля — всё остальное заполнено корректно.
          </p>
        ) : null}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-8 py-4 text-[15px] font-medium text-cream shadow-[0_14px_30px_-14px_rgba(36,76,66,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Отправляем…
              </>
            ) : (
              "Отправить заявку"
            )}
          </button>
          <p id="booking-note" className="text-xs leading-relaxed text-graphite-soft sm:max-w-[16rem] sm:text-right">
            Поля со звёздочкой обязательны. Телефон нужен только для подтверждения визита.
          </p>
        </div>
      </form>

      {toast ? <Toast toast={toast} onClose={closeToast} /> : null}
    </>
  );
}
