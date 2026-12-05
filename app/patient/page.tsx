"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bell,
  CalendarClock,
  HeartPulse,
  Hospital,
  Pill,
  QrCode,
  ShieldAlert,
  Video,
  Zap,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

const ANATOMY_HOTSPOTS = [
  {
    id: "lv",
    label: "Left Ventricle",
    metric: "Ejection Fraction: 62%",
    note: "Normal systolic pumping efficiency confirmed on Oct 12 transthoracic echo.",
    pos: "top-[16%] left-[44%]",
  },
  {
    id: "av",
    label: "Aortic Valve",
    metric: "Mean Gradient: 9 mmHg",
    note: "Bioprosthetic valve well-seated with preserved sinus rhythm.",
    pos: "top-[42%] left-[60%]",
  },
];

export default function PatientDashboardPage() {
  const { showToast } = useToast();
  const [activeHotspot, setActiveHotspot] = useState(ANATOMY_HOTSPOTS[0]);
  const [apptModalOpen, setApptModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Status Strip matching Stitch Patient Dashboard */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Badge tone="secondary">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Demo Telemetry Active
          </Badge>
          <span className="text-xs text-on-surface-variant">Last synced 2 mins ago</span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              showToast({
                type: "info",
                title: "CareGap Radar Alert",
                description: "1 lab extraction awaiting your confirmation in Medical Documents.",
              })
            }
            aria-label="Check notifications"
            className="p-2.5 rounded-full glass-panel text-on-surface hover:border-primary/40 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
          </button>
          <Link
            href="/patient/health-passport"
            className="glass-panel rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs font-semibold text-on-surface hover:border-primary/40"
          >
            <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center text-[10px] font-bold">
              ML
            </span>
            Maya Lin
          </Link>
        </div>
      </div>

      {/* Stitch Heroic Editorial Backdrop + Floating Trio */}
      <div className="relative rounded-3xl p-4 sm:p-6 md:p-8 overflow-hidden glass-panel">
        {/* Oversized Translucent Display Heading Behind Centerpiece */}
        <p
          aria-hidden="true"
          className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-center text-white/75 dark:text-white/10 select-none mb-6"
        >
          Your Health. Connected.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          {/* Left Panel: Cardiopulmonary Vitals Overview */}
          <GlassCard strong className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                  Cardiopulmonary
                </p>
                <h1 className="font-editorial text-xl font-semibold text-on-surface">
                  Vitals Overview
                </h1>
              </div>
              <Badge tone="primary">Optimal (Demo)</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-surface-container/75 p-3.5">
                <span className="inline-flex items-center gap-1 text-[11px] text-on-surface-variant">
                  <HeartPulse className="w-3.5 h-3.5 text-primary" /> Resting HR
                </span>
                <p className="font-editorial text-2xl font-semibold text-on-surface mt-1">
                  68 <span className="text-xs font-normal text-on-surface-variant">bpm</span>
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3.5">
                <span className="inline-flex items-center gap-1 text-[11px] text-on-surface-variant">
                  <Activity className="w-3.5 h-3.5 text-secondary" /> SpO2
                </span>
                <p className="font-editorial text-2xl font-semibold text-on-surface mt-1">98%</p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3.5">
                <span className="text-[11px] text-on-surface-variant block">Blood Pressure</span>
                <p className="font-editorial text-2xl font-semibold text-on-surface mt-1">118/76</p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3.5">
                <span className="inline-flex items-center gap-1 text-[11px] text-on-surface-variant">
                  <Zap className="w-3.5 h-3.5 text-tertiary" /> Recovery
                </span>
                <p className="font-editorial text-2xl font-semibold text-on-surface mt-1">94%</p>
              </div>
            </div>
          </GlassCard>

          {/* Centerpiece: 3D Heart Viewport + Interactive Pins */}
          <div className="lg:col-span-4 flex flex-col items-center gap-3">
            <div className="relative w-full max-w-sm rounded-3xl overflow-hidden glass-panel p-2">
              <img
                src="/images/stitch/carebridge_patient_dashboard/img-0.jpg"
                alt="3D Cardiac Telemetry Viewport"
                className="w-full h-56 object-cover rounded-2xl"
              />
              {ANATOMY_HOTSPOTS.map((spot) => {
                const selected = activeHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot)}
                    aria-label={`Inspect ${spot.label}`}
                    className={`absolute ${spot.pos} w-7 h-7 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-transform cursor-pointer ${
                      selected ? "bg-primary scale-115" : "bg-secondary-fixed-dim hover:scale-110"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-white" />
                  </button>
                );
              })}
            </div>
            <div className="glass-panel-strong rounded-full px-4 py-2 text-xs text-on-surface flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-semibold">{activeHotspot.label}</span>
              <span className="opacity-50">·</span>
              <span className="text-on-surface-variant">{activeHotspot.metric}</span>
            </div>
            <p className="text-[11px] text-center text-on-surface-variant max-w-xs">{activeHotspot.note}</p>
          </div>

          {/* Right Panel: Upcoming Appointment */}
          <GlassCard strong className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <Badge tone="tertiary">Upcoming Appointment</Badge>
              <Video className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-center gap-3">
              <img
                src="/images/stitch/carebridge_patient_dashboard/img-1.jpg"
                alt="Dr. Elena Vance"
                className="w-12 h-12 rounded-full object-cover border border-primary/20"
              />
              <div>
                <p className="font-editorial text-lg font-semibold text-on-surface">Dr. Elena Vance</p>
                <p className="text-xs text-on-surface-variant">Cardiology · St. Jude Heart Institute</p>
              </div>
            </div>
            <div className="rounded-2xl bg-surface-container/75 px-4 py-3 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-on-surface">
                <CalendarClock className="w-4 h-4 text-primary" /> Thu 10:30 AM
              </span>
              <span className="text-on-surface-variant">30 min · Token CB-A14</span>
            </div>
            <Button onClick={() => setApptModalOpen(true)} className="w-full">
              View Details
              <ArrowRight className="w-4 h-4" />
            </Button>
          </GlassCard>
        </div>
      </div>

      {/* Bottom Floating Quick-Action Dock matching Stitch Patient Dashboard */}
      <GlassCard strong className="p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <Link
            href="/patient/hospitals"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-on-surface hover:bg-surface-container transition-colors"
          >
            <Hospital className="w-4 h-4 text-primary" />
            Hospital Search
          </Link>
          <Link
            href="/patient/appointments"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-on-surface hover:bg-surface-container transition-colors"
          >
            <CalendarClock className="w-4 h-4 text-primary" />
            Book Appointment
          </Link>
          <Link
            href="/patient/health-passport"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-on-surface hover:bg-surface-container transition-colors"
          >
            <QrCode className="w-4 h-4 text-primary" />
            Health Passport &amp; QR
          </Link>
          <Link
            href="/patient/medicines"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-on-surface hover:bg-surface-container transition-colors"
          >
            <Pill className="w-4 h-4 text-primary" />
            Medicine Finder
          </Link>
          <Link
            href="/patient/care"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-on-surface hover:bg-surface-container transition-colors"
          >
            <Activity className="w-4 h-4 text-tertiary" />
            CareGap Radar (2)
          </Link>
          <Link
            href="/patient/sos"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-error-container text-on-error-container hover:opacity-90 transition-opacity"
          >
            <ShieldAlert className="w-4 h-4" />
            SOS
          </Link>
        </div>
      </GlassCard>

      {/* Appointment Details Modal */}
      <Modal
        open={apptModalOpen}
        onClose={() => setApptModalOpen(false)}
        title="Appointment Details · CB-A14"
        subtitle="Tele-Consult with Dr. Elena Vance (Cardiology)"
      >
        <div className="space-y-4 text-sm">
          <div className="rounded-2xl bg-surface-container/70 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Hospital</span>
              <span className="font-medium text-on-surface">St. Jude Heart Institute</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Scheduled Slot</span>
              <span className="font-medium text-on-surface">Thu, Oct 24 · 10:30 AM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Status</span>
              <Badge tone="secondary">Confirmed</Badge>
            </div>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="secondary" onClick={() => setApptModalOpen(false)}>
              Close
            </Button>
            <Link
              href="/patient/appointments"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-medium"
            >
              Manage in Appointments
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
}

