"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, Button, Card, PageHeader, StatCard, StatusBadge, Tabs } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate, formatInr } from "@/lib/format";
import type { CreditTransaction } from "@/types";

export default function AdminCreditsPage() {
  const transactions = useCygenixStore((s) => s.transactions);
  const packages = useCygenixStore((s) => s.creditPackages);
  const updateCreditPackage = useCygenixStore((s) => s.updateCreditPackage);
  const businesses = useCygenixStore((s) => s.businesses);
  const [filter, setFilter] = useState<"all" | "purchase" | "spend" | "earn" | "withdrawal" | "refund">("all");

  const filtered = transactions.filter((t) => filter === "all" || t.type === filter);
  const totalPurchased = businesses.reduce((a, b) => a + b.purchasedCredits, 0);
  const totalReserved = businesses.reduce((a, b) => a + b.reservedCredits, 0);
  const totalSpent = businesses.reduce((a, b) => a + b.spentCredits, 0);

  const columns: DataColumn<CreditTransaction>[] = [
    { key: "id", header: "ID", render: (t) => <span className="font-mono text-[11px]">{t.id}</span> },
    { key: "date", header: "Date", sortable: true, sortValue: (t) => t.date, render: (t) => <span className="tabular-nums text-[12px]">{formatDate(t.date)}</span> },
    { key: "user", header: "Account", render: (t) => <div><p className="font-semibold text-[12px]">{t.userName}</p><p className="text-[10px] text-muted-brown">{t.role}</p></div> },
    { key: "description", header: "Description", render: (t) => <span className="text-[12px]">{t.description}</span> },
    { key: "type", header: "Type", render: (t) => <Badge tone="neutral">{t.type.replace(/_/g, " ")}</Badge> },
    { key: "status", header: "Status", render: (t) => <StatusBadge status={t.status} /> },
    {
      key: "amount",
      header: "Credits",
      align: "right",
      sortable: true,
      sortValue: (t) => t.amount,
      render: (t) => (
        <span className={`font-semibold tabular-nums ${t.direction === "in" ? "text-success" : "text-deep-espresso"}`}>
          {t.direction === "in" ? "+" : "-"}{t.amount} Cr
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Ledger" title="Credit Management & Ledger" description={`Monitor all ${transactions.length} credit ledger entries and active credit packages.`} />

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Credits Purchased" value={`${totalPurchased.toLocaleString("en-IN")} Cr`} accent />
        <StatCard label="Total Reserved in Escrow" value={`${totalReserved.toLocaleString("en-IN")} Cr`} />
        <StatCard label="Total Spent on Deliverables" value={`${totalSpent.toLocaleString("en-IN")} Cr`} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="cy-headline-sm text-deep-espresso">Credit Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages.map((p) => (
            <Card key={p.id} className="p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-primary">{p.name}</span>
                <StatusBadge status={p.active ? "active" : "paused"} />
              </div>
              <p className="font-metric text-[22px] font-semibold tabular-nums">{p.credits} Cr {p.bonusCredits > 0 ? `(+${p.bonusCredits})` : ""}</p>
              <p className="text-[12px] text-muted-brown">{formatInr(p.priceInr)}</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateCreditPackage(p.id, { active: !p.active });
                  toast.success(`${p.name} ${p.active ? "paused" : "activated"}.`);
                }}
              >
                {p.active ? "Pause Package" : "Activate Package"}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <Tabs
          value={filter}
          onChange={setFilter}
          items={[
            { value: "all", label: "All", count: transactions.length },
            { value: "purchase", label: "Purchases" },
            { value: "spend", label: "Spend" },
            { value: "earn", label: "Earnings" },
            { value: "withdrawal", label: "Withdrawals" },
            { value: "refund", label: "Refunds" },
          ]}
        />
        <DataTable data={filtered} columns={columns} pageSize={10} searchPlaceholder="Search ID, account, or description..." searchKeys={(t) => `${t.id} ${t.userName} ${t.description} ${t.type}`} />
      </section>
    </div>
  );
}
