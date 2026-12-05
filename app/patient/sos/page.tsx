"use client";

import React, { useState } from "react";
import { AlertOctagon, CheckCircle2, MapPin, Radio, ShieldCheck, XCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

type SosPhase = "standby" | "triggered" | "acknowledged" | "attending" | "resolved";

const CONTACTS = [
  { initials: "EV", name: "Dr. Elena Vance", role: "Primary Cardiologist", mode: "Auto-Notify" },
  { initials: "MV", name: "Marcus Vance", role: "Next of Kin · Spouse", mode: "SMS + Push" },
  { initials: "CC", name: "CareBridge Triage Desk", role: "St. Jude Hospital Desk", mode: "Standby" },
];

export default function PatientSosPage() {
  const { showToast } = useToast();
  const [phase, setPhase] = useState<SosPhase>("standby");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [symptomNote, setSymptomNote] = useState("Sudden palpitations & dizziness at home");

  const triggerSos = () => {
    setConfirmOpen(false);
    setPhase("triggered");
    showToast({
      type: "warning",
      title: "Demo Hospital SOS Alert Sent",
      description: "St. Jude Trauma Desk notified (Demo only — not an ambulance dispatch).",
    });
  };

  const advanceDemoLifecycle = () => {
    const order: SosPhase[] = ["standby", "triggered", "acknowledged", "attending", "resolved"];
    const next = order[Math.min(order.length - 1, order.indexOf(phase) + 1)];
    setPhase(next);
    showToast({
      type: "info",
      title: `SOS Status: ${next.toUpperCase()} (Demo)`,
    });
  };

  const cancelAlert = () => {
    setPhase("standby");
    showToast({ type: "info", title: "SOS Alert Cancelled" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="error" className="mb-2">Emergency Hospital Alert Protocol (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Hospital SOS
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Alerts your associated hospital staff with your encrypted Health Passport. Does not replace emergency ambulance dispatch (dial 911 / 112 in life-threatening emergencies).
          </p>
        </div>
        <Badge tone="primary">
          <ShieldCheck className="w-3.5 h-3.5" />
          Health Passport Ready · ID: CB-88492
        </Badge>
      </div>

      {/* Stitch 3-Column SOS Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Associated Hospital + Contacts */}
        <div className="lg:col-span-4 space-y-5">
          <GlassCard strong>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <p className="text-[11px] text-on-surface-variant">Associated Hospital Desk</p>
                <h2 className="font-editorial text-xl font-semibold text-on-surface">
                  St. Jude Trauma Center
                </h2>
              </div>
              <Badge tone="secondary">1.2 km</Badge>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-36">
              <img
                src="/images/stitch/carebridge_hospital_sos/img-0.jpg"
                alt="Hospital routing preview"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 glass-panel-strong rounded-full px-3 py-1 text-[11px] font-semibold text-on-surface inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-primary" /> 14 ICU beds reported
              </span>
            </div>
          </GlassCard>

          <GlassCard strong>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-editorial text-base font-semibold text-on-surface">
                Auto-Shared Contacts
              </h3>
              <span className="text-[11px] text-primary font-medium">Caregiver Circle</span>
            </div>
            <div className="space-y-2.5">
              {CONTACTS.map((c) => (
                <div key={c.name} className="flex items-center justify-between gap-2 rounded-2xl bg-surface-container/70 p-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-primary-fixed text-primary text-xs font-bold flex items-center justify-center">
                      {c.initials}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-on-surface">{c.name}</p>
                      <p className="text-[11px] text-on-surface-variant">{c.role}</p>
                    </div>
                  </div>
                  <Badge tone="neutral">{c.mode}</Badge>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Center Column: Trigger SOS Button */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 text-center">
          <button
            type="button"
            onClick={() => (phase === "standby" ? setConfirmOpen(true) : advanceDemoLifecycle())}
            className={`relative w-52 h-52 rounded-full flex flex-col items-center justify-center text-white shadow-2xl transition-transform active:scale-95 cursor-pointer ${
              phase === "standby"
                ? "bg-[#c62828] ring-[14px] ring-[#c62828]/20 hover:bg-[#b71c1c]"
                : "bg-primary ring-[14px] ring-primary/20"
            }`}
          >
            <Radio className="w-8 h-8 mb-2 animate-pulse" />
            <span className="font-editorial text-xl font-bold tracking-wide">
              {phase === "standby" ? "TRIGGER SOS" : phase.toUpperCase()}
            </span>
            <span className="text-[11px] text-white/85 mt-1 px-4">
              {phase === "standby" ? "Click to confirm alert" : "Click to step demo status"}
            </span>
          </button>
          <p className="text-xs text-on-surface-variant mt-6 max-w-xs">
            Requires explicit confirmation before alerting St. Jude hospital staff &amp; sharing minimal emergency profile.
          </p>
        </div>

        {/* Right Column: Live Alert Status Lifecycle */}
        <GlassCard strong className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-on-surface-variant">Response Lifecycle (Demo)</p>
              <h3 className="font-editorial text-lg font-semibold text-on-surface">Live Alert Status</h3>
            </div>
            <Badge tone={phase === "standby" ? "neutral" : phase === "resolved" ? "secondary" : "error"}>
              {phase}
            </Badge>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { key: "standby", title: "Standby", desc: "Health Passport & opaque QR encrypted and ready." },
              { key: "triggered", title: "Triggered", desc: "Alert transmitted to St. Jude Hospital Triage Desk." },
              { key: "acknowledged", title: "Acknowledged", desc: "On-duty hospital coordinator accepted alert." },
              { key: "attending", title: "Attending", desc: "Clinical team reviewing Health Passport & preparing bay." },
              { key: "resolved", title: "Resolved", desc: "Incident closed in care continuity log." },
            ].map((step) => {
              const order = ["standby", "triggered", "acknowledged", "attending", "resolved"];
              const reached = order.indexOf(phase) >= order.indexOf(step.key);
              return (
                <div
                  key={step.key}
                  className={`rounded-2xl p-3 border transition-colors ${
                    reached ? "bg-surface-container/85 border-primary/30" : "bg-surface-container/35 border-transparent opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-on-surface">
                    <CheckCircle2 className={`w-4 h-4 ${reached ? "text-primary" : "text-on-surface-variant"}`} />
                    {step.title}
                  </div>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 pl-6">{step.desc}</p>
                </div>
              );
            })}
          </div>

          {phase !== "standby" && (
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" size="sm" className="flex-1" onClick={cancelAlert}>
                <XCircle className="w-3.5 h-3.5" />
                Reset / Cancel
              </Button>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Explicit Confirmation Modal */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm Hospital SOS Alert (Demo)"
        subtitle="This alerts St. Jude Hospital staff and your auto-notify contacts. It does NOT dispatch an ambulance."
      >
        <div className="space-y-4">
          <div className="rounded-2xl bg-error-container/60 text-on-error-container p-3.5 text-xs flex items-start gap-2">
            <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
            <span>For immediate life-threatening emergencies, call local emergency services (911 / 112).</span>
          </div>
          <label className="block text-xs font-medium text-on-surface-variant">
            Brief Symptom / Situation Note
            <textarea
              rows={2}
              value={symptomNote}
              onChange={(e) => setSymptomNote(e.target.value)}
              className="mt-1.5 w-full rounded-2xl bg-surface-low border border-outline-variant/45 p-3 text-sm text-on-surface"
            />
          </label>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={triggerSos}>
              Confirm &amp; Send Hospital SOS
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

