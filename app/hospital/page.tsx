"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BedDouble, CheckCircle2, ClipboardList, ShieldAlert } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { SosAlert } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function HospitalDashboardPage() {
  const { showToast } = useToast();
  const [alerts, setAlerts] = useState<SosAlert[]>([]);

  useEffect(() => {
    careBridgeApi.getSosAlerts().then((res) => setAlerts(res.data));
  }, []);

  const acknowledge = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "acknowledged" } : a))
    );
    showToast({ type: "success", title: `SOS Alert ${id} Acknowledged (Demo)` });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="secondary" className="mb-2">Campus Telemetry Demo · St. Jude Heart Institute</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Hospital Operations
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 max-w-xl">
            Real-time clinical capacity, ward telemetry, SOS triage, and surgical coordination across CareBridge wings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/hospital/beds"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2.5 text-xs font-semibold shadow-md"
          >
            <BedDouble className="w-4 h-4" /> Bed Management
          </Link>
          <Link
            href="/hospital/sos"
            className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2.5 text-xs font-semibold text-on-surface"
          >
            <ShieldAlert className="w-4 h-4 text-error" /> SOS Console
          </Link>
          <Link
            href="/hospital/referrals"
            className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2.5 text-xs font-semibold text-on-surface"
          >
            <ClipboardList className="w-4 h-4 text-primary" /> Discharge Queue
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden glass-panel p-2">
          <div className="relative h-[380px] rounded-2xl overflow-hidden">
            <img
              src="/images/stitch/carebridge_hospital_staff_dashboard/img-0.jpg"
              alt="CareBridge Main Medical Atrium digital twin"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 glass-panel-strong rounded-2xl px-3.5 py-2 text-xs">
              <p className="text-on-surface-variant">Wing A · Cardiology</p>
              <p className="font-semibold text-on-surface">21.4°C · Laminar Airflow</p>
            </div>
            <div className="hidden sm:block absolute top-16 right-4 glass-panel-strong rounded-2xl px-3.5 py-2 text-xs">
              <p className="text-on-surface-variant">Wing B · Trauma &amp; ER</p>
              <p className="font-semibold text-on-surface">Helipad Clear · 4 Bays Open</p>
            </div>
            <div className="absolute bottom-4 left-4 right-4 glass-panel-strong rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-on-surface">CareBridge Main Medical Atrium</p>
                <p className="text-[11px] text-on-surface-variant">Facility Digital Twin · Environmental &amp; Bed Telemetry (Demo)</p>
              </div>
              <Badge tone="secondary">Systems Nominal</Badge>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-semibold text-on-surface">Live Hospital Capacity</h2>
              <Badge tone="primary">76% Total</Badge>
            </div>
            {[
              { label: "ICU Occupancy", value: "42 / 50 Beds (84%)", pct: 84 },
              { label: "General Ward", value: "152 / 200 Beds (76%)", pct: 76 },
              { label: "ER Occupancy", value: "27 / 40 Bays (68%)", pct: 68 },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-on-surface">{row.label}</span>
                  <span className="text-on-surface-variant">{row.value}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </GlassCard>

          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-semibold text-on-surface">Active SOS Alerts</h2>
              <Badge tone="error">{alerts.filter((a) => a.status === "triggered").length} Unack</Badge>
            </div>
            <div className="space-y-2.5">
              {alerts.map((al) => (
                <div key={al.id} className="rounded-2xl bg-surface-container/75 p-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-on-surface">
                      {al.patientName} · {al.symptoms}
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      {al.triggeredAt} · {al.etaLabel}
                    </p>
                  </div>
                  {al.status === "triggered" ? (
                    <Button size="sm" onClick={() => acknowledge(al.id)}>
                      Acknowledge
                    </Button>
                  ) : (
                    <Badge tone="secondary">
                      <CheckCircle2 className="w-3 h-3" /> {al.status}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard strong className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-lg font-semibold text-on-surface">Today&apos;s OPD &amp; Surgical Schedule</h2>
            <Link href="/hospital/appointments" className="text-xs font-semibold text-primary hover:underline">
              Manage OPD →
            </Link>
          </div>
          {[
            { time: "09:30", title: "Mitral Valve Repair · OR Suite 2", lead: "Dr. Elena Vance · Cardiology", status: "In Progress" },
            { time: "11:15", title: "Cardiology OPD Block B", lead: "12 Follow-up Patients · Level 2", status: "Upcoming" },
            { time: "14:00", title: "Coronary Angiography · Cath Lab 1", lead: "Dr. Marcus Chen", status: "Pre-Op Ready" },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl bg-surface-container/70 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-primary">{item.time}</span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{item.title}</p>
                  <p className="text-xs text-on-surface-variant">{item.lead}</p>
                </div>
              </div>
              <Badge tone="neutral">{item.status}</Badge>
            </div>
          ))}
        </GlassCard>

        <GlassCard strong className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-lg font-semibold text-on-surface">Pending Referrals</h2>
            <Link href="/hospital/referrals" className="text-xs font-semibold text-primary hover:underline">
              Open Referrals →
            </Link>
          </div>
          {[
            { name: "Arthur Pendelton · 64M", note: "Atrial Fibrillation · From St. Jude Clinic", tag: "Urgent" },
            { name: "Clara Lindqvist · 51F", note: "Post-Op Echo Review · Internal", tag: "Routine" },
            { name: "David Okafor · 72M", note: "Thoracic Consult · Wing B", tag: "Routine" },
          ].map((ref) => (
            <div key={ref.name} className="rounded-2xl bg-surface-container/70 p-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-on-surface">{ref.name}</p>
                <p className="text-xs text-on-surface-variant">{ref.note}</p>
              </div>
              <Badge tone={ref.tag === "Urgent" ? "error" : "primary"}>{ref.tag}</Badge>
            </div>
          ))}
        </GlassCard>
      </div>
    </div>
  );
}

