"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, HeartHandshake, Pill, ShieldCheck, User } from "lucide-react";
import { PublicNav } from "@/components/layout/PublicNav";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { CareBridgeLogo } from "@/components/ui/CareBridgeLogo";
import { useToast } from "@/components/ui/ToastProvider";

const ROLE_DESTINATIONS = [
  { id: "patient", label: "Patient", href: "/patient", icon: User, desc: "Health Passport, Beds, OPD, SOS" },
  { id: "hospital", label: "Hospital Staff", href: "/hospital", icon: Building2, desc: "Wards, Beds, SOS, Referrals" },
  { id: "pharmacy", label: "Pharmacy", href: "/pharmacy", icon: Pill, desc: "Stock, Pricing & Requests" },
  { id: "chw", label: "CHW", href: "/chw", icon: HeartHandshake, desc: "Home Visits & Follow-ups" },
] as const;

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState("maya.lin@carebridge.demo");
  const [password, setPassword] = useState("CareBridge2025!");
  const [selectedRole, setSelectedRole] = useState<string>("patient");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 450));
    setSubmitting(false);

    const dest = ROLE_DESTINATIONS.find((r) => r.id === selectedRole) ?? ROLE_DESTINATIONS[0];
    showToast({
      type: "success",
      title: `Signed in to ${dest.label} Demo Workspace`,
      description: "Backend auth pending Supabase connection from Laptop 2.",
    });
    router.push(dest.href);
  };

  return (
    <div className="min-h-screen portal-canvas-bg">
      <PublicNav />
      <main className="pt-28 pb-16 px-5 sm:px-8 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-fixed text-primary px-3.5 py-1 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            CareBridge Secure Access (Demo Mode)
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Welcome back to your care sanctuary.
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Sign in to view your Health Passport, hospital bed availability, upcoming OPD appointments, or clinical team portal.
          </p>
          <div className="glass-panel rounded-3xl p-4 flex items-center gap-4">
            <img
              src="/images/stitch/carebridge_landing_page/img-0.jpg"
              alt="CareBridge 3D heart emblem"
              className="w-20 h-20 rounded-2xl object-cover shrink-0"
            />
            <div>
              <p className="text-sm font-semibold text-on-surface">Role-Scoped Access Control</p>
              <p className="text-xs text-on-surface-variant mt-1">
                Patient, hospital, pharmacy, and community worker views enforce least-privilege consent boundaries.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <GlassCard strong>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-on-surface">Sign In</h2>
                <p className="text-xs text-on-surface-variant">Select a demo workspace or enter credentials</p>
              </div>
              <CareBridgeLogo heightClass="h-7" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-2">
                  Workspace Role (Demo Preview)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ROLE_DESTINATIONS.map((role) => {
                    const Icon = role.icon;
                    const active = selectedRole === role.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setSelectedRole(role.id)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? "border-primary bg-primary-fixed/60 text-on-surface shadow-sm"
                            : "border-outline-variant/35 bg-surface-container/40 text-on-surface-variant hover:border-primary/40"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${active ? "text-primary" : ""}`} />
                          <span className="text-xs font-semibold text-on-surface">{role.label}</span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant mt-1">{role.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="login-email" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="••••••••"
                />
                {errors.password && <p className="text-xs text-error mt-1">{errors.password}</p>}
              </div>

              <Button type="submit" loading={submitting} className="w-full" size="lg">
                Continue to Workspace
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>

            <p className="text-xs text-center text-on-surface-variant mt-5">
              New to CareBridge?{" "}
              <Link href="/register" className="text-primary font-semibold hover:underline">
                Create an account &amp; choose role
              </Link>
            </p>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}

