"use client";

import React from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { PageHeader, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate } from "@/lib/format";
import type { Proposal } from "@/types";

export default function AdminProposalsPage() {
  const proposals = useCygenixStore((s) => s.proposals);

  const columns: DataColumn<Proposal>[] = [
    { key: "project", header: "Project", render: (p) => <div><p className="font-semibold">{p.projectTitle}</p><p className="text-[11px] text-muted-brown">{p.businessName}</p></div> },
    { key: "freelancer", header: "Contributor", sortable: true, sortValue: (p) => p.freelancerName, render: (p) => p.freelancerName },
    { key: "credits", header: "Proposed", align: "right", sortable: true, sortValue: (p) => p.proposedCredits, render: (p) => <span className="font-semibold tabular-nums">{p.proposedCredits} Cr</span> },
    { key: "days", header: "Days", align: "right", render: (p) => `${p.deliveryDays}d` },
    { key: "status", header: "Status", render: (p) => <StatusBadge status={p.status} /> },
    { key: "date", header: "Date", render: (p) => <span className="text-[12px] tabular-nums">{formatDate(p.createdAt)}</span> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Matching Activity" title="Proposal Monitoring" description={`All ${proposals.length} proposals across active and completed requirements.`} />
      <DataTable data={proposals} columns={columns} pageSize={10} searchPlaceholder="Search proposal, freelancer, or business..." searchKeys={(p) => `${p.projectTitle} ${p.freelancerName} ${p.businessName} ${p.status}`} />
    </div>
  );
}
