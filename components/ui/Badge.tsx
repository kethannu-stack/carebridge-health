import React from "react";
import { cn } from "@/lib/utils";

type Tone = "primary" | "secondary" | "tertiary" | "error" | "neutral";

export function Badge({
  children,
  tone = "primary",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const tones: Record<Tone, string> = {
    primary: "bg-primary-fixed text-primary border-primary/15",
    secondary: "bg-secondary-fixed text-secondary border-secondary/15",
    tertiary: "bg-tertiary-fixed text-tertiary border-tertiary/15",
    error: "bg-error-container text-on-error-container border-error/20",
    neutral: "bg-surface-container text-on-surface-variant border-outline-variant/40",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

