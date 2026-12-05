"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock, MapPin, Pill, Search, Truck } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { MedicineListing } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataSourcePill } from "@/components/ui/DataSourcePill";
import { useToast } from "@/components/ui/ToastProvider";

const PRESCRIPTION_CHIPS = ["Rosuvastatin 10mg", "Apixaban 5mg", "Metoprolol 25mg"];

export default function MedicineFinderPage() {
  const { showToast } = useToast();
  const [listings, setListings] = useState<MedicineListing[]>([]);
  const [query, setQuery] = useState("Rosuvastatin");
  const [mode, setMode] = useState<"Generic" | "Brand">("Generic");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [open24hOnly, setOpen24hOnly] = useState(false);
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [requestedIds, setRequestedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    careBridgeApi.getMedicines().then((res) => setListings(res.data));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return listings.filter((item) => {
      const matchQuery =
        !q ||
        item.genericName.toLowerCase().includes(q) ||
        item.brandName.toLowerCase().includes(q) ||
        item.pharmacyName.toLowerCase().includes(q);
      const matchStock = !inStockOnly || item.stockStatus !== "Out of Stock";
      const match24 = !open24hOnly || item.open24h;
      const matchDelivery = !deliveryOnly || item.deliveryAvailable;
      return matchQuery && matchStock && match24 && matchDelivery;
    });
  }, [listings, query, inStockOnly, open24hOnly, deliveryOnly]);

  const handleRequestAvailability = (item: MedicineListing) => {
    setRequestedIds((prev) => ({ ...prev, [item.id]: true }));
    showToast({
      type: "success",
      title: `Availability check sent to ${item.pharmacyName}`,
      description: "Status: Pending pharmacy confirmation (a request is not a reservation until confirmed).",
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Badge tone="secondary" className="mb-2">Provider-Reported Pharmacy Inventory (Demo)</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Medicine Finder
          </h1>
          <p className="text-sm text-on-surface-variant mt-2">
            Search medicines by generic or brand name, view pharmacy-reported stock and pricing, and send availability confirmation requests.
          </p>
        </div>

        <GlassCard strong className="lg:col-span-5">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-editorial text-base font-semibold text-on-surface inline-flex items-center gap-2">
              <Pill className="w-4 h-4 text-primary" /> Active Prescriptions
            </h2>
            <Badge tone="primary">3 Ready to Check</Badge>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {PRESCRIPTION_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip.split(" ")[0])}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  query.toLowerCase().includes(chip.split(" ")[0].toLowerCase())
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container text-on-surface hover:bg-surface-high"
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Search & Filter Strip matching Stitch */}
      <GlassCard strong className="p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicine by generic or brand name..."
              aria-label="Search medicines"
              className="w-full rounded-full bg-surface-low border border-outline-variant/40 pl-10 pr-4 py-2.5 text-sm text-on-surface"
            />
          </div>

          <div className="inline-flex rounded-full bg-surface-container p-1 self-start">
            {(["Generic", "Brand"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  mode === m ? "bg-surface-lowest text-primary shadow-sm" : "text-on-surface-variant"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setInStockOnly((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                inStockOnly ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface-variant"
              }`}
            >
              In Stock Nearby
            </button>
            <button
              type="button"
              onClick={() => setOpen24hOnly((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                open24hOnly ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface-variant"
              }`}
            >
              24-Hour Pharmacy
            </button>
            <button
              type="button"
              onClick={() => setDeliveryOnly((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                deliveryOnly ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface-variant"
              }`}
            >
              Delivery Available
            </button>
          </div>
          <span className="text-xs text-on-surface-variant">Showing {filtered.length} pharmacy listings</span>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 relative rounded-3xl overflow-hidden glass-panel p-2">
          <div className="relative h-[420px] rounded-2xl overflow-hidden">
            <img
              src="/images/stitch/carebridge_medicine_pharmacy_finder/img-0.jpg"
              alt="Neighborhood pharmacy map"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 glass-panel-strong rounded-full px-3.5 py-1.5 text-xs font-semibold text-on-surface inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" /> San Francisco · Pacific Heights
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          {filtered.map((item) => {
            const requested = requestedIds[item.id];
            return (
              <GlassCard key={item.id} strong className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h2 className="font-editorial text-xl font-semibold text-on-surface">{item.pharmacyName}</h2>
                      <Badge
                        tone={
                          item.stockStatus === "In Stock"
                            ? "secondary"
                            : item.stockStatus === "Low Stock"
                            ? "tertiary"
                            : "error"
                        }
                      >
                        {item.stockStatus}
                      </Badge>
                    </div>
                    <p className="text-xs text-on-surface-variant">{item.pharmacyAddress}</p>
                    <p className="text-xs font-medium text-primary mt-1">
                      {mode === "Generic" ? item.genericName : item.brandName} · {item.strength}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-editorial text-2xl font-semibold text-on-surface">{item.estPrice}</p>
                    <p className="text-[11px] text-on-surface-variant">Est. Copay</p>
                  </div>
                </div>

                <DataSourcePill source={item.source} lastUpdated={item.lastUpdated} />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant/25">
                  <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {item.unitsRemaining} units
                    </span>
                    {item.deliveryAvailable && (
                      <span className="inline-flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5" /> Delivery option
                      </span>
                    )}
                  </div>

                  {requested ? (
                    <Badge tone="secondary">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Requested · Awaiting Confirmation
                    </Badge>
                  ) : (
                    <Button size="sm" onClick={() => handleRequestAvailability(item)}>
                      Request Availability Check
                    </Button>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}

