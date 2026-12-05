"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeftRight, BedDouble, Building2, RefreshCw, Wind } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { Hospital } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataSourcePill } from "@/components/ui/DataSourcePill";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

const WARD_PINS = [
  { id: "bay-1", label: "Cardiac ICU Bay A · 4 Open", pos: "top-[42%] left-[30%]" },
  { id: "bay-2", label: "Negative Pressure Suite · 6/8 Ready", pos: "top-[55%] left-[52%]" },
  { id: "bay-3", label: "Ventilator Telemetry Pod · 8 Ready", pos: "top-[34%] left-[72%]" },
];

export default function BedAvailabilityPage() {
  const { showToast } = useToast();
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [selectedId, setSelectedId] = useState<string>("hosp-st-jude");
  const [wardTab, setWardTab] = useState<"General" | "ICU" | "Ventilator">("ICU");
  const [refreshing, setRefreshing] = useState(false);
  const [activePin, setActivePin] = useState(WARD_PINS[0]);
  const [transferModalOpen, setTransferModalOpen] = useState(false);

  useEffect(() => {
    careBridgeApi.getHospitals().then((res) => setHospitals(res.data));
  }, []);

  const current = hospitals.find((h) => h.id === selectedId) ?? hospitals[0];

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 500));
    setRefreshing(false);
    showToast({
      type: "info",
      title: "Provider-reported counts refreshed (Demo)",
      description: `Displayed capacity for ${current?.name ?? "hospital"} updated.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <Badge tone="secondary">Provider-Reported Capacity (Demo)</Badge>
            {current && <DataSourcePill source={current.source} lastUpdated={current.lastUpdated} />}
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Bed &amp; ICU Availability
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Select hospital"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-full glass-panel-strong px-4 py-2.5 text-sm font-medium text-on-surface focus:outline-none"
          >
            {hospitals.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-full glass-panel p-1">
            {(["General", "ICU", "Ventilator"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setWardTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  wardTab === tab ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <Button variant="secondary" size="sm" loading={refreshing} onClick={handleRefresh}>
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </Button>
        </div>
      </div>

      {current && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Visual Wing Viewport */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden glass-panel p-2">
            <div className="relative h-[430px] rounded-2xl overflow-hidden">
              <img
                src="/images/stitch/carebridge_bed_icu_availability/img-0.jpg"
                alt="Hospital ICU wing visual"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 glass-panel-strong rounded-full px-3.5 py-1.5 text-xs font-semibold text-on-surface inline-flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-primary" />
                {current.name} · {wardTab} Wing
              </div>

              {WARD_PINS.map((pin) => (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActivePin(pin)}
                  aria-label={pin.label}
                  className={`absolute ${pin.pos} w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center cursor-pointer transition-transform ${
                    activePin.id === pin.id ? "bg-primary scale-115" : "bg-surface-lowest/90"
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${activePin.id === pin.id ? "bg-white" : "bg-primary"}`} />
                </button>
              ))}

              <div className="absolute bottom-4 left-4 right-4 glass-panel-strong rounded-2xl p-4 sm:p-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center mb-4">
                  <div>
                    <p className="text-[11px] text-on-surface-variant">Selected Telemetry Pin</p>
                    <p className="text-sm font-semibold text-on-surface">{activePin.label}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant">Avg. Turnover Time</p>
                    <p className="text-sm font-semibold text-on-surface">24 mins (Demo)</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant">Negative Pressure Rooms</p>
                    <p className="text-sm font-semibold text-on-surface">6 / 8 Ready</p>
                  </div>
                </div>
                <Button onClick={() => setTransferModalOpen(true)}>
                  <ArrowLeftRight className="w-4 h-4" />
                  Request Transfer Inquiry (Demo)
                </Button>
              </div>
            </div>
          </div>

          {/* Right Capacity Cards */}
          <div className="lg:col-span-5 space-y-4">
            <GlassCard strong className={wardTab === "ICU" ? "ring-2 ring-primary/40" : ""}>
              <div className="flex items-center justify-between mb-2">
                <Badge tone="primary">Critical Care</Badge>
                <BedDouble className="w-4 h-4 text-primary" />
              </div>
              <p className="font-editorial text-4xl font-semibold text-on-surface">
                {current.icuAvailable} <span className="text-lg font-normal text-on-surface-variant">/ {current.icuTotal}</span>
              </p>
              <p className="text-sm font-medium text-on-surface mt-1">ICU Beds Available</p>
              <div className="w-full h-2 rounded-full bg-surface-container mt-3 overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${Math.round((current.icuAvailable / current.icuTotal) * 100)}%` }}
                />
              </div>
              <p className="text-xs text-on-surface-variant mt-2">
                {Math.round((current.icuAvailable / current.icuTotal) * 100)}% available · {current.icuTotal - current.icuAvailable} occupied
              </p>
            </GlassCard>

            <GlassCard strong className={wardTab === "Ventilator" ? "ring-2 ring-secondary/40" : ""}>
              <div className="flex items-center justify-between mb-2">
                <Badge tone="secondary">Respiratory Support</Badge>
                <Wind className="w-4 h-4 text-secondary" />
              </div>
              <p className="font-editorial text-4xl font-semibold text-on-surface">
                {current.ventilatorAvailable}{" "}
                <span className="text-lg font-normal text-on-surface-variant">/ {current.ventilatorTotal}</span>
              </p>
              <p className="text-sm font-medium text-on-surface mt-1">Ventilators Ready</p>
              <div className="w-full h-2 rounded-full bg-surface-container mt-3 overflow-hidden">
                <div
                  className="h-full bg-secondary rounded-full"
                  style={{ width: `${Math.round((current.ventilatorAvailable / current.ventilatorTotal) * 100)}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard strong className={wardTab === "General" ? "ring-2 ring-tertiary/40" : ""}>
              <div className="flex items-center justify-between mb-2">
                <Badge tone="tertiary">Inpatient</Badge>
                <BedDouble className="w-4 h-4 text-tertiary" />
              </div>
              <p className="font-editorial text-4xl font-semibold text-on-surface">
                {current.generalAvailable}{" "}
                <span className="text-lg font-normal text-on-surface-variant">/ {current.generalTotal}</span>
              </p>
              <p className="text-sm font-medium text-on-surface mt-1">General Ward Beds</p>
              <div className="w-full h-2 rounded-full bg-surface-container mt-3 overflow-hidden">
                <div
                  className="h-full bg-tertiary rounded-full"
                  style={{ width: `${Math.round((current.generalAvailable / current.generalTotal) * 100)}%` }}
                />
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      <Modal
        open={transferModalOpen}
        onClose={() => setTransferModalOpen(false)}
        title="Submit Bed Transfer Inquiry (Demo)"
        subtitle={`An inquiry does not guarantee a bed reservation until confirmed by ${current?.name ?? "hospital"} admissions.`}
      >
        <div className="space-y-4">
          <div className="rounded-2xl bg-surface-container/75 p-4 text-xs text-on-surface-variant space-y-1">
            <p className="font-semibold text-on-surface">Requested Unit: {wardTab} Wing</p>
            <p>Hospital: {current?.name}</p>
            <p>Health Passport Summary: Maya Lin (CB-88492) · Penicillin Anaphylaxis flagged</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setTransferModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setTransferModalOpen(false);
                showToast({
                  type: "success",
                  title: "Transfer inquiry logged (Demo)",
                  description: `${current?.name} admissions desk notified with consent-scoped summary.`,
                });
              }}
            >
              Send Inquiry
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

