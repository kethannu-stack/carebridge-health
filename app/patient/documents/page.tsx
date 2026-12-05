"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, FileSearch, FileText, ShieldAlert, Upload } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { MedicalDocument } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function MedicalDocumentsPage() {
  const { showToast } = useToast();
  const [docs, setDocs] = useState<MedicalDocument[]>([]);
  const [selectedDocId, setSelectedDocId] = useState<string>("");
  const [category, setCategory] = useState<MedicalDocument["category"]>("Lab Report");

  useEffect(() => {
    careBridgeApi.getDocuments().then((res) => {
      setDocs(res.data);
      if (res.data[0]) setSelectedDocId(res.data[0].id);
    });
  }, []);

  const selectedDoc = docs.find((d) => d.id === selectedDocId) ?? docs[0];

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const newDoc: MedicalDocument = {
      id: `doc-${Date.now()}`,
      title: file.name.replace(/\.[^.]+$/, ""),
      category,
      uploadedAt: "Just now",
      sourceHospital: "Patient Upload",
      extractionStatus: "Pending Review",
      extractedFields: {
        diagnosis: "Candidate summary extracted from uploaded document (Demo)",
        attendingPhysician: "Dr. Elena Vance",
        followUpDate: "Pending patient verification",
        keyMetrics: ["Candidate BP: 120/78 mmHg", "Candidate HR: 70 bpm"],
      },
    };
    setDocs((prev) => [newDoc, ...prev]);
    setSelectedDocId(newDoc.id);
    showToast({
      type: "info",
      title: "Document Uploaded · Candidate Fields Ready for Review",
      description: "Extracted fields remain unverified until you confirm them.",
    });
    e.target.value = "";
  };

  const handleConfirmExtraction = (id: string) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, extractionStatus: "Patient Confirmed" } : d))
    );
    showToast({
      type: "success",
      title: "Extracted Fields Confirmed",
      description: "Original document preserved; structured summary added to your Care Continuity record.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-2">AI Document Understanding (Patient-Reviewed)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Medical Documents
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Originals are always preserved. Extracted candidate fields require your review before confirmation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Document category"
            value={category}
            onChange={(e) => setCategory(e.target.value as MedicalDocument["category"])}
            className="rounded-full glass-panel-strong px-4 py-2 text-xs font-medium text-on-surface"
          >
            <option value="Lab Report">Lab Report</option>
            <option value="Discharge Summary">Discharge Summary</option>
            <option value="Imaging">Imaging</option>
            <option value="Prescription">Prescription</option>
          </select>
          <label className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold shadow-md hover:bg-primary-container transition-colors cursor-pointer">
            <Upload className="w-4 h-4" />
            Upload Document
            <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleUpload} className="sr-only" />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3">
          {docs.map((doc) => {
            const active = selectedDoc?.id === doc.id;
            return (
              <GlassCard
                key={doc.id}
                strong={active}
                interactive
                onClick={() => setSelectedDocId(doc.id)}
                className={active ? "border-primary ring-2 ring-primary/30" : ""}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Badge tone={doc.extractionStatus === "Patient Confirmed" ? "secondary" : "error"}>
                    {doc.extractionStatus === "Patient Confirmed" ? "Confirmed" : "Pending Review"}
                  </Badge>
                  <span className="text-[11px] text-on-surface-variant">{doc.uploadedAt}</span>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-sm font-semibold text-on-surface">{doc.title}</h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {doc.category} · {doc.sourceHospital}
                    </p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          {selectedDoc && (
            <GlassCard strong className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-outline-variant/30">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary inline-flex items-center gap-1.5">
                    <FileSearch className="w-4 h-4" /> Extraction Review Panel
                  </span>
                  <h2 className="font-editorial text-2xl font-semibold text-on-surface mt-1">
                    {selectedDoc.title}
                  </h2>
                </div>
                <Badge tone={selectedDoc.extractionStatus === "Patient Confirmed" ? "secondary" : "error"}>
                  {selectedDoc.extractionStatus}
                </Badge>
              </div>

              {selectedDoc.extractionStatus === "Pending Review" && (
                <div className="rounded-2xl bg-error-container/55 border border-error/25 p-3.5 flex items-start gap-2.5 text-xs text-on-error-container">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Unverified Extraction: These candidate fields were parsed automatically and are NOT verified medical data until you review and confirm them.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-surface-container/75 p-4">
                  <p className="text-[11px] text-on-surface-variant">Candidate Summary</p>
                  <p className="font-medium text-on-surface mt-1">
                    {selectedDoc.extractedFields.diagnosis ?? "None extracted"}
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-container/75 p-4">
                  <p className="text-[11px] text-on-surface-variant">Attending Clinician</p>
                  <p className="font-medium text-on-surface mt-1">
                    {selectedDoc.extractedFields.attendingPhysician ?? "Not specified"}
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-container/75 p-4">
                  <p className="text-[11px] text-on-surface-variant">Follow-Up Reference</p>
                  <p className="font-medium text-on-surface mt-1">
                    {selectedDoc.extractedFields.followUpDate ?? "None"}
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-container/75 p-4">
                  <p className="text-[11px] text-on-surface-variant">Key Metrics</p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {(selectedDoc.extractedFields.keyMetrics ?? []).map((m) => (
                      <Badge key={m} tone="neutral">{m}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-on-surface-variant">
                  Original source file preserved · Never auto-diagnoses
                </span>
                {selectedDoc.extractionStatus === "Pending Review" ? (
                  <Button onClick={() => handleConfirmExtraction(selectedDoc.id)}>
                    <CheckCircle2 className="w-4 h-4" />
                    Confirm Extracted Fields
                  </Button>
                ) : (
                  <Badge tone="secondary">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed by Patient
                  </Badge>
                )}
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}

