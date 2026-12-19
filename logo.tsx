import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  onDark?: boolean;
};

export function Logo({ className, onDark = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="DENTALIS — на главную"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className={cn(
          "h-9 w-9 transition-transform duration-700 group-hover:-rotate-6",
          onDark ? "text-cream" : "text-forest",
        )}
      >
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
        <path
          fill="currentColor"
          d="M12.5 13.6c0-2.4 1.9-4.1 4.3-4.1 1.4 0 2.3.5 3.2.5s1.8-.5 3.2-.5c2.4 0 4.3 1.7 4.3 4.1 0 3.6-1.3 5.2-1.6 8.6-.2 2.1-.8 5-2.7 5-2.1 0-1.7-3.7-3.2-3.7s-1.1 3.7-3.2 3.7c-1.9 0-2.5-2.9-2.7-5-.3-3.4-1.6-5-1.6-8.6Z"
        />
      </svg>
      <span
        className={cn(
          "font-display text-[1.35rem] font-medium tracking-[0.2em]",
          onDark ? "text-cream" : "text-graphite",
        )}
      >
        DENTALIS
      </span>
    </Link>
  );
}
