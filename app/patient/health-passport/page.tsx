"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { AlertTriangle, Ban, Edit3, FileText, Lock, QrCode, RefreshCw, Share2, ShieldCheck } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { HealthPassport } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

const BODY_MARKERS = [
  { id: "heart", label: "Heart · 68 bpm", detail: "Normal sinus rhythm; TAVR follow-up active", pos: "top-[32%] left-[52%]" },
  { id: "vascular", label: "Carotid / Vascular", detail: "BP 118/76 mmHg · Optimal perfusion", pos: "top-[22%] left-[44%]" },
  { id: "metabolic", label: "Metabolic Profile", detail: "LDL 92 mg/dL · eGFR normal", pos: "top-[52%] left-[48%]" },
];

export default function HealthPassportPage() {
  const { showToast } = useToast();
  const [passport, setPassport] = useState<HealthPassport | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [activeMarker, setActiveMarker] = useState(BODY_MARKERS[0]);
  const [editSummary, setEditSummary] = useState("");

  useEffect(() => {
    careBridgeApi.getHealthPassport().then((res) => {
      setPassport(res.data);
      setEditSummary(res.data.emergencySummary);
    });
  }, []);

  // Generate scannable QR image containing ONLY an opaque revocable token URL (never PHI)
  useEffect(() => {
    if (!passport || !passport.qrActive) {
      setQrDataUrl("");
      return;
    }
    const opaquePayload = `https://carebridge.health/emergency/${passport.qrToken}`;
    QRCode.toDataURL(opaquePayload, { width: 220, margin: 2, color: { dark: "#001d36", light: "#ffffff" } })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [passport]);

  const handleRevokeQr = () => {
    if (!passport) return;
    setPassport({ ...passport, qrActive: false });
    showToast({
      type: "warning",
      title: "Emergency QR Token Revoked",
      description: "Previous QR token is now invalid. Generate a new token whenever needed.",
    });
  };

  const handleRegenerateQr = () => {
    if (!passport) return;
    const newToken = `cb_tok_${Math.random().toString(36).slice(2, 14)}`;
    setPassport({ ...passport, qrActive: true, qrToken: newToken });
    showToast({
      type: "success",
      title: "New Opaque Emergency QR Issued",
      description: `Token ${newToken} active for 24 hours.`,
    });
  };

  if (!passport) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <Badge tone="primary">
              <ShieldCheck className="w-3.5 h-3.5" />
              Patient-Controlled Health Passport
            </Badge>
            <span className="text-xs text-on-surface-variant">Last synced {passport.lastSynced}</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Patient Health Passport
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setQrOpen(true)}>
            <QrCode className="w-4 h-4 text-primary" />
            Emergency QR
          </Button>
          <Button
            size="sm"
            onClick={() =>
              showToast({
                type: "info",
                title: "Consent Link Copied (Demo)",
                description: "Opaque token link ready to share with attending emergency staff.",
              })
            }
          >
            <Share2 className="w-4 h-4" />
            Share Access
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setEditOpen(true)}>
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </Button>
          <Button
            variant="danger"
            size="sm"
            disabled={!passport.qrActive}
            onClick={handleRevokeQr}
          >
            <Ban className="w-4 h-4" />
            Revoke Access
          </Button>
        </div>
      </div>

      {/* Stitch 3-Column Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Identity & Allergies */}
        <div className="lg:col-span-4 space-y-5">
          <GlassCard strong>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/stitch/carebridge_patient_health_passport/img-0.jpg"
                  alt={passport.fullName}
                  className="w-12 h-12 rounded-full object-cover border border-primary/20"
                />
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-on-surface">{passport.fullName}</h2>
                  <p className="text-xs text-on-surface-variant">ID: {passport.patientId}</p>
                </div>
              </div>
              <Badge tone="primary">{passport.bloodGroup}</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-outline-variant/25">
              <div>
                <p className="text-[11px] text-on-surface-variant">Age</p>
                <p className="font-editorial text-lg font-semibold text-on-surface">{passport.age}</p>
              </div>
              <div>
                <p className="text-[11px] text-on-surface-variant">Sex</p>
                <p className="font-editorial text-lg font-semibold text-on-surface">{passport.sex}</p>
              </div>
              <div>
                <p className="text-[11px] text-on-surface-variant">Organ Donor</p>
                <p className="font-editorial text-lg font-semibold text-secondary">
                  {passport.organDonor ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 pt-3 border-t border-outline-variant/25">
              {passport.emergencySummary}
            </p>
          </GlassCard>

          <GlassCard strong>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-editorial text-lg font-semibold text-on-surface inline-flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-error" />
                Allergies &amp; Alerts
              </h3>
              <Badge tone="error">{passport.allergies.length} Critical</Badge>
            </div>
            <div className="space-y-2.5">
              {passport.allergies.map((alg) => (
                <div
                  key={alg.id}
                  className="rounded-full bg-error-container/70 text-on-error-container px-4 py-2 text-xs font-semibold flex items-center justify-between"
                >
                  <span>● {alg.allergen}</span>
                  <span>{alg.severity}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Center Column: Interactive Anatomical Telemetry */}
        <div className="lg:col-span-4 space-y-3">
          <GlassCard className="p-3">
            <div className="relative rounded-2xl overflow-hidden h-[300px]">
              <img
                src="/images/stitch/carebridge_patient_health_passport/img-1.jpg"
                alt="Anatomical health passport visualization"
                className="w-full h-full object-cover"
              />
              {BODY_MARKERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMarker(m)}
                  aria-label={m.label}
                  className={`absolute ${m.pos} w-7 h-7 rounded-full border-2 border-white shadow-lg flex items-center justify-center cursor-pointer ${
                    activeMarker.id === m.id ? "bg-primary scale-115" : "bg-secondary-fixed-dim"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white" />
                </button>
              ))}
              <div className="absolute bottom-3 left-3 right-3 glass-panel-strong rounded-2xl px-3.5 py-2.5">
                <p className="text-xs font-semibold text-on-surface">{activeMarker.label}</p>
                <p className="text-[11px] text-on-surface-variant">{activeMarker.detail}</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Conditions, Medications & Recent Labs */}
        <div className="lg:col-span-4 space-y-5">
          <GlassCard strong>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-editorial text-lg font-semibold text-on-surface">Conditions &amp; Medications</h3>
              <Badge tone="primary">Active</Badge>
            </div>
            <div className="space-y-3">
              {passport.conditions.map((c) => (
                <div key={c.id} className="flex items-start justify-between gap-2 pb-2.5 border-b border-outline-variant/25">
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{c.name}</p>
                    <p className="text-xs text-on-surface-variant">{c.status}</p>
                  </div>
                  <Badge tone="secondary">Controlled</Badge>
                </div>
              ))}
              {passport.medications.map((m) => (
                <div key={m.id} className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{m.name}</p>
                    <p className="text-xs text-on-surface-variant">{m.schedule}</p>
                  </div>
                  <Badge tone="tertiary">Rx Active</Badge>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard strong>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-editorial text-lg font-semibold text-on-surface inline-flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                Recent Lab &amp; Imaging
              </h3>
            </div>
            <div className="space-y-2.5">
              <div className="rounded-2xl bg-surface-container/75 p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-on-surface">12-Lead ECG</p>
                  <p className="text-xs text-on-surface-variant">Oct 14 · 68 bpm</p>
                </div>
                <Badge tone="secondary">Normal</Badge>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-on-surface">Lipid Panel</p>
                  <p className="text-xs text-on-surface-variant">Oct 02 · LDL 92 mg/dL</p>
                </div>
                <Badge tone="primary">Optimal</Badge>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Privacy-Aware Opaque Emergency QR Modal */}
      <Modal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        title="Emergency QR Access Token"
        subtitle="Privacy-first: QR encodes only an opaque revocable token—never raw medical data."
      >
        <div className="space-y-4">
          <div className="rounded-2xl bg-surface-container/75 p-4 flex flex-col items-center text-center">
            {passport.qrActive && qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Opaque Emergency QR code"
                className="w-52 h-52 rounded-2xl bg-white p-2 shadow-sm"
              />
            ) : (
              <div className="w-52 h-52 rounded-2xl bg-error-container/50 flex flex-col items-center justify-center p-4 text-center">
                <Ban className="w-8 h-8 text-error mb-2" />
                <p className="text-xs font-semibold text-on-error-container">QR Token Revoked</p>
                <p className="text-[11px] text-on-surface-variant mt-1">Regenerate a new token to re-enable emergency scan.</p>
              </div>
            )}

            <div className="mt-3 flex items-center gap-1.5 text-xs font-mono text-on-surface">
              <Lock className="w-3.5 h-3.5 text-primary" />
              <span>{passport.qrActive ? passport.qrToken : "REVOKED"}</span>
            </div>
            <p className="text-[11px] text-on-surface-variant mt-1">
              Expires: {passport.qrExpiresAt} · Minimal emergency read-only view (Blood group, allergies, emergency contact)
            </p>
          </div>

          <div className="flex flex-wrap justify-between gap-2">
            {passport.qrActive ? (
              <Button variant="danger" size="sm" onClick={handleRevokeQr}>
                <Ban className="w-3.5 h-3.5" />
                Revoke Token
              </Button>
            ) : (
              <Button size="sm" onClick={handleRegenerateQr}>
                <RefreshCw className="w-3.5 h-3.5" />
                Regenerate Token
              </Button>
            )}
            <Button variant="secondary" size="sm" onClick={() => setQrOpen(false)}>
              Done
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Health Passport Summary"
        subtitle="Changes are controlled directly by the patient."
      >
        <div className="space-y-4">
          <label className="block text-xs font-medium text-on-surface-variant">
            Emergency Clinical Summary
            <textarea
              rows={3}
              value={editSummary}
              onChange={(e) => setEditSummary(e.target.value)}
              className="mt-1.5 w-full rounded-2xl bg-surface-low border border-outline-variant/45 p-3 text-sm text-on-surface"
            />
          </label>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                setPassport({ ...passport, emergencySummary: editSummary, lastSynced: "Just now" });
                setEditOpen(false);
                showToast({ type: "success", title: "Health Passport updated (Demo)" });
              }}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

