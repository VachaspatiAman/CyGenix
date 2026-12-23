"use client";

import React from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, PageHeader, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate } from "@/lib/format";
import type { Project } from "@/types";

export default function AdminProjectsPage() {
  const projects = useCygenixStore((s) => s.projects);

  const columns: DataColumn<Project>[] = [
    { key: "code", header: "Code", render: (p) => <span className="font-mono text-[11px] text-primary font-semibold">{p.code}</span> },
    { key: "title", header: "Requirement", sortable: true, sortValue: (p) => p.title, render: (p) => <div><p className="font-semibold text-deep-espresso">{p.title}</p><p className="text-[11px] text-muted-brown">{p.businessName} · {p.city}</p></div> },
    { key: "category", header: "Category", render: (p) => <Badge tone="neutral">{p.category}</Badge> },
    { key: "budget", header: "Budget", align: "right", sortable: true, sortValue: (p) => p.budgetCredits, render: (p) => <span className="font-semibold tabular-nums">{p.budgetCredits} Cr</span> },
    { key: "proposals", header: "Bids", align: "right", render: (p) => p.proposalCount },
    { key: "status", header: "Status", render: (p) => <StatusBadge status={p.status} /> },
    { key: "deadline", header: "Deadline", render: (p) => <span className="text-[12px] tabular-nums">{formatDate(p.deadline)}</span> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Operations" title="Project Monitoring" description={`Live visibility across all ${projects.length} requirements posted on CyGenix.`} />
      <DataTable data={projects} columns={columns} pageSize={10} searchPlaceholder="Search project code, business, or title..." searchKeys={(p) => `${p.code} ${p.title} ${p.businessName} ${p.category}`} />
    </div>
  );
}
