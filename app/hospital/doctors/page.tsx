"use client";

import React, { useEffect, useState } from "react";
import { Plus, Stethoscope } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { Doctor } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function HospitalDoctorsPage() {
  const { showToast } = useToast();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [newSlot, setNewSlot] = useState("05:15 PM");

  useEffect(() => {
    careBridgeApi.getDoctors().then((res) => setDoctors(res.data));
  }, []);

  const addSlot = (docId: string) => {
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === docId && !d.slots.includes(newSlot)
          ? { ...d, slots: [...d.slots, newSlot] }
          : d
      )
    );
    showToast({ type: "success", title: `Added OPD slot ${newSlot} (Demo)` });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-2">Clinician Roster &amp; Slots (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Doctor Availability
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="slot-input" className="text-xs text-on-surface-variant">New Slot:</label>
          <input
            id="slot-input"
            type="text"
            value={newSlot}
            onChange={(e) => setNewSlot(e.target.value)}
            className="w-28 rounded-full glass-panel px-3 py-1.5 text-xs text-on-surface"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {doctors.map((doc) => (
          <GlassCard key={doc.id} strong className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-on-surface">{doc.name}</h2>
                  <p className="text-xs text-on-surface-variant">{doc.specialty} · {doc.hospitalName}</p>
                </div>
              </div>
              <Badge tone="secondary">Queue #{doc.queueNumber}</Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              {doc.slots.map((s) => (
                <Badge key={s} tone="neutral">{s}</Badge>
              ))}
            </div>

            <Button size="sm" variant="secondary" onClick={() => addSlot(doc.id)}>
              <Plus className="w-3.5 h-3.5" />
              Add {newSlot} Slot
            </Button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

