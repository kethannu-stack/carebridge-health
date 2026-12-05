"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, HeartHandshake, Info, Pill, User } from "lucide-react";
import { PublicNav } from "@/components/layout/PublicNav";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

const ROLES = [
  {
    id: "patient",
    title: "Patient or Family Member",
    desc: "Find hospitals & beds, manage Health Passport, book OPD slots, and coordinate caregivers.",
    href: "/patient",
    icon: User,
    privileged: false,
  },
  {
    id: "hospital",
    title: "Hospital Staff / Clinician",
    desc: "Manage ward & ICU beds, OPD schedules, emergency SOS alerts, and referrals.",
    href: "/hospital",
    icon: Building2,
    privileged: true,
  },
  {
    id: "pharmacy",
    title: "Pharmacy Partner",
    desc: "Update dispensary medicine stock & pricing and confirm availability requests.",
    href: "/pharmacy",
    icon: Pill,
    privileged: true,
  },
  {
    id: "chw",
    title: "Community Health Worker",
    desc: "Manage assigned household visits, maternal/chronic checklists, and tele-escalations.",
    href: "/chw",
    icon: HeartHandshake,
    privileged: true,
  },
] as const;

export default function RegisterPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [role, setRole] = useState<string>("patient");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [consentChecked, setConsentChecked] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const selectedMeta = ROLES.find((r) => r.id === role) ?? ROLES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = "Full name is required.";
    if (!email.trim() || !email.includes("@")) errs.email = "Valid email address is required.";
    if (password.length < 8) errs.password = "Use at least 8 characters.";
    if (!consentChecked) errs.consent = "Please accept privacy terms to continue.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    setSubmitting(false);

    showToast({
      type: "success",
      title: `Demo registration prepared for ${selectedMeta.title}`,
      description: selectedMeta.privileged
        ? "In production, staff roles require organization verification; opening demo portal."
        : "Opening your Patient Sanctuary.",
    });
    router.push(selectedMeta.href);
  };

  return (
    <div className="min-h-screen portal-canvas-bg">
      <PublicNav />
      <main className="pt-28 pb-16 px-5 sm:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary-fixed text-secondary px-3.5 py-1 text-xs font-semibold mb-3">
            Get Started with CareBridge
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Choose your CareBridge role.
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant mt-3">
            Select how you participate in the healthcare continuum. You can switch demo portals anytime during preview.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            {ROLES.map((item) => {
              const Icon = item.icon;
              const active = role === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRole(item.id)}
                  className={`w-full text-left rounded-3xl p-4 border transition-all cursor-pointer ${
                    active
                      ? "glass-panel-strong border-primary shadow-md"
                      : "glass-panel border-outline-variant/30 hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                        active ? "bg-primary text-on-primary" : "bg-primary-fixed text-primary"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-on-surface">{item.title}</p>
                        {item.privileged && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-tertiary-fixed text-tertiary">
                            Verified Org
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1">{item.desc}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <GlassCard strong>
              <h2 className="font-editorial text-xl font-semibold text-on-surface mb-1">
                Create {selectedMeta.title} Profile
              </h2>
              <p className="text-xs text-on-surface-variant mb-5">
                All fields are validated locally for this frontend demo.
              </p>

              {selectedMeta.privileged && (
                <div className="mb-4 rounded-2xl bg-tertiary-fixed/50 border border-tertiary/20 p-3.5 flex items-start gap-2.5 text-xs text-on-surface">
                  <Info className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                  <span>
                    Security notice: Public self-registration never auto-grants privileged hospital, pharmacy, or CHW permissions in production. Submitting here opens a sandboxed demo preview.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-name" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Maya Lin"
                      className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                    {errors.fullName && <p className="text-xs text-error mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      Mobile Number (Optional)
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (415) 555-0190"
                      className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maya.lin@example.com"
                    className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                  {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="reg-password" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                    Password (min 8 chars) *
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                  {errors.password && <p className="text-xs text-error mt-1">{errors.password}</p>}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <span>
                    I understand CareBridge uses consent-first data sharing and does not provide automated medical diagnoses.
                  </span>
                </label>
                {errors.consent && <p className="text-xs text-error">{errors.consent}</p>}

                <Button type="submit" loading={submitting} className="w-full" size="lg">
                  Continue to {selectedMeta.title}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>

              <p className="text-xs text-center text-on-surface-variant mt-5">
                Already have an account?{" "}
                <Link href="/login" className="text-primary font-semibold hover:underline">
                  Sign in here
                </Link>
              </p>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
}

