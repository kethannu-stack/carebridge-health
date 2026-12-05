"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, HeartHandshake, MapPin, Navigation, PhoneCall } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { ChwAssignment } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

export default function ChwDashboardPage() {
  const { showToast } = useToast();
  const [assignments, setAssignments] = useState<ChwAssignment[]>([]);
  const [checklist, setChecklist] = useState([
    { id: "c1", title: "Prenatal Blood Pressure & Edema Screen", meta: "Maya Lin · Verified 142/88 mmHg", done: true },
    { id: "c2", title: "A1C & Glucometer Sync", meta: "Marcus Vance · Fasting 118 mg/dL", done: true },
    { id: "c3", title: "Postpartum Depression (EPDS) Screening", meta: "Due during 11:00 AM home visit", done: false },
    { id: "c4", title: "CHF Medication Pill Count Verification", meta: "Due during 01:15 PM visit", done: false },
  ]);
  const [vitalsModalOpen, setVitalsModalOpen] = useState(false);
  const [bpInput, setBpInput] = useState("126/80");
  const [spo2Input, setSpo2Input] = useState("98%");

  useEffect(() => {
    careBridgeApi.getChwAssignments().then((res) => setAssignments(res.data));
  }, []);

  const cycleVisitStatus = (id: string) => {
    const order: ChwAssignment["status"][] = ["Scheduled", "In Progress", "Completed"];
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const idx = order.indexOf(a.status);
        const next = idx === -1 ? "In Progress" : order[(idx + 1) % order.length];
        return { ...a, status: next };
      })
    );
    showToast({ type: "success", title: "Assigned visit status updated (Demo)" });
  };

  const doneCount = checklist.filter((c) => c.done).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Badge tone="secondary" className="mb-2">Eastside District · Assignment-Limited Access (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Community Care
          </h1>
          <p className="text-sm text-on-surface-variant mt-2 max-w-xl">
            Coordinating home visits, maternal wellness, and follow-up protocols strictly for your assigned households.
          </p>
        </div>

        <GlassCard strong className="lg:col-span-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Field Intake</p>
            <h2 className="font-editorial text-lg font-semibold text-on-surface">Quick Vitals &amp; Symptom Log</h2>
            <p className="text-xs text-on-surface-variant">Record BP or SpO2 for assigned households</p>
          </div>
          <Button onClick={() => setVitalsModalOpen(true)}>
            <HeartHandshake className="w-4 h-4" /> Log Vitals
          </Button>
        </GlassCard>
      </div>

      {/* Stitch 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Household Visit Map + Tele-Consult */}
        <div className="lg:col-span-7 space-y-5">
          <GlassCard strong className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-on-surface">Household Visit Map</h2>
                <p className="text-xs text-on-surface-variant">Assigned neighborhood route &amp; priority pins</p>
              </div>
              <div className="flex gap-2">
                <Badge tone="primary">{assignments.length} Assigned Visits</Badge>
                <Badge tone="tertiary">
                  {assignments.filter((a) => a.status === "Escalated").length} Escalated
                </Badge>
              </div>
            </div>

            <div className="relative h-[340px] rounded-2xl overflow-hidden">
              <img
                src="/images/stitch/carebridge_community_health_worker_dashboard/img-0.jpg"
                alt="Household neighborhood visit map"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 glass-panel-strong rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-semibold text-on-surface">
                    Optimized Route · 3.4 miles total · Next stop in 12 mins
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => showToast({ type: "info", title: "Turn-by-turn route started (Demo)" })}
                >
                  <Navigation className="w-3.5 h-3.5" /> Start Route
                </Button>
              </div>
            </div>
          </GlassCard>

          <GlassCard strong className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-editorial text-lg font-semibold text-on-surface">
                  Urgent Escalation &amp; Tele-Consult
                </h3>
                <Badge tone="tertiary">Specialist On-Call</Badge>
              </div>
              <p className="text-xs text-on-surface-variant max-w-md">
                Connect assigned patients directly with Cardiology or Maternal-Fetal Medicine at Mercy General.
              </p>
            </div>
            <Button
              variant="tertiary"
              onClick={() =>
                showToast({
                  type: "info",
                  title: "Tele-Consult Request Sent (Demo)",
                  description: "Connecting on-call specialist for Elena Rostova.",
                })
              }
            >
              <PhoneCall className="w-4 h-4" /> Connect Specialist
            </Button>
          </GlassCard>
        </div>

        {/* Right: Assigned Visits + Protocol Checklist */}
        <div className="lg:col-span-5 space-y-5">
          <GlassCard strong className="space-y-3">
            <h2 className="font-editorial text-xl font-semibold text-on-surface">
              Today&apos;s Home Visits &amp; Follow-ups
            </h2>
            <div className="space-y-3">
              {assignments.map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl bg-surface-container/75 p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-on-surface">{a.patientName}</p>
                      <Badge tone="primary">{a.category}</Badge>
                      <Badge tone={a.status === "Completed" ? "secondary" : a.status === "Escalated" ? "error" : "neutral"}>
                        {a.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {a.visitTime} · {a.address}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleVisitStatus(a.id)}
                    aria-label={`Advance visit status for ${a.patientName}`}
                    className="p-2.5 rounded-full bg-surface-lowest dark:bg-surface-high text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-on-surface">
                Maternal &amp; Chronic Checklists
              </h3>
              <Badge tone="secondary">
                {doneCount} / {checklist.length} Done
              </Badge>
            </div>
            <div className="space-y-2.5">
              {checklist.map((c) => (
                <label
                  key={c.id}
                  className="flex items-start gap-3 rounded-2xl bg-surface-container/75 p-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={c.done}
                    onChange={() => {
                      setChecklist((prev) =>
                        prev.map((item) => (item.id === c.id ? { ...item, done: !item.done } : item))
                      );
                      showToast({ type: "success", title: "Checklist item updated (Demo)" });
                    }}
                    className="mt-1 rounded border-outline-variant text-primary"
                  />
                  <div>
                    <p className="text-xs font-semibold text-on-surface">{c.title}</p>
                    <p className="text-[11px] text-on-surface-variant">{c.meta}</p>
                  </div>
                </label>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <Modal
        open={vitalsModalOpen}
        onClose={() => setVitalsModalOpen(false)}
        title="Log Assigned Household Vitals (Demo)"
        subtitle="Restricted to Maya Lin (Assigned Household #1)"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setVitalsModalOpen(false);
            showToast({
              type: "success",
              title: "Household Vitals Recorded (Demo)",
              description: `Saved BP ${bpInput} and SpO2 ${spo2Input} for Maya Lin.`,
            });
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-medium text-on-surface-variant">
              Blood Pressure
              <input
                type="text"
                value={bpInput}
                onChange={(e) => setBpInput(e.target.value)}
                className="mt-1 w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-3 py-2 text-sm text-on-surface"
              />
            </label>
            <label className="text-xs font-medium text-on-surface-variant">
              SpO2
              <input
                type="text"
                value={spo2Input}
                onChange={(e) => setSpo2Input(e.target.value)}
                className="mt-1 w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-3 py-2 text-sm text-on-surface"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setVitalsModalOpen(false)}>Cancel</Button>
            <Button type="submit">
              <CheckCircle2 className="w-4 h-4" /> Save Vitals
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

