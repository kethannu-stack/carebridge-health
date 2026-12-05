"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BedDouble, CalendarClock, MapPin, Search, Star } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { Hospital } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { DataSourcePill } from "@/components/ui/DataSourcePill";

export default function HospitalFinderPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [maxDistance, setMaxDistance] = useState<number>(10);
  const [icuOnly, setIcuOnly] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);

  useEffect(() => {
    careBridgeApi.getHospitals().then((res) => setHospitals(res.data));
  }, []);

  const filtered = useMemo(() => {
    return hospitals.filter((h) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.specialties.some((s) => s.toLowerCase().includes(q)) ||
        h.address.toLowerCase().includes(q);
      const matchSpec = specialty === "All" || h.specialties.some((s) => s.toLowerCase().includes(specialty.toLowerCase()));
      const matchDist = h.distanceKm <= maxDistance;
      const matchIcu = !icuOnly || h.icuAvailable > 0;
      return matchQuery && matchSpec && matchDist && matchIcu;
    });
  }, [hospitals, query, specialty, maxDistance, icuOnly]);

  const totalIcu = filtered.reduce((acc, h) => acc + h.icuAvailable, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Provider-Reported Network · San Francisco
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Find Care. Instantly.
          </h1>
        </div>
        <Badge tone="secondary">
          <span className="w-2 h-2 rounded-full bg-secondary" />
          {totalIcu} ICU Beds Available Nearby (Demo)
        </Badge>
      </div>

      {/* Stitch Pill Search & Filter Bar */}
      <GlassCard strong className="p-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hospitals, cardiology centers, or trauma..."
              aria-label="Search hospitals"
              className="w-full rounded-full bg-surface-low border border-outline-variant/40 pl-10 pr-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by specialty"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="rounded-full bg-surface-container px-4 py-2 text-xs font-medium text-on-surface border border-outline-variant/30"
            >
              <option value="All">Specialty: All</option>
              <option value="Cardiology">Specialty: Cardiology</option>
              <option value="Emergency">Specialty: Emergency</option>
              <option value="Maternal">Specialty: Maternal Care</option>
              <option value="Pulmonology">Specialty: Pulmonology</option>
            </select>
            <select
              aria-label="Filter by max distance"
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="rounded-full bg-surface-container px-4 py-2 text-xs font-medium text-on-surface border border-outline-variant/30"
            >
              <option value={10}>Distance: &lt; 10 km</option>
              <option value={5}>Distance: &lt; 5 km</option>
              <option value={3}>Distance: &lt; 3 km</option>
            </select>
            <button
              type="button"
              onClick={() => setIcuOnly((v) => !v)}
              aria-pressed={icuOnly}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                icuOnly
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-surface-container text-on-surface-variant hover:text-on-surface"
              }`}
            >
              ICU Available
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Map Backdrop + Hospital Cards Grid matching Stitch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 relative rounded-3xl overflow-hidden glass-panel p-2">
          <div className="relative h-[420px] rounded-2xl overflow-hidden">
            <img
              src="/images/stitch/carebridge_hospital_finder/img-0.jpg"
              alt="San Francisco hospital discovery map"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/5 dark:bg-[#071322]/45" />
            {filtered.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setSelectedHospital(h)}
                style={{ left: `${h.coords.x}%`, top: `${h.coords.y}%` }}
                className=" -translate-x-1/2 -translate-y-1/2 absolute group cursor-pointer flex flex-col items-center"
              >
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary border-2 border-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="mt-1 px-2.5 py-1 rounded-full glass-panel-strong text-[11px] font-semibold text-on-surface whitespace-nowrap">
                  {h.name.split(" ")[0]} · {h.distanceKm} km
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          {filtered.length === 0 ? (
            <GlassCard>
              <p className="text-sm font-semibold text-on-surface">No hospitals match your current filters.</p>
              <p className="text-xs text-on-surface-variant mt-1">Try increasing the distance range or clearing specialty filters.</p>
            </GlassCard>
          ) : (
            filtered.map((h) => (
              <GlassCard key={h.id} strong interactive onClick={() => setSelectedHospital(h)}>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="neutral">{h.distanceKm} km</Badge>
                    <Badge tone="secondary">{h.icuAvailable} ICU beds</Badge>
                    <Badge tone="primary">{h.affordabilityTier}</Badge>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface">
                    <Star className="w-3.5 h-3.5 text-primary fill-primary" /> {h.rating}
                  </span>
                </div>

                <h2 className="font-editorial text-xl font-semibold text-on-surface">{h.name}</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">{h.address} · Est. OPD {h.estOpdFee}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <DataSourcePill source={h.source} lastUpdated={h.lastUpdated} />
                </div>

                <div
                  className="mt-4 flex flex-wrap gap-2.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Link
                    href={`/patient/beds?hospital=${h.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface-container hover:bg-surface-high text-on-surface px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    <BedDouble className="w-3.5 h-3.5 text-primary" />
                    View Beds
                  </Link>
                  <Link
                    href={`/patient/appointments?hospital=${h.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary hover:bg-primary-container text-on-primary px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    <CalendarClock className="w-3.5 h-3.5" />
                    Book Appointment
                  </Link>
                </div>
              </GlassCard>
            ))
          )}
        </div>
      </div>

      {/* Hospital Details Modal */}
      <Modal
        open={Boolean(selectedHospital)}
        onClose={() => setSelectedHospital(null)}
        title={selectedHospital?.name ?? ""}
        subtitle={selectedHospital?.address}
      >
        {selectedHospital && (
          <div className="space-y-4 text-sm">
            <DataSourcePill source={selectedHospital.source} lastUpdated={selectedHospital.lastUpdated} />
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-surface-container/75 p-3">
                <p className="text-[11px] text-on-surface-variant">ICU</p>
                <p className="font-editorial text-lg font-semibold text-primary">
                  {selectedHospital.icuAvailable}/{selectedHospital.icuTotal}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3">
                <p className="text-[11px] text-on-surface-variant">General</p>
                <p className="font-editorial text-lg font-semibold text-secondary">
                  {selectedHospital.generalAvailable}/{selectedHospital.generalTotal}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container/75 p-3">
                <p className="text-[11px] text-on-surface-variant">Ventilator</p>
                <p className="font-editorial text-lg font-semibold text-tertiary">
                  {selectedHospital.ventilatorAvailable}/{selectedHospital.ventilatorTotal}
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-on-surface-variant mb-1.5">Specialties</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedHospital.specialties.map((sp) => (
                  <Badge key={sp} tone="neutral">{sp}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-on-surface-variant mb-1.5">Accepted Schemes (Indicative)</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedHospital.schemesAccepted.map((sc) => (
                  <Badge key={sc} tone="primary">{sc}</Badge>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setSelectedHospital(null)}>
                Close
              </Button>
              <Link
                href={`/patient/appointments?hospital=${selectedHospital.id}`}
                className="inline-flex items-center rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-medium"
              >
                Book OPD Slot
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

