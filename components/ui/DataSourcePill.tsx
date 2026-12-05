import React from "react";
import { Clock, ShieldAlert } from "lucide-react";
import type { DataFreshnessSource } from "@/types/carebridge";

export function DataSourcePill({
  source,
  lastUpdated,
}: {
  source: DataFreshnessSource;
  lastUpdated: string;
}) {
  const labelMap: Record<DataFreshnessSource, string> = {
    DEMO: "DEMO DATA",
    PROVIDER_REPORTED: "Provider-Reported (Demo)",
    PATIENT_CONFIRMED: "Patient Confirmed",
    UNVERIFIED_EXTRACTION: "Unverified Extraction",
  };

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container/85 border border-outline-variant/40 px-2.5 py-0.5 text-[11px] font-medium text-on-surface-variant">
      <ShieldAlert className="w-3 h-3 text-primary" />
      <span>{labelMap[source]}</span>
      <span className="opacity-50">·</span>
      <Clock className="w-3 h-3" />
      <span>{lastUpdated}</span>
    </span>
  );
}

