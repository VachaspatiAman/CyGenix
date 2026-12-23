"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, PageHeader, StatCard, StatusBadge, Tabs } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate, formatInr } from "@/lib/format";
import type { WithdrawalRequest } from "@/types";

export default function AdminWithdrawalsPage() {
  const withdrawals = useCygenixStore((s) => s.withdrawals);
  const processWithdrawal = useCygenixStore((s) => s.processWithdrawal);
  const [tab, setTab] = useState<"all" | "pending" | "approved" | "settled" | "rejected">("all");

  const filtered = withdrawals.filter((w) => tab === "all" || w.status === tab);

  const columns: DataColumn<WithdrawalRequest>[] = [
    { key: "ref", header: "Reference", render: (w) => <span className="font-mono text-[11px] font-semibold">{w.reference}</span> },
    { key: "fl", header: "Freelancer", render: (w) => <div><p className="font-semibold text-[12px]">{w.freelancerName}</p><p className="text-[11px] text-muted-brown">{w.destination}</p></div> },
    { key: "date", header: "Requested", sortable: true, sortValue: (w) => w.requestedAt, render: (w) => <span className="text-[12px] tabular-nums">{formatDate(w.requestedAt)}</span> },
    { key: "credits", header: "Amount", align: "right", sortable: true, sortValue: (w) => w.credits, render: (w) => <div className="text-right"><p className="font-semibold tabular-nums">{w.credits} Cr</p><p className="text-[10px] text-muted-brown tabular-nums">{formatInr(w.inrAmount)}</p></div> },
    { key: "status", header: "Status", render: (w) => <StatusBadge status={w.status} /> },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (w) => (
        <div className="inline-flex gap-1.5">
          {w.status === "pending" && (
            <>
              <Button size="sm" variant="secondary" onClick={() => toast.success(processWithdrawal(w.id, "approve").message)}>Approve</Button>
              <Button size="sm" onClick={() => toast.success(processWithdrawal(w.id, "settle").message)}>Settle</Button>
              <Button size="sm" variant="danger" onClick={() => toast.info(processWithdrawal(w.id, "reject").message)}>Reject</Button>
            </>
          )}
          {w.status === "approved" && (
            <>
              <Button size="sm" onClick={() => toast.success(processWithdrawal(w.id, "settle").message)}>Mark Settled</Button>
              <Button size="sm" variant="danger" onClick={() => toast.info(processWithdrawal(w.id, "reject").message)}>Reject</Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Payout Operations" title="Withdrawal Approvals" description="Review freelancer payout requests. Rejecting automatically restores credits to the freelancer's available earnings." />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Pending Requests" value={withdrawals.filter((w) => w.status === "pending").length} accent />
        <StatCard label="Approved" value={withdrawals.filter((w) => w.status === "approved").length} />
        <StatCard label="Settled" value={withdrawals.filter((w) => w.status === "settled").length} />
        <StatCard label="Rejected & Refunded" value={withdrawals.filter((w) => w.status === "rejected").length} />
      </section>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: withdrawals.length },
          { value: "pending", label: "Pending", count: withdrawals.filter((w) => w.status === "pending").length },
          { value: "approved", label: "Approved" },
          { value: "settled", label: "Settled" },
          { value: "rejected", label: "Rejected" },
        ]}
      />

      <DataTable data={filtered} columns={columns} pageSize={10} searchPlaceholder="Search reference, contributor, or destination..." searchKeys={(w) => `${w.reference} ${w.freelancerName} ${w.destination} ${w.status}`} />
    </div>
  );
}
