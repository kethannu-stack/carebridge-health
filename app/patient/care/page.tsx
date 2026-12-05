"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowRight, CalendarClock, CheckCircle2, Download, MessageSquare, Radar } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { CareGapItem, CareTimelineEvent } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function CareContinuityPage() {
  const { showToast } = useToast();
  const [events, setEvents] = useState<CareTimelineEvent[]>([]);
  const [gaps, setGaps] = useState<CareGapItem[]>([]);

  useEffect(() => {
    careBridgeApi.getCareTimeline().then((res) => setEvents(res.data));
    careBridgeApi.getCareGaps().then((res) => setGaps(res.data));
  }, []);

  const toggleGap = (id: string) => {
    setGaps((prev) =>
      prev.map((g) => (g.id === id ? { ...g, resolved: !g.resolved, severity: !g.resolved ? "On Track" : "Due Soon" } : g))
    );
    showToast({ type: "success", title: "Recovery task status updated (Demo)" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Patient Journey · MRN #CB-84920 · Post-Op Day 6
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Care Continuity &amp; CareGap Radar
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 max-w-2xl">
            Unified post-operative recovery timeline synchronizing acute cardiac care, pharmacy fulfillment, rule-based CareGap reminders, and home telemetry.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              showToast({
                type: "info",
                title: "Care Summary Exported (Demo)",
                description: "Prepared chronological patient summary JSON/PDF preview.",
              })
            }
          >
            <Download className="w-4 h-4" />
            Download Care Summary
          </Button>
          <Link
            href="/patient/assistant"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2 text-xs font-semibold shadow-md hover:bg-primary-container"
          >
            <MessageSquare className="w-4 h-4" />
            Ask Care Assistant
          </Link>
        </div>
      </div>

      {/* 5-Phase Recovery Journey Stepper matching Stitch Care Continuity */}
      <GlassCard strong>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-on-surface">Recovery Journey</h2>
            <p className="text-xs text-on-surface-variant">5-phase clinical continuity pathway · Updated today at 08:45 AM</p>
          </div>
          <Badge tone="secondary">Phase 4 of 5 Active</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { phase: "Completed", title: "Acute Care", sub: "Valve Replacement", tone: "bg-primary text-on-primary" },
            { phase: "Completed", title: "Cardiology Consult", sub: "Echo & Rhythm Clear", tone: "bg-primary text-on-primary" },
            { phase: "Completed", title: "Discharge & Rx Sync", sub: "Meds Verified", tone: "bg-primary text-on-primary" },
            { phase: "In Progress", title: "Home Telemetry", sub: "Live Vitals Active", tone: "bg-secondary text-white" },
            { phase: "Scheduled", title: "14-Day Follow-Up", sub: "May 28 · 10:30 AM", tone: "bg-surface-container text-on-surface-variant" },
          ].map((step, i) => (
            <div key={step.title} className="rounded-2xl bg-surface-container/65 p-3.5 border border-outline-variant/25">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center ${step.tone}`}>
                  {step.phase === "Completed" ? "✓" : i + 1}
                </span>
                <span className="text-[11px] font-semibold text-primary">{step.phase}</span>
              </div>
              <p className="text-sm font-semibold text-on-surface">{step.title}</p>
              <p className="text-xs text-on-surface-variant">{step.sub}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chronological Timeline */}
        <div className="lg:col-span-8 space-y-4">
          {events.map((ev) => (
            <GlassCard key={ev.id} strong>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <Badge tone={ev.status === "In Progress" ? "secondary" : ev.status === "Completed" ? "primary" : "neutral"}>
                    {ev.status}
                  </Badge>
                  <span className="text-xs text-on-surface-variant">{ev.date}</span>
                </div>
                <span className="text-xs font-medium text-primary">{ev.clinician}</span>
              </div>
              <h3 className="font-editorial text-xl font-semibold text-on-surface mb-1">{ev.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{ev.summary}</p>

              {ev.metrics && (
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {ev.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl bg-surface-container/75 p-3">
                      <p className="text-[11px] text-on-surface-variant">{m.label}</p>
                      <p className="font-editorial text-lg font-semibold text-on-surface">{m.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {ev.pills && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {ev.pills.map((p) => (
                    <Badge key={p} tone="neutral">{p}</Badge>
                  ))}
                </div>
              )}
            </GlassCard>
          ))}
        </div>

        {/* Right Sidebar: CareGap Radar & Adherence */}
        <div className="lg:col-span-4 space-y-5">
          <GlassCard strong>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-editorial text-lg font-semibold text-on-surface inline-flex items-center gap-2">
                <Radar className="w-4 h-4 text-tertiary" />
                CareGap Radar
              </h2>
              <Badge tone="tertiary">Rule-Based</Badge>
            </div>
            <p className="text-[11px] text-on-surface-variant mb-4">
              Transparent rule-based reminders from recorded events—not clinical risk prediction.
            </p>
            <div className="space-y-3">
              {gaps.map((gap) => (
                <div key={gap.id} className="rounded-2xl bg-surface-container/75 p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-on-surface">{gap.title}</p>
                    <Badge tone={gap.resolved ? "secondary" : gap.severity === "Overdue" ? "error" : "primary"}>
                      {gap.resolved ? "Done" : gap.severity}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-on-surface-variant">{gap.ruleReason}</p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => toggleGap(gap.id)}
                      className="text-[11px] font-semibold text-primary hover:underline cursor-pointer inline-flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {gap.resolved ? "Reopen Task" : "Mark Complete"}
                    </button>
                    <Link href={gap.actionRoute} className="text-[11px] font-medium text-on-surface-variant hover:text-primary inline-flex items-center gap-1">
                      Open <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard strong className="space-y-3">
            <h3 className="font-editorial text-lg font-semibold text-on-surface inline-flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Recovery Adherence
            </h3>
            <div className="rounded-2xl bg-surface-container/75 p-4">
              <p className="text-xs text-on-surface-variant">Medication Schedule (Demo)</p>
              <p className="font-editorial text-3xl font-semibold text-primary mt-1">98%</p>
              <p className="text-xs text-on-surface-variant">29 of 30 doses logged on time</p>
            </div>
            <div className="rounded-2xl bg-surface-container/75 p-4">
              <p className="text-xs text-on-surface-variant">Daily Vitals Streak</p>
              <p className="font-editorial text-3xl font-semibold text-secondary mt-1">12 Days</p>
              <p className="text-xs text-on-surface-variant inline-flex items-center gap-1 mt-1">
                <CalendarClock className="w-3.5 h-3.5" /> Morning BP &amp; ECG synced
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

