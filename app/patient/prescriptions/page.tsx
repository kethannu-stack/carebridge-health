"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Pill, RefreshCw } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { Prescription } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function PrescriptionsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<Prescription[]>([]);
  const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");

  useEffect(() => {
    careBridgeApi.getPrescriptions().then((res) => setItems(res.data));
  }, []);

  const visible = items.filter((rx) => filter === "All" || rx.status === filter);

  const toggleDose = (id: string) => {
    setItems((prev) =>
      prev.map((rx) => (rx.id === id ? { ...rx, takenToday: !rx.takenToday } : rx))
    );
    showToast({
      type: "success",
      title: "Dose log updated (Demo)",
      description: "CareBridge displays prescription reminders without modifying prescribed dosage.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="tertiary" className="mb-2">Prescription Lifecycle Intelligence (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Your Prescriptions
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Track active schedules, clinician instructions, and pharmacy refills. Contact your clinician before changing any dose.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-full glass-panel">
          {(["All", "Active", "Completed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                filter === tab ? "bg-primary text-on-primary" : "text-on-surface-variant"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((rx) => (
          <GlassCard key={rx.id} strong className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="w-10 h-10 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center">
                  <Pill className="w-5 h-5" />
                </span>
                <Badge tone={rx.takenToday ? "secondary" : "primary"}>
                  {rx.takenToday ? "Logged Today" : rx.nextDoseTime}
                </Badge>
              </div>
              <div>
                <h2 className="font-editorial text-xl font-semibold text-on-surface">
                  {rx.medication} <span className="text-base font-normal text-primary">{rx.dosage}</span>
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Generic: {rx.genericName} · {rx.frequency}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3 text-xs text-on-surface-variant leading-relaxed">
                {rx.instructions}
              </div>
              <p className="text-[11px] text-on-surface-variant">
                Prescribed by {rx.prescribedBy} · {rx.refillsLeft} refills remaining
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant/25">
              <Button
                size="sm"
                variant={rx.takenToday ? "secondary" : "primary"}
                onClick={() => toggleDose(rx.id)}
              >
                {rx.takenToday ? <CheckCircle2 className="w-3.5 h-3.5 text-secondary" /> : <Clock className="w-3.5 h-3.5" />}
                {rx.takenToday ? "Mark Undone" : "Log Dose Taken"}
              </Button>
              <Link
                href={`/patient/medicines?q=${encodeURIComponent(rx.medication)}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface-container hover:bg-surface-high px-3.5 py-1.5 text-xs font-medium text-on-surface"
              >
                <RefreshCw className="w-3 h-3" />
                Find Stock
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

