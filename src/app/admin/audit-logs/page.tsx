"use client";

import React from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, PageHeader } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate } from "@/lib/format";
import type { AuditLog } from "@/types";

export default function AdminAuditLogsPage() {
  const auditLogs = useCygenixStore((s) => s.auditLogs);

  const columns: DataColumn<AuditLog>[] = [
    { key: "date", header: "Timestamp", sortable: true, sortValue: (a) => a.createdAt, render: (a) => <span className="text-[12px] tabular-nums">{formatDate(a.createdAt)}</span> },
    { key: "actor", header: "Actor", render: (a) => <div><p className="font-semibold text-[12px]">{a.actorName}</p><p className="text-[10px] text-muted-brown">{a.actorRole}</p></div> },
    { key: "category", header: "Category", render: (a) => <Badge tone="neutral">{a.category}</Badge> },
    { key: "action", header: "Action", render: (a) => <span className="text-[13px] font-medium">{a.action}</span> },
    { key: "target", header: "Target", render: (a) => <span className="text-[12px] text-muted-brown">{a.target}</span> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Compliance" title="Audit Logs" description="Chronological record of authentication, credit ledger, withdrawal, verification, and settings events." />
      <DataTable data={auditLogs} columns={columns} pageSize={12} searchPlaceholder="Search actor, action, or target..." searchKeys={(a) => `${a.actorName} ${a.action} ${a.target} ${a.category}`} />
    </div>
  );
}
