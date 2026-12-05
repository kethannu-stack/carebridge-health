"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock, CheckCircle2, FileText, Pill, RefreshCw } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { DischargePlan, ReferralItem } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

export default function HospitalReferralsPage() {
  const { showToast } = useToast();
  const [referrals, setReferrals] = useState<ReferralItem[]>([]);
  const [directionTab, setDirectionTab] = useState<"Incoming" | "Outgoing">("Incoming");
  const [discharge, setDischarge] = useState<DischargePlan | null>(null);
  const [notesModal, setNotesModal] = useState<ReferralItem | null>(null);

  useEffect(() => {
    careBridgeApi.getReferrals().then((res) => setReferrals(res.data));
    careBridgeApi.getDischargePlan().then((res) => setDischarge(res.data));
  }, []);

  const visibleReferrals = referrals.filter((r) => r.direction === directionTab);

  const updateReferralStatus = (id: string, status: ReferralItem["status"]) => {
    setReferrals((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast({ type: "success", title: `Referral status updated to ${status} (Demo)` });
  };

  const toggleDischargeTask = (taskId: string) => {
    if (!discharge) return;
    setDischarge({
      ...discharge,
      tasks: discharge.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    });
  };

  const doneCount = discharge ? discharge.tasks.filter((t) => t.done).length : 0;
  const readyPct = discharge ? Math.round((doneCount / discharge.tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-2">Care Continuum · Closed-Loop Coordination (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Referrals &amp; Recovery
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Coordinate specialist handoffs with consent-scoped minimum data sharing and finalize discharge readiness.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge tone="secondary">{referrals.filter((r) => r.direction === "Incoming").length} Incoming Referrals</Badge>
          <Badge tone="primary">{readyPct}% Discharge Ready</Badge>
        </div>
      </div>

      {/* Active Patient Continuum Stepper */}
      {discharge && (
        <GlassCard strong>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Active Patient Continuum</p>
              <h2 className="font-editorial text-2xl font-semibold text-on-surface">
                {discharge.patientName} — {discharge.procedure}
              </h2>
            </div>
            <div className="flex gap-2">
              <Badge tone="secondary">Day {discharge.dayPostOp} Post-Op</Badge>
              <Badge tone="neutral">{discharge.mrn}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            {[
              { step: "Acute Care", sub: "Completed", active: true },
              { step: "Cardiology Consult", sub: "Completed", active: true },
              { step: "Discharge Readiness", sub: `${doneCount} of ${discharge.tasks.length} Done`, active: true },
              { step: "Home Recovery", sub: "Remote Telemetry", active: readyPct === 100 },
              { step: "Follow-up Care", sub: discharge.followUpDate, active: false },
            ].map((st) => (
              <div
                key={st.step}
                className={`rounded-2xl p-3 border ${
                  st.active ? "bg-primary-fixed/40 border-primary/25" : "bg-surface-container/60 border-outline-variant/20"
                }`}
              >
                <p className="font-semibold text-on-surface">{st.step}</p>
                <p className="text-[11px] text-primary mt-0.5">{st.sub}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Patient Referrals */}
        <GlassCard strong className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-on-surface">Patient Referrals</h2>
              <p className="text-xs text-on-surface-variant">Review specialist handoffs and consent-scoped clinical notes</p>
            </div>
            <div className="inline-flex p-1 rounded-full bg-surface-container">
              {(["Incoming", "Outgoing"] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => setDirectionTab(dir)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    directionTab === dir ? "bg-surface-lowest text-primary shadow-sm" : "text-on-surface-variant"
                  }`}
                >
                  {dir} ({referrals.filter((r) => r.direction === dir).length})
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleReferrals.map((ref) => (
              <div key={ref.id} className="rounded-2xl bg-surface-container/70 p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-editorial text-lg font-semibold text-on-surface">{ref.patientName}</h3>
                      <Badge tone={ref.urgency === "Priority" ? "tertiary" : "neutral"}>{ref.urgency}</Badge>
                      <Badge tone={ref.status === "Accepted" || ref.status === "Completed" ? "secondary" : ref.status === "Declined" ? "error" : "primary"}>
                        {ref.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-0.5">{ref.fromClinician}</p>
                  </div>
                  <span className="text-[11px] text-on-surface-variant">{ref.receivedAgo}</span>
                </div>

                <p className="text-xs text-on-surface leading-relaxed">{ref.summary}</p>

                <div className="flex flex-wrap gap-2">
                  {ref.status === "Sent" && (
                    <>
                      <Button size="sm" onClick={() => updateReferralStatus(ref.id, "Accepted")}>
                        Accept Referral
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => updateReferralStatus(ref.id, "Declined")}>
                        Decline
                      </Button>
                    </>
                  )}
                  {ref.status === "Accepted" && (
                    <Button size="sm" onClick={() => updateReferralStatus(ref.id, "Appointment Scheduled")}>
                      Schedule Appointment
                    </Button>
                  )}
                  {ref.status === "Appointment Scheduled" && (
                    <Button size="sm" onClick={() => updateReferralStatus(ref.id, "Completed")}>
                      Mark Completed
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => setNotesModal(ref)}>
                    <FileText className="w-3.5 h-3.5" /> Review Notes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Discharge Readiness */}
        {discharge && (
          <div className="lg:col-span-5 space-y-5">
            <GlassCard strong className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-on-surface">Discharge Readiness</h2>
                  <p className="text-xs text-on-surface-variant">{discharge.patientName} · {discharge.room}</p>
                </div>
                <Badge tone="secondary">{readyPct}% Ready</Badge>
              </div>

              <div className="space-y-2.5">
                {discharge.tasks.map((t) => (
                  <label
                    key={t.id}
                    className="flex items-start gap-3 rounded-2xl bg-surface-container/75 p-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => toggleDischargeTask(t.id)}
                      className="mt-1 rounded border-outline-variant text-primary"
                    />
                    <div>
                      <p className="text-xs font-semibold text-on-surface">{t.title}</p>
                      <p className="text-[11px] text-on-surface-variant">{t.detail}</p>
                    </div>
                  </label>
                ))}
              </div>
            </GlassCard>

            <GlassCard strong className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-on-surface inline-flex items-center gap-2">
                  <Pill className="w-4 h-4 text-primary" /> Pharmacy Prescriptions
                </span>
                <Badge tone="primary">3 Meds Queued</Badge>
              </div>
              <p className="text-xs text-on-surface-variant">
                Clopidogrel 75mg, Atorvastatin 40mg, Metoprolol 25mg → CarePlus Pharmacy
              </p>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() =>
                  showToast({
                    type: "success",
                    title: "Pharmacy Prescriptions Synced (Demo)",
                    description: "CarePlus Pharmacy received discharge Rx list.",
                  })
                }
              >
                <RefreshCw className="w-3.5 h-3.5" /> Sync Pharmacy Prescriptions
              </Button>
            </GlassCard>

            <GlassCard strong className="space-y-3">
              <p className="text-sm font-semibold text-on-surface inline-flex items-center gap-2">
                <CalendarClock className="w-4 h-4 text-primary" /> Schedule Follow-up Care
              </p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  aria-label="Follow-up date"
                  value={discharge.followUpDate}
                  onChange={(e) => setDischarge({ ...discharge, followUpDate: e.target.value })}
                  className="rounded-xl bg-surface-low border border-outline-variant/45 px-3 py-2 text-xs text-on-surface"
                />
                <select
                  aria-label="Follow-up slot"
                  value={discharge.followUpSlot}
                  onChange={(e) => setDischarge({ ...discharge, followUpSlot: e.target.value })}
                  className="rounded-xl bg-surface-low border border-outline-variant/45 px-3 py-2 text-xs text-on-surface"
                >
                  <option>09:30 AM</option>
                  <option>10:30 AM</option>
                  <option>02:00 PM</option>
                </select>
              </div>
              <Button
                className="w-full"
                onClick={() =>
                  showToast({
                    type: "success",
                    title: "Post-Discharge Follow-Up Scheduled (Demo)",
                    description: `${discharge.patientName} booked for ${discharge.followUpDate} at ${discharge.followUpSlot}.`,
                  })
                }
              >
                <CheckCircle2 className="w-4 h-4" /> Confirm Follow-up Care
              </Button>
            </GlassCard>
          </div>
        )}
      </div>

      <Modal
        open={Boolean(notesModal)}
        onClose={() => setNotesModal(null)}
        title={`Referral Notes · ${notesModal?.patientName ?? ""}`}
        subtitle={notesModal?.fromClinician}
      >
        {notesModal && (
          <div className="space-y-4 text-sm">
            <p className="text-on-surface-variant leading-relaxed">{notesModal.summary}</p>
            <div className="rounded-2xl bg-surface-container/75 p-3.5 text-xs text-on-surface-variant">
              Minimum necessary clinical snapshot shared under patient consent.
            </div>
            <div className="flex justify-end">
              <Button variant="secondary" onClick={() => setNotesModal(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

