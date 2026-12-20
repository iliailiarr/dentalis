import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  id,
  title,
  eyebrow,
  description,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-medium tracking-[0.28em] uppercase",
            light ? "text-cream/70" : "text-forest",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "mt-4 font-display text-4xl leading-[1.05] sm:text-5xl",
          light ? "text-cream" : "text-graphite",
        )}
      >
        {title}
      </h2>
      {description ? (
        <div
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-cream/75" : "text-graphite-soft",
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}
