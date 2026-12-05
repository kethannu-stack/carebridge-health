"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock, CheckCircle2, Clock, Stethoscope, Video } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { Appointment, Doctor } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

export default function PatientAppointmentsPage() {
  const { showToast } = useToast();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState("2026-12-08");
  const [selectedSlot, setSelectedSlot] = useState("10:30 AM");
  const [consultType, setConsultType] = useState<"In-Person OPD" | "Tele-Consult">("In-Person OPD");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    careBridgeApi.getDoctors().then((res) => {
      setDoctors(res.data);
      if (res.data[0]) {
        setSelectedDoctor(res.data[0]);
        setSelectedSlot(res.data[0].slots[0] ?? "10:30 AM");
      }
    });
    careBridgeApi.getAppointments().then((res) => setAppointments(res.data));
  }, []);

  const visibleDoctors = doctors.filter(
    (d) => specialtyFilter === "All" || d.specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
  );

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 450));
    const newAppt: Appointment = {
      id: `apt-${Date.now()}`,
      patientName: "Maya Lin",
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      hospitalName: selectedDoctor.hospitalName,
      date: selectedDate,
      slot: selectedSlot,
      type: consultType,
      status: "Confirmed",
      tokenNumber: `CB-${Math.floor(100 + Math.random() * 899)}`,
    };
    setAppointments((prev) => [newAppt, ...prev]);
    setSubmitting(false);
    showToast({
      type: "success",
      title: `Appointment Confirmed · Token ${newAppt.tokenNumber}`,
      description: `${selectedDoctor.name} on ${selectedDate} at ${selectedSlot} (Demo).`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-2">OPD &amp; Queue Management (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Doctor Discovery &amp; Booking
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Select a specialist, choose an available time slot, and receive your OPD queue token.
          </p>
        </div>
        <select
          aria-label="Filter doctors by specialty"
          value={specialtyFilter}
          onChange={(e) => setSpecialtyFilter(e.target.value)}
          className="rounded-full glass-panel-strong px-4 py-2 text-xs font-semibold text-on-surface"
        >
          <option value="All">All Specialties</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Internal Medicine">Internal Medicine</option>
          <option value="Pulmonology">Pulmonology</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Doctor Cards */}
        <div className="lg:col-span-7 space-y-4">
          {visibleDoctors.map((doc) => {
            const active = selectedDoctor?.id === doc.id;
            return (
              <GlassCard
                key={doc.id}
                strong={active}
                interactive
                onClick={() => {
                  setSelectedDoctor(doc);
                  setSelectedSlot(doc.slots[0] ?? "10:30 AM");
                }}
                className={active ? "border-primary ring-2 ring-primary/30" : ""}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                      <Stethoscope className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className="font-editorial text-lg font-semibold text-on-surface">{doc.name}</h2>
                      <p className="text-xs text-on-surface-variant">
                        {doc.specialty} · {doc.hospitalName}
                      </p>
                      <p className="text-xs text-on-surface-variant mt-1">
                        {doc.experienceYears} yrs exp · {doc.languages.join(", ")} · {doc.fee}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge tone="secondary">Queue #{doc.queueNumber} (~{doc.estWaitMins}m wait)</Badge>
                    <p className="text-[11px] text-on-surface-variant mt-1">Next: {doc.nextSlot}</p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Booking Form + Queue */}
        <div className="lg:col-span-5 space-y-5">
          <GlassCard strong>
            <h2 className="font-editorial text-xl font-semibold text-on-surface mb-1">
              Book OPD Slot
            </h2>
            <p className="text-xs text-on-surface-variant mb-4">
              {selectedDoctor ? `${selectedDoctor.name} · ${selectedDoctor.hospitalName}` : "Select a doctor"}
            </p>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label htmlFor="appt-date" className="block text-xs font-medium text-on-surface-variant mb-1.5">
                  Appointment Date
                </label>
                <input
                  id="appt-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-on-surface-variant mb-1.5">
                  Available Time Slots
                </span>
                <div className="flex flex-wrap gap-2">
                  {(selectedDoctor?.slots ?? []).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        selectedSlot === slot
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface hover:bg-surface-high"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-on-surface-variant mb-1.5">
                  Visit Mode
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(["In-Person OPD", "Tele-Consult"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setConsultType(mode)}
                      className={`py-2.5 px-3 rounded-2xl text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        consultType === mode
                          ? "border-primary bg-primary-fixed text-primary"
                          : "border-outline-variant/35 bg-surface-container/60 text-on-surface-variant"
                      }`}
                    >
                      {mode === "Tele-Consult" ? <Video className="w-3.5 h-3.5" /> : <CalendarClock className="w-3.5 h-3.5" />}
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" loading={submitting} className="w-full" size="lg">
                <CheckCircle2 className="w-4 h-4" />
                Confirm Booking ({selectedSlot})
              </Button>
            </form>
          </GlassCard>

          <GlassCard>
            <h3 className="font-editorial text-lg font-semibold text-on-surface mb-3">
              Your Appointments &amp; Tokens
            </h3>
            <div className="space-y-3">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="rounded-2xl bg-surface-container/75 p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{apt.doctorName}</p>
                    <p className="text-xs text-on-surface-variant">
                      {apt.date} · {apt.slot} · {apt.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge tone={apt.status === "Confirmed" ? "secondary" : "primary"}>{apt.tokenNumber}</Badge>
                    <p className="text-[11px] text-on-surface-variant mt-1 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {apt.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

