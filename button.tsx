import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-forest text-cream shadow-[0_14px_30px_-14px_rgba(36,76,66,0.75)] hover:-translate-y-0.5 hover:bg-forest-deep",
  secondary:
    "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  light: "bg-cream text-forest hover:bg-white",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-[15px]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
}): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 active:scale-[0.98]",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/** Ссылка в виде кнопки: внутренние маршруты через next/link, tel: и mailto: — нативными ссылками. */
export function ButtonLink({ href, variant, size, className, children, onClick }: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });

  if (/^(tel:|mailto:|https?:)/.test(href)) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
