"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CareBridgeLogo } from "@/components/ui/CareBridgeLogo";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Bot,
  Building2,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  GitMerge,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Landmark,
  Languages,
  Lock,
  Pill,
  QrCode,
  Radar,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";

const ECOSYSTEM_NODES = [
  {
    id: "patients",
    title: "Patients",
    subtitle: "Guided discovery & clarity",
    detail: "Search verified hospitals, carry an opaque Health Passport QR, review extracted documents, and track post-discharge recovery.",
    href: "/patient",
    icon: Users,
    tone: "bg-primary-fixed text-primary",
  },
  {
    id: "hospitals",
    title: "Hospitals",
    subtitle: "Live bed & ICU routing",
    detail: "Publish ward & ICU occupancy, manage OPD queues, acknowledge SOS beacons, and coordinate closed-loop referrals.",
    href: "/hospital",
    icon: Hospital,
    tone: "bg-secondary-fixed text-secondary",
  },
  {
    id: "core",
    title: "CareBridge Core",
    subtitle: "Unified Health Continuum",
    detail: "Consent-first clinical choreography synchronizing every stakeholder without locking data inside isolated portals.",
    href: "/register",
    icon: HeartPulse,
    tone: "bg-primary text-on-primary",
    featured: true,
  },
  {
    id: "pharmacies",
    title: "Pharmacies",
    subtitle: "Seamless prescription sync",
    detail: "Respond to patient medicine availability checks, update dispensary stock honestly, and confirm pickup windows.",
    href: "/pharmacy",
    icon: Pill,
    tone: "bg-tertiary-fixed text-tertiary",
  },
  {
    id: "chw",
    title: "Caregivers & CHWs",
    subtitle: "Community & home support",
    detail: "Granular revocable caregiver permissions paired with assignment-scoped community health worker home visits.",
    href: "/chw",
    icon: HeartHandshake,
    tone: "bg-primary-fixed text-primary",
  },
];

const CAPABILITY_GROUPS = [
  {
    group: "01 · Care Access & Emergency",
    subtitle: "Reach the right hospital, bed, doctor, or emergency desk without guesswork.",
    items: [
      { title: "Smart Affordable Healthcare Finder", href: "/patient/hospitals", icon: Building2, desc: "Compare hospitals by specialty, affordability tier & accepted schemes." },
      { title: "Bed & ICU Availability Exchange", href: "/patient/beds", icon: BedDouble, desc: "General, ICU, and ventilator counts with source & freshness labels." },
      { title: "OPD Appointment & Queue Management", href: "/patient/appointments", icon: CalendarClock, desc: "Discover specialists, reserve slots, and monitor live token queues." },
      { title: "Hospital Emergency SOS", href: "/patient/sos", icon: ShieldAlert, desc: "Explicit confirmation alerts to your hospital with live status lifecycle." },
      { title: "Closed-Loop Referral Tracking", href: "/hospital/referrals", icon: GitMerge, desc: "Track sent, accepted, scheduled, and completed handoffs cleanly." },
    ],
  },
  {
    group: "02 · Patient Identity & Intelligence",
    subtitle: "Carry a portable, consent-controlled record where you confirm every insight.",
    items: [
      { title: "Patient Health Passport", href: "/patient/health-passport", icon: ShieldCheck, desc: "Conditions, allergies, medications & emergency contacts controlled by you." },
      { title: "Emergency QR (Opaque Token)", href: "/patient/health-passport", icon: QrCode, desc: "Revocable opaque token—never embeds raw medical data in the QR." },
      { title: "AI Document Understanding", href: "/patient/documents", icon: FileSearch, desc: "Extracts candidate clinical fields for explicit patient review & approval." },
      { title: "Prescription Lifecycle Intelligence", href: "/patient/prescriptions", icon: Pill, desc: "Clear dosage instructions, schedules, and refill tracking without altering doses." },
    ],
  },
  {
    group: "03 · Continuity, Recovery & Community",
    subtitle: "Stay supported after discharge with caregivers and community health workers.",
    items: [
      { title: "Care Continuity Engine", href: "/patient/care", icon: Activity, desc: "Chronological clinical timeline across consults, labs, pharmacy & home." },
      { title: "CareGap Radar", href: "/patient/care", icon: Radar, desc: "Transparent rule-based reminders for overdue checkups & pending reviews." },
      { title: "Post-Discharge Recovery Journey", href: "/patient/care", icon: CheckCircle2, desc: "Structured recovery milestones and daily check-in tasks." },
      { title: "Caregiver Circle", href: "/patient/caregivers", icon: Users, desc: "Invite family with granular toggle permissions, expiry & instant revocation." },
      { title: "Community Health Worker Dashboard", href: "/chw", icon: HeartHandshake, desc: "Assignment-limited home visit queues, protocols & specialist escalation." },
    ],
  },
  {
    group: "04 · Medicines, Schemes & Language",
    subtitle: "Find affordable medicines, verify coverage schemes, and understand every word.",
    items: [
      { title: "Medicine Finder & Pharmacy Discovery", href: "/patient/medicines", icon: Pill, desc: "Search generic or brand formulations with pharmacy-reported stock & pricing." },
      { title: "Medicine Availability Requests", href: "/patient/medicines", icon: CheckCircle2, desc: "Ask pharmacies to confirm availability before traveling." },
      { title: "Government Healthcare Scheme Navigator", href: "/patient/schemes", icon: Landmark, desc: "Explore AB-PMJAY, PMBJP, JSSK & Senior eligibility criteria & documents." },
      { title: "Multilingual Health Assistant", href: "/patient/assistant", icon: Bot, desc: "Plain-language navigation grounded in your approved discharge plan." },
      { title: "Medical Communication Translator", href: "/patient/assistant", icon: Languages, desc: "Translate notes while preserving source text and flagging uncertainty." },
    ],
  },
];

export function LandingSections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState(ECOSYSTEM_NODES[2]);
  const [previewTab, setPreviewTab] = useState<"patient" | "hospital" | "pharmacy">("patient");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-block").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* SECTION 3 — PROBLEM -> SOLUTION & CONNECTED ECOSYSTEM */}
      <section id="approach" className="w-full bg-surface/65 py-24 md:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="reveal-block text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-fixed text-secondary text-xs font-semibold mb-4">
              Connected Ecosystem
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-on-surface mb-4">
              One journey. Connected care.
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant">
              CareBridge synchronizes patients, clinicians, pharmacies, caregivers, and community health workers around a shared, consent-controlled understanding of health.
            </p>
          </div>

          <div className="reveal-block glass-panel rounded-3xl p-6 md:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
              {ECOSYSTEM_NODES.map((node) => {
                const Icon = node.icon;
                const isSelected = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={`text-left rounded-2xl p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between border ${
                      node.featured
                        ? "bg-primary text-on-primary border-primary shadow-xl"
                        : isSelected
                        ? "bg-surface-lowest dark:bg-surface-high border-primary shadow-md"
                        : "bg-surface-lowest/75 dark:bg-surface-container border-outline-variant/30 hover:-translate-y-0.5"
                    }`}
                  >
                    <div>
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${
                          node.featured ? "bg-white/15 text-white" : node.tone
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className={`font-editorial text-lg font-semibold mb-1 ${node.featured ? "text-white" : "text-on-surface"}`}>
                        {node.title}
                      </h3>
                      <p className={`text-xs ${node.featured ? "text-white/80" : "text-on-surface-variant"}`}>
                        {node.subtitle}
                      </p>
                    </div>
                    <span className={`mt-4 text-[11px] font-semibold inline-flex items-center gap-1 ${node.featured ? "text-white" : "text-primary"}`}>
                      Inspect role <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl bg-surface-container/70 dark:bg-surface-container p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-outline-variant/25">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  Selected Stakeholder · {selectedNode.title}
                </p>
                <p className="text-sm text-on-surface">{selectedNode.detail}</p>
              </div>
              <Link
                href={selectedNode.href}
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold hover:bg-primary-container transition-colors"
              >
                Open {selectedNode.title} Portal
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — STITCH ASYMMETRIC FEATURE SPOTLIGHTS */}
      <section id="platform" className="w-full bg-surface-low/65 py-24 md:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* Spotlight 1 (7/5 Asymmetric) */}
          <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-xl glass-panel p-2">
              <img
                src="/images/stitch/carebridge_landing_page/img-2.jpg"
                alt="City healthcare network with glowing sky-blue hospital pins"
                className="w-full h-[320px] sm:h-[420px] object-cover rounded-2xl"
              />
              <div className="absolute top-6 left-6 glass-panel-strong rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                <span className="text-xs font-semibold text-on-surface">14 ICU Beds Available Nearby (Demo)</span>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                01 / Hospital Finder &amp; Bed Availability
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-on-surface">
                Real-time hospital &amp; ICU visibility when every minute counts.
              </h3>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Locate specialists, emergency units, and provider-reported ICU, general, and ventilator capacity with transparent freshness timestamps.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/patient/hospitals"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold hover:bg-primary-container transition-colors"
                >
                  Open Hospital Finder <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/patient/beds"
                  className="inline-flex items-center gap-2 rounded-full glass-panel px-5 py-2.5 text-sm font-semibold text-on-surface hover:border-primary/40"
                >
                  View Beds
                </Link>
              </div>
            </div>
          </div>

          {/* Spotlight 2 (5/7 Asymmetric Reversed) */}
          <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-tertiary">
                02 / Health Passport &amp; Care Continuity
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-on-surface">
                Your complete clinical story, carried effortlessly.
              </h3>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Allergies, medications, confirmed lab extractions, and an opaque revocable Emergency QR stay under your control across every handoff.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/patient/health-passport"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold hover:bg-primary-container transition-colors"
                >
                  Inspect Health Passport <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/patient/care"
                  className="inline-flex items-center gap-2 rounded-full glass-panel px-5 py-2.5 text-sm font-semibold text-on-surface"
                >
                  Care Timeline
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 relative rounded-3xl overflow-hidden shadow-xl glass-panel p-2">
              <img
                src="/images/stitch/carebridge_landing_page/img-3.jpg"
                alt="Frosted-glass digital health passport card floating in sunlit clinical space"
                className="w-full h-[320px] sm:h-[420px] object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Spotlight 3 */}
          <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-xl glass-panel p-2">
              <img
                src="/images/stitch/carebridge_landing_page/img-4.jpg"
                alt="Luminous 3D glassmorphic sphere representing the CareBridge AI Health Assistant"
                className="w-full h-[320px] sm:h-[400px] object-cover rounded-2xl"
              />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                03 / Multilingual Assistant &amp; Translator
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-on-surface">
                Calm, plain-language guidance between visits.
              </h3>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Understand discharge summaries in your preferred language, translate clinician messages while preserving original source text, and never miss a follow-up.
              </p>
              <Link
                href="/patient/assistant"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold hover:bg-primary-container transition-colors"
              >
                Try Health Assistant <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — ALL 19 CAPABILITIES BY CLINICAL DOMAIN */}
      <section id="features" className="w-full bg-surface/65 py-24 md:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="reveal-block max-w-3xl mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-fixed text-primary text-xs font-semibold mb-3">
              Complete Platform Architecture · 19 Capabilities
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-on-surface mb-4">
              Every stage of care, thoughtfully orchestrated.
            </h2>
            <p className="text-base text-on-surface-variant">
              Click any capability below to explore its interactive CareBridge screen.
            </p>
          </div>

          <div className="space-y-10">
            {CAPABILITY_GROUPS.map((group) => (
              <div key={group.group} className="reveal-block glass-panel rounded-3xl p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-5 mb-6 border-b border-outline-variant/30">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{group.group}</p>
                    <p className="text-sm text-on-surface-variant mt-1">{group.subtitle}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.items.map((cap) => {
                    const Icon = cap.icon;
                    return (
                      <Link
                        key={cap.title}
                        href={cap.href}
                        className="group rounded-2xl p-4 bg-surface-lowest/75 dark:bg-surface-container border border-outline-variant/25 hover:border-primary/45 hover:-translate-y-0.5 transition-all duration-200 flex items-start gap-3.5"
                      >
                        <span className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                          <Icon className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                            {cap.title}
                          </h3>
                          <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                            {cap.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — INTERACTIVE PRODUCT PREVIEW */}
      <section id="experience" className="w-full bg-surface-low/65 py-24 md:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="reveal-block text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Product Experience</span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-on-surface mt-2 mb-4">
              Designed for clarity under pressure.
            </h2>
            <p className="text-base text-on-surface-variant mb-6">
              Switch views below to preview our patient, hospital operations, and pharmacy workspaces.
            </p>
            <div className="inline-flex p-1.5 rounded-full glass-panel gap-1">
              {(
                [
                  { id: "patient", label: "Patient Sanctuary" },
                  { id: "hospital", label: "Hospital Operations" },
                  { id: "pharmacy", label: "Pharmacy Dispensary" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPreviewTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    previewTab === tab.id
                      ? "bg-primary text-on-primary shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reveal-block glass-panel rounded-3xl p-5 md:p-8">
            {previewTab === "patient" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
                      <HeartPulse className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-editorial text-lg font-semibold text-on-surface">Recovery &amp; Vitals Overview</p>
                      <p className="text-xs text-on-surface-variant">Demo Telemetry · Synced with St. Jude Cardiology</p>
                    </div>
                  </div>
                  <Link href="/patient" className="rounded-full bg-primary text-on-primary px-4 py-2 text-xs font-semibold">
                    Open Patient Portal →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Resting Heart Rate</span>
                    <p className="font-editorial text-3xl font-semibold text-on-surface mt-2">
                      68 <span className="text-sm font-normal text-on-surface-variant">bpm</span>
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs text-secondary mt-2">
                      <TrendingUp className="w-3.5 h-3.5" /> Within target range
                    </span>
                  </div>
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Next Follow-Up</span>
                    <p className="font-editorial text-3xl font-semibold text-on-surface mt-2">Thu, 10:30 AM</p>
                    <span className="inline-flex items-center gap-1 text-xs text-primary mt-2">
                      <Video className="w-3.5 h-3.5" /> Dr. Elena Vance
                    </span>
                  </div>
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Medication Schedule</span>
                    <p className="font-editorial text-3xl font-semibold text-on-surface mt-2">98%</p>
                    <span className="inline-flex items-center gap-1 text-xs text-tertiary mt-2">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 29 of 30 doses logged
                    </span>
                  </div>
                </div>
              </div>
            )}

            {previewTab === "hospital" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant/30">
                  <div>
                    <p className="font-editorial text-lg font-semibold text-on-surface">Hospital Operations &amp; Bed Telemetry</p>
                    <p className="text-xs text-on-surface-variant">Demo Command View · St. Jude Heart Institute</p>
                  </div>
                  <Link href="/hospital" className="rounded-full bg-primary text-on-primary px-4 py-2 text-xs font-semibold">
                    Open Hospital Portal →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Cardiac ICU Available</span>
                    <p className="font-editorial text-3xl font-semibold text-on-surface mt-2">14 / 40</p>
                    <span className="text-xs text-secondary mt-2 block">Optimal ward turnover · 24 mins</span>
                  </div>
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Active SOS Queue</span>
                    <p className="font-editorial text-3xl font-semibold text-error mt-2">2 Incoming</p>
                    <span className="text-xs text-on-surface-variant mt-2 block">Trauma Bay 2 staged &amp; ready</span>
                  </div>
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Discharge Readiness</span>
                    <p className="font-editorial text-3xl font-semibold text-on-surface mt-2">75%</p>
                    <span className="text-xs text-primary mt-2 block">Pharmacy Rx pre-synced</span>
                  </div>
                </div>
              </div>
            )}

            {previewTab === "pharmacy" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant/30">
                  <div>
                    <p className="font-editorial text-lg font-semibold text-on-surface">Pharmacy Stock &amp; Availability Requests</p>
                    <p className="text-xs text-on-surface-variant">Provider-Reported Inventory (Demo) · CarePlus Pharmacy</p>
                  </div>
                  <Link href="/pharmacy" className="rounded-full bg-primary text-on-primary px-4 py-2 text-xs font-semibold">
                    Open Pharmacy Portal →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Active Formulations</span>
                    <p className="font-editorial text-3xl font-semibold text-on-surface mt-2">1,248 SKUs</p>
                    <span className="text-xs text-secondary mt-2 block">Generic &amp; brand pricing visible</span>
                  </div>
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Availability Checks</span>
                    <p className="font-editorial text-3xl font-semibold text-primary mt-2">3 Pending</p>
                    <span className="text-xs text-on-surface-variant mt-2 block">Explicit confirmation before pickup</span>
                  </div>
                  <div className="rounded-2xl bg-surface-container/75 p-5">
                    <span className="text-xs text-on-surface-variant">Low-Stock Alerts</span>
                    <p className="font-editorial text-3xl font-semibold text-error mt-2">3 Items</p>
                    <span className="text-xs text-on-surface-variant mt-2 block">Apixaban 5mg · Lisinopril 10mg</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 7 — IMPACT & PRIVACY / TRUST */}
      <section className="w-full bg-surface/65 py-24 md:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Projected Care Coordination Impact
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-on-surface">
                Faster access. Fewer readmissions.
              </h2>
              <p className="text-base text-on-surface-variant">
                When patients, hospitals, pharmacies, and community workers share one clear picture, critical time is saved at every transition.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="glass-panel rounded-3xl p-6">
                <p className="font-editorial text-4xl font-semibold text-primary">42%</p>
                <p className="text-xs text-on-surface-variant mt-2">Faster emergency bed &amp; specialist routing (Target benchmark)</p>
              </div>
              <div className="glass-panel rounded-3xl p-6">
                <p className="font-editorial text-4xl font-semibold text-secondary">31%</p>
                <p className="text-xs text-on-surface-variant mt-2">Reduction in preventable 30-day care gaps</p>
              </div>
              <div className="glass-panel rounded-3xl p-6">
                <p className="font-editorial text-4xl font-semibold text-tertiary">4.9/5</p>
                <p className="text-xs text-on-surface-variant mt-2">Clarity rating across patient &amp; caregiver journeys</p>
              </div>
            </div>
          </div>

          {/* Privacy & Trust Guardrails */}
          <div className="reveal-block glass-panel rounded-3xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-on-surface">Opaque Revocable Emergency QR</h3>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  QR codes store only an opaque revocable token—never raw medical records or sensitive patient identifiers.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-2xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-on-surface">Patient-Reviewed AI Extractions</h3>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Extracted document fields remain labeled unverified until explicitly reviewed and confirmed by the patient.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-2xl bg-tertiary-fixed text-tertiary flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-on-surface">Granular Consent &amp; Truthful Labels</h3>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Every bed count and stock number surfaces its source and timestamp; Caregiver permissions can be revoked anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — CLOSING CTA & FOOTER */}
      <section
        id="closing"
        className="w-full py-24 md:py-32 px-5 sm:px-8 text-center"
        style={{
          background:
            "linear-gradient(180deg, var(--cb-surface-low) 0%, var(--cb-surface-high) 60%, var(--cb-surface-dim) 100%)",
        }}
      >
        <div className="reveal-block max-w-4xl mx-auto">
          <h2 className="font-editorial text-4xl sm:text-6xl font-semibold tracking-tight text-on-surface mb-5">
            Care doesn&apos;t end at the hospital.
          </h2>
          <p className="text-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
            Choose your CareBridge role to explore live patient, hospital, pharmacy, or community health workflows.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 text-sm font-semibold shadow-xl hover:bg-primary-container transition-all active:scale-95"
            >
              Get Started with CareBridge
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/patient"
              className="inline-flex items-center gap-2 rounded-full glass-panel px-7 py-3.5 text-sm font-semibold text-on-surface hover:border-primary/40"
            >
              Launch Demo Patient Portal
            </Link>
          </div>
        </div>
      </section>

      <footer className="w-full bg-surface-low border-t border-outline-variant/30 py-8 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <div className="flex items-center gap-2.5">
            <CareBridgeLogo heightClass="h-7" />
            <span>· Connected Healthcare &amp; Care Continuity</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/patient" className="hover:text-primary">Patient Portal</Link>
            <Link href="/hospital" className="hover:text-primary">Hospital Portal</Link>
            <Link href="/pharmacy" className="hover:text-primary">Pharmacy Portal</Link>
            <Link href="/chw" className="hover:text-primary">CHW Portal</Link>
            <Link href="/login" className="hover:text-primary">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

