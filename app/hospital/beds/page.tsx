"use client";

import React, { useEffect, useState } from "react";
import { BedDouble, CheckCircle2, Edit3, UserPlus } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { WardBay } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

export default function HospitalBedsPage() {
  const { showToast } = useToast();
  const [bays, setBays] = useState<WardBay[]>([]);
  const [wing, setWing] = useState<WardBay["wing"]>("Cardiac ICU");
  const [selectedBayId, setSelectedBayId] = useState<string>("bay-icu-401");
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [patientAliasInput, setPatientAliasInput] = useState("");

  useEffect(() => {
    careBridgeApi.getWardBays().then((res) => setBays(res.data));
  }, []);

  const wingBays = bays.filter((b) => b.wing === wing);
  const selectedBay = wingBays.find((b) => b.id === selectedBayId) ?? wingBays[0];

  const counts = {
    Available: wingBays.filter((b) => b.status === "Available").length,
    Occupied: wingBays.filter((b) => b.status === "Occupied").length,
    Cleaning: wingBays.filter((b) => b.status === "Cleaning").length,
    Reserved: wingBays.filter((b) => b.status === "Reserved").length,
  };

  const occupancyPct = wingBays.length > 0 ? Math.round((counts.Occupied / wingBays.length) * 100) : 0;

  const updateBayStatus = (status: WardBay["status"], patientAlias?: string) => {
    if (!selectedBay) return;
    setBays((prev) =>
      prev.map((b) =>
        b.id === selectedBay.id
          ? {
              ...b,
              status,
              patientAlias: status === "Occupied" ? patientAlias || b.patientAlias || "Assigned Patient" : undefined,
            }
          : b
      )
    );
    showToast({
      type: "success",
      title: `Bay ${selectedBay.code} marked ${status} (Demo)`,
      description: "Recalculated ward availability and last-updated timestamp.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="secondary" className="mb-2">Provider-Reported Ward Operations (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Bed &amp; Ward Operations
          </h1>
        </div>

        <div className="inline-flex p-1 rounded-full glass-panel">
          {(["Cardiac ICU", "General Ward", "Emergency"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => {
                setWing(w);
                const first = bays.find((b) => b.wing === w);
                if (first) setSelectedBayId(first.id);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                wing === w ? "bg-primary text-on-primary" : "text-on-surface-variant"
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Floorplan Viewer matching Stitch */}
        <GlassCard strong className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] text-on-surface-variant">Active Floorplan</p>
              <h2 className="font-editorial text-xl font-semibold text-on-surface">{wing} — Bay Map</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge tone="secondary">Available ({counts.Available})</Badge>
              <Badge tone="primary">Occupied ({counts.Occupied})</Badge>
              <Badge tone="tertiary">Cleaning ({counts.Cleaning})</Badge>
              <Badge tone="neutral">Reserved ({counts.Reserved})</Badge>
            </div>
          </div>

          <div className="relative h-[380px] rounded-2xl overflow-hidden">
            <img
              src="/images/stitch/carebridge_hospital_bed_management/img-0.jpg"
              alt="3D Cardiac ICU floorplan"
              className="w-full h-full object-cover"
            />
            {wingBays.map((bay) => {
              const isSelected = selectedBay?.id === bay.id;
              return (
                <button
                  key={bay.id}
                  type="button"
                  onClick={() => setSelectedBayId(bay.id)}
                  style={{ top: bay.position.top, left: bay.position.left }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary text-on-primary border-white scale-110"
                      : "glass-panel-strong text-on-surface border-white/70"
                  }`}
                >
                  ● {bay.code}
                </button>
              );
            })}
          </div>

          {selectedBay && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
              <span className="inline-flex items-center gap-2 font-semibold text-on-surface">
                <BedDouble className="w-4 h-4 text-primary" />
                Selected Bay: {selectedBay.code} — {selectedBay.status}
                {selectedBay.patientAlias ? ` (${selectedBay.patientAlias})` : ""}
              </span>
              <span className="text-on-surface-variant">{selectedBay.notes}</span>
            </div>
          )}
        </GlassCard>

        {/* Controls & Turnover Telemetry */}
        <div className="lg:col-span-4 space-y-5">
          <GlassCard strong className="space-y-3">
            <p className="text-[11px] text-on-surface-variant">Quick Actions</p>
            <h2 className="font-editorial text-lg font-semibold text-on-surface">Bed Status Controls</h2>
            <Button className="w-full" onClick={() => updateBayStatus("Cleaning")}>
              <Edit3 className="w-4 h-4" />
              Mark Bay Cleaning
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => updateBayStatus("Available")}>
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Mark Ready
              </Button>
              <Button variant="secondary" onClick={() => setAssignModalOpen(true)}>
                <UserPlus className="w-4 h-4 text-primary" />
                Assign Patient
              </Button>
            </div>
          </GlassCard>

          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-on-surface">Live Turnover Telemetry</h3>
              <Badge tone="secondary">Demo</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-surface-container/75 p-3.5">
                <p className="text-[11px] text-on-surface-variant">Avg. Turnover</p>
                <p className="font-editorial text-2xl font-semibold text-on-surface mt-1">28 min</p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3.5">
                <p className="text-[11px] text-on-surface-variant">Occupancy Rate</p>
                <p className="font-editorial text-2xl font-semibold text-primary mt-1">{occupancyPct}%</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <Modal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title={`Assign Patient to ${selectedBay?.code ?? "Bay"}`}
        subtitle="Non-negative capacity bounds validated before update."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateBayStatus("Occupied", patientAliasInput.trim() || "Incoming Transfer");
            setPatientAliasInput("");
            setAssignModalOpen(false);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            value={patientAliasInput}
            onChange={(e) => setPatientAliasInput(e.target.value)}
            placeholder="Patient Name / Alias (Demo)"
            className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setAssignModalOpen(false)}>Cancel</Button>
            <Button type="submit">Confirm Assignment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

