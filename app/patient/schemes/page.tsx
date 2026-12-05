"use client";

import React, { useEffect, useState } from "react";
import { CheckSquare, ExternalLink, Info, Landmark, Search } from "lucide-react";
import { careBridgeApi } from "@/lib/api/services";
import type { GovernmentScheme } from "@/types/carebridge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export default function SchemesNavigatorPage() {
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    careBridgeApi.getSchemes().then((res) => setSchemes(res.data));
  }, []);

  const filtered = schemes.filter((s) => {
    const q = query.toLowerCase();
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.shortCode.toLowerCase().includes(q);
    const matchCat = category === "All" || s.category === category;
    return matchQ && matchCat;
  });

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="primary" className="mb-2">Government Healthcare Scheme Navigator</Badge>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-on-surface">
          Healthcare Scheme Navigator
        </h1>
        <p className="text-sm text-on-surface-variant mt-1 max-w-2xl">
          Compare public healthcare scheme coverage, eligibility criteria, required documents, and official portals. CareBridge does not determine or grant official eligibility approval.
        </p>
      </div>

      <div className="rounded-2xl bg-primary-fixed/50 border border-primary/20 p-4 flex items-start gap-2.5 text-xs text-on-surface">
        <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <span>
          Guidance notice: Always verify final enrollment and benefit applicability on the linked official government portal or at an empaneled facility helpdesk.
        </span>
      </div>

      <GlassCard strong className="p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search schemes (PMJAY, Janaushadhi, Maternal, Senior)..."
            aria-label="Search government schemes"
            className="w-full rounded-full bg-surface-low border border-outline-variant/40 pl-10 pr-4 py-2 text-sm text-on-surface"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["All", "National", "Maternal & Child", "Senior Care"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                category === cat ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface-variant"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((s) => (
          <GlassCard key={s.id} strong className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <Landmark className="w-4 h-4" /> {s.shortCode}
                </span>
                <Badge tone="secondary">{s.category}</Badge>
              </div>
              <h2 className="font-editorial text-xl font-semibold text-on-surface">{s.name}</h2>
              <div className="rounded-2xl bg-primary-fixed/45 px-3.5 py-2 text-xs font-semibold text-primary">
                {s.coverage}
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">{s.summary}</p>

              <div>
                <p className="text-xs font-semibold text-on-surface mb-1">Indicative Eligibility Criteria</p>
                <ul className="list-disc list-inside text-xs text-on-surface-variant space-y-1">
                  {s.eligibilityCriteria.map((ec) => (
                    <li key={ec}>{ec}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-on-surface mb-1.5 flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5 text-secondary" /> Document Readiness Checklist
                </p>
                <div className="space-y-1.5">
                  {s.requiredDocuments.map((doc) => {
                    const key = `${s.id}:${doc}`;
                    return (
                      <label key={key} className="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(checkedDocs[key])}
                          onChange={(e) => setCheckedDocs((prev) => ({ ...prev, [key]: e.target.checked }))}
                          className="rounded border-outline-variant text-primary"
                        />
                        <span>{doc}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <a
              href={s.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2.5 text-xs font-semibold hover:bg-primary-container transition-colors"
            >
              Visit Official Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

