import React from "react";
import { cn } from "@/lib/utils";

export function CareBridgeLogo({
  className,
  heightClass = "h-8 sm:h-9",
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full dark:bg-white/95 dark:px-2.5 dark:py-1 transition-colors",
        className
      )}
    >
      <img
        src="/images/carebridge-logo.jpg"
        alt="CareBridge"
        className={cn(
          heightClass,
          "w-auto object-contain mix-blend-multiply dark:mix-blend-normal select-none"
        )}
      />
    </span>
  );
}

