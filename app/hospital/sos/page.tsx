"use client";

import React, { useEffect, useState } from "react";
import { BedDouble, CheckCircle2, Clock, MapPin } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { SosAlert } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function HospitalSosConsolePage() {
  const { showToast } = useToast();
  const [alerts, setAlerts] = useState<SosAlert[]>([]);
  const [selectedId, setSelectedId] = useState<string>("SOS-8841");
  const [assignedBay, setAssignedBay] = useState<string>("Trauma Bay 2");

  useEffect(() => {
    careBridgeApi.getSosAlerts().then((res) => setAlerts(res.data));
  }, []);

  const activeAlert = alerts.find((a) => a.id === selectedId) ?? alerts[0];

  const updateAlertStatus = (id: string, status: SosAlert["status"]) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    showToast({
      type: "success",
      title: `${id} status updated to ${status.toUpperCase()} (Demo)`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="error" className="mb-2">
            {alerts.filter((a) => a.status !== "resolved").length} Active SOS Alerts · {assignedBay} Ready
          </Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Emergency SOS Console
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="neutral">St. Jude Metro Trauma Center</Badge>
          <Badge tone="neutral">
            <Clock className="w-3.5 h-3.5" /> Live Triage (Demo)
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map + Response Timeline */}
        <div className="lg:col-span-7 space-y-5">
          <GlassCard strong className="p-2">
            <div className="relative h-[360px] rounded-2xl overflow-hidden">
              <img
                src="/images/stitch/carebridge_hospital_sos_management/img-0.jpg"
                alt="Emergency SOS triage map"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 glass-panel-strong rounded-full px-3.5 py-1.5 text-xs font-semibold text-on-surface inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-error" /> Patient SOS Beacon (Demo)
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                {activeAlert && (
                  <>
                    <Button onClick={() => updateAlertStatus(activeAlert.id, "acknowledged")}>
                      <CheckCircle2 className="w-4 h-4" /> Acknowledge Alert
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setAssignedBay("Trauma Bay 2 (Assigned)");
                        updateAlertStatus(activeAlert.id, "attending");
                      }}
                    >
                      <BedDouble className="w-4 h-4 text-primary" /> Assign Trauma Bay
                    </Button>
                    <Button variant="tertiary" onClick={() => updateAlertStatus(activeAlert.id, "resolved")}>
                      Mark Resolved
                    </Button>
                  </>
                )}
              </div>
            </div>
          </GlassCard>

          {activeAlert && (
            <GlassCard strong>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-editorial text-lg font-semibold text-on-surface">Live Response Timeline</h2>
                <span className="text-xs text-on-surface-variant">Case #{activeAlert.id}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { time: "14:24:10", title: "SOS Triggered", sub: activeAlert.symptoms, done: true },
                  { time: "14:24:18", title: "Passport Synced", sub: `${activeAlert.bloodGroup} · ${activeAlert.allergies.join(", ")}`, done: true },
                  { time: "14:25:02", title: "Staff Acknowledged", sub: activeAlert.status === "triggered" ? "Pending" : "Confirmed", done: activeAlert.status !== "triggered" },
                  { time: "Bay Prep", title: assignedBay, sub: activeAlert.status, done: activeAlert.status === "attending" || activeAlert.status === "resolved" },
                ].map((step) => (
                  <div
                    key={step.title}
                    className={`rounded-2xl p-3 border ${
                      step.done ? "bg-surface-container/85 border-primary/30" : "bg-surface-container/40 border-outline-variant/20 opacity-70"
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-primary">{step.time}</p>
                    <p className="font-semibold text-on-surface mt-0.5">{step.title}</p>
                    <p className="text-[11px] text-on-surface-variant mt-0.5">{step.sub}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>

        {/* Active SOS Queue */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard strong className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-semibold text-on-surface">Active SOS Queue</h2>
              <Badge tone="primary">{alerts.length} Cases</Badge>
            </div>

            {alerts.map((al) => {
              const selected = activeAlert?.id === al.id;
              return (
                <div
                  key={al.id}
                  onClick={() => setSelectedId(al.id)}
                  className={`rounded-2xl p-4 border transition-all cursor-pointer space-y-3 ${
                    selected ? "border-primary bg-surface-lowest/90 dark:bg-surface-high shadow-md" : "border-outline-variant/30 bg-surface-container/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-editorial text-lg font-semibold text-on-surface">{al.patientName}</h3>
                        <Badge tone={al.priority === "Critical" ? "error" : "primary"}>{al.priority}</Badge>
                      </div>
                      <p className="text-xs text-on-surface-variant">
                        {al.patientAge} yrs · {al.symptoms}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge tone="neutral">
                        <MapPin className="w-3 h-3" /> {al.etaLabel}
                      </Badge>
                      <p className="text-[11px] text-primary font-semibold mt-1 uppercase">{al.status}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-surface-container/80 p-2">
                      <p className="text-[10px] text-on-surface-variant">Heart Rate</p>
                      <p className="font-editorial text-base font-semibold text-error">{al.vitals.hr} bpm</p>
                    </div>
                    <div className="rounded-xl bg-surface-container/80 p-2">
                      <p className="text-[10px] text-on-surface-variant">SpO2</p>
                      <p className="font-editorial text-base font-semibold text-error">{al.vitals.spo2}%</p>
                    </div>
                    <div className="rounded-xl bg-surface-container/80 p-2">
                      <p className="text-[10px] text-on-surface-variant">BP</p>
                      <p className="font-editorial text-base font-semibold text-on-surface">{al.vitals.bp}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <Badge tone="neutral">Blood: {al.bloodGroup}</Badge>
                    {al.allergies.map((alg) => (
                      <Badge key={alg} tone="error">Allergy: {alg}</Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

