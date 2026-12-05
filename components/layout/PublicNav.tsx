"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeProvider";
import { CareBridgeLogo } from "@/components/ui/CareBridgeLogo";

export function PublicNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Platform", href: "/#platform" },
    { label: "Hospital Journey", href: "/#hospital-journey" },
    { label: "Ecosystem", href: "/#approach" },
    { label: "19 Capabilities", href: "/#features" },
    { label: "Portals", href: "/patient" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4">
      <nav
        aria-label="Primary navigation"
        className="glass-panel rounded-full max-w-7xl mx-auto px-5 md:px-6 py-3 flex items-center justify-between"
      >
        <Link
          href="/"
          className="flex items-center group active:scale-95 transition-transform duration-200"
        >
          <CareBridgeLogo heightClass="h-8 sm:h-9" />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[13px] font-medium text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle compact />
          <Link
            href="/login"
            className="hidden sm:inline-flex text-[13px] font-medium text-on-surface-variant hover:text-primary px-3.5 py-2 rounded-full transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="hidden sm:inline-flex items-center justify-center text-[13px] font-semibold bg-primary text-on-primary px-5 py-2.5 rounded-full shadow-md hover:bg-primary-container transition-all duration-200 active:scale-95"
          >
            Get Started
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-full bg-surface-container/70 text-on-surface hover:bg-surface-container cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto glass-panel-strong rounded-3xl p-5 flex flex-col gap-3">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-medium text-on-surface hover:bg-surface-container transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 pt-2 border-t border-outline-variant/30">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center text-sm font-medium py-2.5 rounded-full bg-surface-container text-on-surface"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center text-sm font-semibold py-2.5 rounded-full bg-primary text-on-primary"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

