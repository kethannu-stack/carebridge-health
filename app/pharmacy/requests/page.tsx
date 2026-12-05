"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, ClipboardCheck } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { AvailabilityRequest } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function PharmacyRequestsPage() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState<AvailabilityRequest[]>([]);

  useEffect(() => {
    careBridgeApi.getAvailabilityRequests().then((res) => setRequests(res.data));
  }, []);

  const updateStatus = (id: string, status: AvailabilityRequest["status"]) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast({ type: "success", title: `Request updated to ${status} (Demo)` });
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="primary" className="mb-2">Availability Confirmation Queue (Demo)</Badge>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
          Patient Availability Requests
        </h1>
        <p className="text-sm text-on-surface-variant mt-1">
          Confirm stock availability or propose an equivalent formulation before the patient travels.
        </p>
      </div>

      <div className="space-y-4">
        {requests.map((req) => (
          <GlassCard key={req.id} strong className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <ClipboardCheck className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-editorial text-lg font-semibold text-on-surface">{req.patientName}</h2>
                  <Badge tone={req.status === "Confirmed Available" ? "secondary" : "primary"}>{req.status}</Badge>
                </div>
                <p className="text-xs font-medium text-primary mt-0.5">{req.medicineName}</p>
                <p className="text-xs text-on-surface-variant">
                  {req.pickupWindow} · Requested {req.requestedAt}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => updateStatus(req.id, "Confirmed Available")}>
                <CheckCircle2 className="w-3.5 h-3.5" /> Confirm Available
              </Button>
              <Button size="sm" variant="secondary" onClick={() => updateStatus(req.id, "Alternative Suggested")}>
                Suggest Alternative
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

