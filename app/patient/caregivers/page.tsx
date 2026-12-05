"use client";

import React, { useEffect, useState } from "react";
import { Ban, Bell, ShieldAlert, UserPlus } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { CaregiverMember } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

const PERMISSION_LABELS: {
  key: keyof CaregiverMember["permissions"];
  label: string;
}[] = [
  { key: "viewVitals", label: "View Vitals" },
  { key: "receiveSos", label: "Receive SOS Alerts" },
  { key: "manageAppointments", label: "Manage Appointments" },
  { key: "viewMedications", label: "View Medications" },
];

export default function CaregiverCirclePage() {
  const { showToast } = useToast();
  const [members, setMembers] = useState<CaregiverMember[]>([]);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteRelation, setInviteRelation] = useState("Family Member");
  const [inviteExpiry, setInviteExpiry] = useState("90 days");

  useEffect(() => {
    careBridgeApi.getCaregivers().then((res) => setMembers(res.data));
  }, []);

  const togglePermission = (memberId: string, perm: keyof CaregiverMember["permissions"]) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? { ...m, permissions: { ...m.permissions, [perm]: !m.permissions[perm] } }
          : m
      )
    );
    showToast({ type: "info", title: "Consent permission updated (Demo)" });
  };

  const handleRevoke = (memberId: string, name: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
    showToast({
      type: "warning",
      title: `Access revoked for ${name}`,
      description: "Revocation logged in consent audit trail (Demo).",
    });
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim()) return;
    const newMember: CaregiverMember = {
      id: `cg-${Date.now()}`,
      name: inviteName.trim(),
      relation: inviteRelation,
      roleBadge: "Family",
      avatar: "/images/stitch/carebridge_caregiver_circle/img-2.jpg",
      permissions: { viewVitals: true, receiveSos: true, manageAppointments: false, viewMedications: true },
      expiresAt: inviteExpiry,
      active: true,
    };
    setMembers((prev) => [...prev, newMember]);
    setInviteName("");
    setInviteOpen(false);
    showToast({
      type: "success",
      title: `Caregiver Invitation Sent to ${newMember.name}`,
      description: `Consent expires in ${inviteExpiry}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="secondary" className="mb-2">Consent-First Care Network</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Caregiver Circle
          </h1>
          <p className="text-sm text-on-surface-variant mt-1 max-w-2xl">
            Manage who walks alongside your care journey. Grant granular permissions, set expiry windows, or revoke access immediately.
          </p>
        </div>
        <Button onClick={() => setInviteOpen(true)}>
          <UserPlus className="w-4 h-4" />
          Invite Caregiver
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {members.map((m) => (
            <GlassCard key={m.id} strong className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-11 h-11 rounded-full object-cover border border-primary/20"
                  />
                  <div>
                    <h2 className="font-editorial text-lg font-semibold text-on-surface">{m.name}</h2>
                    <p className="text-xs text-on-surface-variant">{m.relation}</p>
                  </div>
                </div>
                <Badge tone="primary">{m.roleBadge}</Badge>
              </div>

              <div className="space-y-2.5 pt-2">
                {PERMISSION_LABELS.map((pl) => {
                  const enabled = m.permissions[pl.key];
                  return (
                    <div key={pl.key} className="flex items-center justify-between text-xs">
                      <span className="text-on-surface">{pl.label}</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={`${pl.label} for ${m.name}`}
                        onClick={() => togglePermission(m.id, pl.key)}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                          enabled ? "bg-primary" : "bg-surface-container-highest dark:bg-surface-container"
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            enabled ? "translate-x-4" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-outline-variant/25 flex items-center justify-between text-[11px]">
                <span className="text-on-surface-variant">Consent: {m.expiresAt}</span>
                <button
                  type="button"
                  onClick={() => handleRevoke(m.id, m.name)}
                  className="inline-flex items-center gap-1 text-error font-semibold hover:underline cursor-pointer"
                >
                  <Ban className="w-3 h-3" /> Revoke
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-5">
          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-on-surface inline-flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-error" /> Emergency Auto-Share
              </h3>
              <Badge tone="secondary">Armed</Badge>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              When an SOS alert is confirmed, your encrypted Health Passport summary is immediately shared with permitted contacts:
            </p>
            <div className="space-y-2 text-xs">
              {members
                .filter((m) => m.permissions.receiveSos)
                .map((m) => (
                  <div key={m.id} className="rounded-xl bg-surface-container/75 px-3 py-2 flex justify-between">
                    <span className="font-medium text-on-surface">{m.name}</span>
                    <span className="text-primary">SOS Enabled</span>
                  </div>
                ))}
            </div>
          </GlassCard>

          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-on-surface">Shared Audit Feed</h3>
              <Bell className="w-4 h-4 text-primary" />
            </div>
            <div className="space-y-2.5 text-xs text-on-surface-variant">
              <div className="rounded-xl bg-surface-container/70 p-3">
                <p className="font-semibold text-on-surface">Morning medication confirmed</p>
                <p>Shared with Marcus Vance, Maya Lin · 8:14 AM</p>
              </div>
              <div className="rounded-xl bg-surface-container/70 p-3">
                <p className="font-semibold text-on-surface">12-Lead ECG synced</p>
                <p>Sent to Dr. Elena Vance · 7:42 AM</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Caregiver with Consent Controls"
        subtitle="Set explicit expiry and granular permissions."
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <div>
            <label htmlFor="cg-name" className="block text-xs font-medium text-on-surface-variant mb-1.5">
              Caregiver Name *
            </label>
            <input
              id="cg-name"
              required
              type="text"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              placeholder="e.g., Priya Sharma"
              className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="cg-rel" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                Relationship
              </label>
              <input
                id="cg-rel"
                type="text"
                value={inviteRelation}
                onChange={(e) => setInviteRelation(e.target.value)}
                className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
              />
            </div>
            <div>
              <label htmlFor="cg-exp" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                Consent Expiry
              </label>
              <select
                id="cg-exp"
                value={inviteExpiry}
                onChange={(e) => setInviteExpiry(e.target.value)}
                className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
              >
                <option value="30 days">30 days</option>
                <option value="90 days">90 days</option>
                <option value="1 year">1 year</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button type="submit">Send Consent Invitation</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

