"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost" | "tertiary";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-on-primary shadow-md hover:bg-primary-container hover:shadow-lg",
    secondary:
      "bg-surface-lowest/75 dark:bg-surface-container text-on-surface border border-outline-variant/40 hover:bg-surface-lowest dark:hover:bg-surface-high shadow-sm",
    danger:
      "bg-[#c62828] text-white hover:bg-[#b71c1c] shadow-md",
    tertiary:
      "bg-tertiary text-white hover:opacity-95 shadow-md",
    ghost:
      "bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm md:text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-55 disabled:cursor-not-allowed disabled:active:scale-100",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
      {children}
    </button>
  );
}

