"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Package, Pill, Search } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { AvailabilityRequest, MedicineListing } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";

export default function PharmacyDashboardPage() {
  const { showToast } = useToast();
  const [inventory, setInventory] = useState<MedicineListing[]>([]);
  const [requests, setRequests] = useState<AvailabilityRequest[]>([]);
  const [search, setSearch] = useState("");
  const [editItem, setEditItem] = useState<MedicineListing | null>(null);
  const [editUnits, setEditUnits] = useState<number>(0);

  useEffect(() => {
    careBridgeApi.getMedicines().then((res) => setInventory(res.data));
    careBridgeApi.getAvailabilityRequests().then((res) => setRequests(res.data));
  }, []);

  const filteredInv = inventory.filter(
    (m) =>
      !search.trim() ||
      m.brandName.toLowerCase().includes(search.toLowerCase()) ||
      m.genericName.toLowerCase().includes(search.toLowerCase()) ||
      m.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleRequestAction = (id: string, status: AvailabilityRequest["status"]) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast({ type: "success", title: `Availability request marked ${status} (Demo)` });
  };

  const handleSaveStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    const safeUnits = Math.max(0, editUnits);
    const nextStatus: MedicineListing["stockStatus"] =
      safeUnits === 0 ? "Out of Stock" : safeUnits < 15 ? "Low Stock" : "In Stock";
    setInventory((prev) =>
      prev.map((m) =>
        m.id === editItem.id
          ? { ...m, unitsRemaining: safeUnits, stockStatus: nextStatus, lastUpdated: "Just now" }
          : m
      )
    );
    setEditItem(null);
    showToast({
      type: "success",
      title: `Updated ${editItem.genericName} stock to ${safeUnits} units (Demo)`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="secondary" className="mb-2">Provider-Reported Dispensary · CarePlus Pharmacy</Badge>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
            Pharmacy &amp; Inventory
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
            <Package className="w-4 h-4 text-primary" />
            <div>
              <p className="text-[10px] text-on-surface-variant">Active SKUs</p>
              <p className="font-editorial text-lg font-semibold text-on-surface">1,248</p>
            </div>
          </div>
          <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-error" />
            <div>
              <p className="text-[10px] text-on-surface-variant">Low-Stock Alerts</p>
              <p className="font-editorial text-lg font-semibold text-error">
                {inventory.filter((i) => i.stockStatus !== "In Stock").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stitch 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Medicine Stock Levels */}
        <GlassCard strong className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-on-surface">Live Medicine Stock</h2>
              <p className="text-xs text-on-surface-variant">Click Update Stock to modify demo inventory</p>
            </div>
            <Link href="/pharmacy/inventory" className="text-xs font-semibold text-primary hover:underline">
              Full Editor →
            </Link>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-primary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medication, SKU, or dosage..."
              aria-label="Search pharmacy inventory"
              className="w-full rounded-full bg-surface-low border border-outline-variant/40 pl-9 pr-4 py-2 text-xs text-on-surface"
            />
          </div>

          <div className="space-y-3">
            {filteredInv.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-surface-container/75 p-3.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-on-surface truncate">{item.genericName}</p>
                    <Badge tone={item.stockStatus === "In Stock" ? "secondary" : "error"}>
                      {item.stockStatus}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-on-surface-variant">
                    SKU: {item.sku} · {item.unitsRemaining} units · {item.estPrice}
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={() => {
                    setEditItem(item);
                    setEditUnits(item.unitsRemaining);
                  }}
                >
                  Update Stock
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Center Formulation Visual + Fulfillment Queue */}
        <div className="lg:col-span-3 space-y-5">
          <GlassCard strong className="p-3 space-y-3">
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <img
                src="/images/stitch/carebridge_pharmacy_dashboard_inventory/img-0.jpg"
                alt="3D formulation cold-chain visual"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 glass-panel-strong rounded-full px-2.5 py-1 text-[10px] font-semibold text-on-surface">
                Cold-Chain 2–8°C
              </span>
            </div>
            <div className="px-1">
              <p className="text-[11px] text-on-surface-variant">3D Formulation View</p>
              <p className="font-editorial text-lg font-semibold text-on-surface inline-flex items-center gap-1.5">
                <Pill className="w-4 h-4 text-primary" /> Cardiovascular Compound
              </p>
            </div>
          </GlassCard>

          <GlassCard strong className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-on-surface">Fulfillment Queue</h3>
              <Badge tone="tertiary">3 Active</Badge>
            </div>
            {[
              { rx: "RX-88412 · M. Chen", med: "Apixaban 5mg · 60 tabs", st: "Verifying" },
              { rx: "RX-88415 · S. Patel", med: "Atorvastatin 20mg · 30 tabs", st: "Dispensing" },
              { rx: "RX-88419 · L. Gomez", med: "Lisinopril 10mg · 90 tabs", st: "Queued" },
            ].map((q) => (
              <div key={q.rx} className="rounded-2xl bg-surface-container/75 p-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-on-surface">{q.rx}</p>
                  <p className="text-[11px] text-on-surface-variant">{q.med}</p>
                </div>
                <Badge tone="neutral">{q.st}</Badge>
              </div>
            ))}
          </GlassCard>
        </div>

        {/* Right Column: Patient Availability Requests */}
        <GlassCard strong className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-on-surface">Availability Requests</h2>
              <p className="text-xs text-on-surface-variant">Pre-visit checks (not reservations until confirmed)</p>
            </div>
            <Badge tone="primary">{requests.length}</Badge>
          </div>

          <div className="space-y-3">
            {requests.map((req) => (
              <div key={req.id} className="rounded-2xl bg-surface-container/75 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{req.patientName}</p>
                    <p className="text-xs text-primary font-medium">Requested: {req.medicineName}</p>
                    <p className="text-[11px] text-on-surface-variant">{req.pickupWindow}</p>
                  </div>
                  <Badge
                    tone={
                      req.status === "Confirmed Available"
                        ? "secondary"
                        : req.status === "Alternative Suggested"
                        ? "tertiary"
                        : "neutral"
                    }
                  >
                    {req.status === "Pending Confirmation" ? req.requestedAt : req.status}
                  </Badge>
                </div>

                {req.status === "Pending Confirmation" ? (
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => handleRequestAction(req.id, "Confirmed Available")}>
                      Confirm Available
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1"
                      onClick={() => handleRequestAction(req.id, "Alternative Suggested")}
                    >
                      Suggest Alternative
                    </Button>
                  </div>
                ) : (
                  <p className="text-xs font-semibold text-secondary inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {req.status}
                  </p>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <Modal
        open={Boolean(editItem)}
        onClose={() => setEditItem(null)}
        title={`Update Stock · ${editItem?.genericName ?? ""}`}
        subtitle="Stock counts cannot be negative."
      >
        <form onSubmit={handleSaveStock} className="space-y-4">
          <label className="block text-xs font-medium text-on-surface-variant">
            Units Remaining (Non-negative)
            <input
              type="number"
              min={0}
              value={editUnits}
              onChange={(e) => setEditUnits(Math.max(0, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-4 py-2.5 text-sm text-on-surface"
            />
          </label>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setEditItem(null)}>Cancel</Button>
            <Button type="submit">Save Stock</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

