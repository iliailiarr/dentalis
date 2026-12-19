"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastState = {
  tone: "success" | "error";
  title: string;
  text: string;
};

type ToastProps = {
  toast: ToastState;
  onClose: () => void;
  duration?: number;
};

/** Всплывающее уведомление: закрывается вручную или автоматически. */
export function Toast({ toast, onClose, duration = 7000 }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [toast, onClose, duration]);

  const isSuccess = toast.tone === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-up fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-md items-start gap-4 rounded-2xl border border-line bg-cream p-5 shadow-[0_30px_70px_-25px_rgba(36,76,66,0.45)] sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      <span
        className={cn(
          "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full",
          isSuccess ? "bg-forest-mist text-forest" : "bg-red-50 text-red-700",
        )}
      >
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-5 w-5" aria-hidden="true" />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-graphite">{toast.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-graphite-soft">{toast.text}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Закрыть уведомление"
        className="-m-1 rounded-full p-1 text-graphite-soft transition-colors hover:bg-sand hover:text-graphite"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
