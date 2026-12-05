"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { MedicineListing } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataSourcePill } from "@/components/ui/DataSourcePill";
import { useToast } from "@/components/ui/ToastProvider";

export default function PharmacyInventoryPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<MedicineListing[]>([]);

  useEffect(() => {
    careBridgeApi.getMedicines().then((res) => setItems(res.data));
  }, []);

  const updateItem = (id: string, units: number, price: string) => {
    const safeUnits = Math.max(0, units);
    const status: MedicineListing["stockStatus"] =
      safeUnits === 0 ? "Out of Stock" : safeUnits < 15 ? "Low Stock" : "In Stock";
    setItems((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, unitsRemaining: safeUnits, estPrice: price, stockStatus: status, lastUpdated: "Just now" } : m
      )
    );
    showToast({ type: "success", title: "Inventory & pricing saved (Demo)" });
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="primary" className="mb-2">Provider-Reported Stock &amp; Pricing (Demo)</Badge>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
          Stock &amp; Price Management
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item) => (
          <InventoryCard key={item.id} item={item} onSave={updateItem} />
        ))}
      </div>
    </div>
  );
}

function InventoryCard({
  item,
  onSave,
}: {
  item: MedicineListing;
  onSave: (id: string, units: number, price: string) => void;
}) {
  const [units, setUnits] = useState(item.unitsRemaining);
  const [price, setPrice] = useState(item.estPrice);

  return (
    <GlassCard strong className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-on-surface">{item.brandName}</h2>
          <p className="text-xs text-on-surface-variant">
            SKU {item.sku} · {item.strength}
          </p>
        </div>
        <Badge tone={item.stockStatus === "In Stock" ? "secondary" : "error"}>{item.stockStatus}</Badge>
      </div>

      <DataSourcePill source={item.source} lastUpdated={item.lastUpdated} />

      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs font-medium text-on-surface-variant">
          Units Remaining
          <input
            type="number"
            min={0}
            value={units}
            onChange={(e) => setUnits(Math.max(0, Number(e.target.value)))}
            className="mt-1 w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-3 py-2 text-sm text-on-surface"
          />
        </label>
        <label className="text-xs font-medium text-on-surface-variant">
          Est. Price
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 w-full rounded-2xl bg-surface-low border border-outline-variant/45 px-3 py-2 text-sm text-on-surface"
          />
        </label>
      </div>

      <Button size="sm" onClick={() => onSave(item.id, units, price)}>
        <Save className="w-3.5 h-3.5" /> Save Changes
      </Button>
    </GlassCard>
  );
}

