"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BedDouble,
  Bot,
  Building2,
  CalendarClock,
  ClipboardCheck,
  FileText,
  GitMerge,
  HeartHandshake,
  Hospital,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Pill,
  Plus,
  QrCode,
  ShieldAlert,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import type { UserRole } from "@/types/carebridge";
import { ThemeToggle } from "@/components/theme/ThemeProvider";
import { CareBridgeLogo } from "@/components/ui/CareBridgeLogo";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const ROLE_CONFIG: Record<
  UserRole,
  {
    title: string;
    personName: string;
    personSubtitle: string;
    avatar: string;
    ctaLabel: string;
    ctaHref: string;
    nav: NavItem[];
  }
> = {
  patient: {
    title: "Patient Sanctuary",
    personName: "Maya Lin",
    personSubtitle: "Patient · ID CB-88492",
    avatar: "/images/stitch/carebridge_patient_health_passport/img-0.jpg",
    ctaLabel: "Book Consultation",
    ctaHref: "/patient/appointments",
    nav: [
      { label: "Overview", href: "/patient", icon: LayoutDashboard },
      { label: "Hospital Finder", href: "/patient/hospitals", icon: Hospital },
      { label: "Bed & ICU", href: "/patient/beds", icon: BedDouble },
      { label: "Appointments", href: "/patient/appointments", icon: CalendarClock },
      { label: "Health Passport & QR", href: "/patient/health-passport", icon: QrCode },
      { label: "Medical Documents", href: "/patient/documents", icon: FileText },
      { label: "Prescriptions", href: "/patient/prescriptions", icon: Pill },
      { label: "Care & CareGap", href: "/patient/care", icon: Activity },
      { label: "Hospital SOS", href: "/patient/sos", icon: ShieldAlert, badge: "Urgent" },
      { label: "Medicine Finder", href: "/patient/medicines", icon: ClipboardCheck },
      { label: "Govt Schemes", href: "/patient/schemes", icon: Landmark },
      { label: "AI Assistant & Translate", href: "/patient/assistant", icon: Bot },
      { label: "Caregiver Circle", href: "/patient/caregivers", icon: Users },
    ],
  },
  hospital: {
    title: "Hospital Command",
    personName: "Dr. Elena Vance",
    personSubtitle: "Cardiology Care · St. Jude",
    avatar: "/images/stitch/carebridge_patient_dashboard/img-1.jpg",
    ctaLabel: "SOS Console",
    ctaHref: "/hospital/sos",
    nav: [
      { label: "Operations Overview", href: "/hospital", icon: LayoutDashboard },
      { label: "Bed & Ward Ops", href: "/hospital/beds", icon: BedDouble },
      { label: "Doctors & Slots", href: "/hospital/doctors", icon: Stethoscope },
      { label: "OPD Appointments", href: "/hospital/appointments", icon: CalendarClock },
      { label: "Emergency SOS", href: "/hospital/sos", icon: ShieldAlert, badge: "2 Active" },
      { label: "Referrals & Discharge", href: "/hospital/referrals", icon: GitMerge },
    ],
  },
  pharmacy: {
    title: "Pharmacy Dispensary",
    personName: "CarePlus Lead",
    personSubtitle: "Dispensing · Fillmore St",
    avatar: "/images/stitch/carebridge_caregiver_circle/img-4.jpg",
    ctaLabel: "Pending Requests",
    ctaHref: "/pharmacy/requests",
    nav: [
      { label: "Pharmacy Overview", href: "/pharmacy", icon: LayoutDashboard },
      { label: "Stock & Pricing", href: "/pharmacy/inventory", icon: Pill },
      { label: "Availability Requests", href: "/pharmacy/requests", icon: ClipboardCheck, badge: "3" },
    ],
  },
  chw: {
    title: "Community Care",
    personName: "Jordan Rivera",
    personSubtitle: "CHW · Eastside District",
    avatar: "/images/stitch/carebridge_caregiver_circle/img-4.jpg",
    ctaLabel: "Home Visit Queue",
    ctaHref: "/chw",
    nav: [{ label: "Assigned Patients", href: "/chw", icon: HeartHandshake }],
  },
};

export function PortalShell({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const cfg = ROLE_CONFIG[role];

  const roleLinks: { role: UserRole; label: string; href: string }[] = [
    { role: "patient", label: "Patient", href: "/patient" },
    { role: "hospital", label: "Hospital", href: "/hospital" },
    { role: "pharmacy", label: "Pharmacy", href: "/pharmacy" },
    { role: "chw", label: "CHW", href: "/chw" },
  ];

  const SidebarInner = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <Link href="/" className="flex items-center group">
          <CareBridgeLogo heightClass="h-8" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="glass-panel rounded-2xl p-3 mb-4 flex items-center gap-3">
        <img
          src={cfg.avatar}
          alt={cfg.personName}
          className="w-10 h-10 rounded-full object-cover border border-primary/20 shrink-0"
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-on-surface truncate">{cfg.personName}</p>
          <p className="text-[11px] text-on-surface-variant truncate">{cfg.personSubtitle}</p>
        </div>
      </div>

      <Link
        href={cfg.ctaHref}
        onClick={() => setMobileNavOpen(false)}
        className="mb-4 inline-flex items-center justify-center gap-2 w-full rounded-full bg-primary text-on-primary py-2.5 px-4 text-xs font-semibold shadow-md hover:bg-primary-container transition-all active:scale-95"
      >
        <Plus className="w-4 h-4" />
        {cfg.ctaLabel}
      </Link>

      <nav aria-label={`${cfg.title} navigation`} className="flex-1 overflow-y-auto space-y-1 pr-1">
        {cfg.nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              className={cn(
                "flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl text-[13px] font-medium transition-all duration-150",
                active
                  ? "bg-surface-lowest dark:bg-surface-high text-primary shadow-sm border border-primary/15"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container/65"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className={cn("w-4 h-4 shrink-0", active ? "text-primary" : "text-on-surface-variant")} />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-error-container text-on-error-container shrink-0">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-outline-variant/30 space-y-2">
        <p className="text-[10px] uppercase tracking-wider text-on-surface-variant px-2">
          Switch Portal View
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {roleLinks.map((rl) => (
            <Link
              key={rl.role}
              href={rl.href}
              onClick={() => setMobileNavOpen(false)}
              className={cn(
                "text-center text-[11px] font-medium py-1.5 rounded-xl transition-colors",
                rl.role === role
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container/70 text-on-surface-variant hover:text-on-surface"
              )}
            >
              {rl.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant hover:text-on-surface px-2 py-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </Link>
          <ThemeToggle compact />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen portal-canvas-bg flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-68 shrink-0 p-4 border-r border-white/60 dark:border-outline-variant/25 bg-[#e6f3fc]/75 dark:bg-surface-low/95 backdrop-blur-xl sticky top-0 h-screen">
        {SidebarInner}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden bg-black/40 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileNavOpen(false);
          }}
        >
          <aside className="w-72 h-full p-4 bg-surface-low dark:bg-surface-low border-r border-outline-variant/30 shadow-2xl">
            {SidebarInner}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 px-4 md:px-8 py-3.5 flex items-center justify-between gap-3 backdrop-blur-md bg-surface/65 dark:bg-surface/65 border-b border-outline-variant/20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden p-2 rounded-full bg-surface-container text-on-surface cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-lowest/80 dark:bg-surface-container px-3 py-1 border border-outline-variant/30 text-xs">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-medium text-on-surface">Demo Workspace Active</span>
              <span className="hidden sm:inline text-on-surface-variant">· {cfg.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant hover:text-primary px-3 py-1.5 rounded-full bg-surface-container/60"
            >
              <Building2 className="w-3.5 h-3.5" />
              Public Site
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}

