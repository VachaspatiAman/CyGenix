"use client";

import React from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { PageHeader, ProgressBar, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import type { Contract } from "@/types";

export default function AdminContractsPage() {
  const contracts = useCygenixStore((s) => s.contracts);

  const columns: DataColumn<Contract>[] = [
    { key: "code", header: "Workspace", render: (c) => <span className="font-mono text-[11px] font-semibold text-primary">{c.code}</span> },
    { key: "project", header: "Project & Parties", render: (c) => <div><p className="font-semibold">{c.projectTitle}</p><p className="text-[11px] text-muted-brown">{c.businessName} → {c.freelancerName}</p></div> },
    { key: "progress", header: "Progress", render: (c) => <div className="w-28 flex items-center gap-2"><ProgressBar value={c.progress} /><span className="text-[11px] tabular-nums">{c.progress}%</span></div> },
    { key: "escrow", header: "Escrow / Released", align: "right", render: (c) => <span className="tabular-nums font-semibold">{c.escrowCredits} / {c.releasedCredits} Cr</span> },
    { key: "status", header: "Status", render: (c) => <StatusBadge status={c.status} /> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Escrow Workspaces" title="Contract Monitoring" description={`Track active milestones and escrow balances across all ${contracts.length} contracts.`} />
      <DataTable data={contracts} columns={columns} pageSize={10} searchPlaceholder="Search workspace code or party..." searchKeys={(c) => `${c.code} ${c.projectTitle} ${c.businessName} ${c.freelancerName}`} />
    </div>
  );
}
