"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock, CheckCircle2, XCircle } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { Appointment } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function HospitalAppointmentsPage() {
  const { showToast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<string>("All");

  useEffect(() => {
    careBridgeApi.getAppointments().then((res) => setAppointments(res.data));
  }, []);

  const updateStatus = (id: string, status: Appointment["status"]) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    showToast({ type: "success", title: `Appointment updated to ${status} (Demo)` });
  };

  const visible = appointments.filter((a) => filter === "All" || a.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-2">Hospital OPD Desk (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Appointment &amp; Queue Control
          </h1>
        </div>
        <div className="inline-flex p-1 rounded-full glass-panel">
          {["All", "Requested", "Confirmed", "Checked In", "Completed"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                filter === st ? "bg-primary text-on-primary" : "text-on-surface-variant"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visible.map((apt) => (
          <GlassCard key={apt.id} strong className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <CalendarClock className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-editorial text-lg font-semibold text-on-surface">{apt.patientName}</h2>
                  <Badge tone="neutral">{apt.tokenNumber}</Badge>
                  <Badge tone={apt.status === "Completed" ? "secondary" : apt.status === "Cancelled" ? "error" : "primary"}>
                    {apt.status}
                  </Badge>
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {apt.doctorName} ({apt.specialty}) · {apt.date} · {apt.slot} · {apt.type}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {apt.status === "Requested" && (
                <Button size="sm" onClick={() => updateStatus(apt.id, "Confirmed")}>
                  Confirm
                </Button>
              )}
              {apt.status === "Confirmed" && (
                <Button size="sm" onClick={() => updateStatus(apt.id, "Checked In")}>
                  Check In
                </Button>
              )}
              {apt.status === "Checked In" && (
                <Button size="sm" onClick={() => updateStatus(apt.id, "Completed")}>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                </Button>
              )}
              {apt.status !== "Completed" && apt.status !== "Cancelled" && (
                <Button size="sm" variant="secondary" onClick={() => updateStatus(apt.id, "Cancelled")}>
                  <XCircle className="w-3.5 h-3.5 text-error" /> Cancel
                </Button>
              )}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

