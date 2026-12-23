"use client";

import React from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, PageHeader, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import type { BusinessProfile } from "@/types";

export default function AdminBusinessesPage() {
  const businesses = useCygenixStore((s) => s.businesses);
  const setBusinessStatus = useCygenixStore((s) => s.setBusinessStatus);

  const columns: DataColumn<BusinessProfile>[] = [
    {
      key: "company",
      header: "Business",
      sortable: true,
      sortValue: (b) => b.companyName,
      render: (b) => (
        <div>
          <p className="font-semibold text-deep-espresso">{b.companyName}</p>
          <p className="text-[11px] text-muted-brown">{b.contactName} · {b.city}</p>
        </div>
      ),
    },
    { key: "industry", header: "Industry", render: (b) => <span className="text-[12px] text-muted-brown">{b.industry}</span> },
    { key: "credits", header: "Available / Reserved", align: "right", sortable: true, sortValue: (b) => b.availableCredits, render: (b) => <span className="tabular-nums font-semibold">{b.availableCredits} / {b.reservedCredits} Cr</span> },
    { key: "spent", header: "Spent", align: "right", sortable: true, sortValue: (b) => b.spentCredits, render: (b) => <span className="tabular-nums">{b.spentCredits} Cr</span> },
    { key: "verification", header: "Verification", render: (b) => <StatusBadge status={b.verification} /> },
    { key: "status", header: "Status", render: (b) => <StatusBadge status={b.status} /> },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (b) => (
        <div className="inline-flex gap-1.5">
          {b.verification !== "verified" && (
            <Button size="sm" variant="secondary" onClick={() => { setBusinessStatus(b.id, "active", "verified"); toast.success(`Verified ${b.companyName}.`); }}>
              Verify
            </Button>
          )}
          {b.status === "suspended" ? (
            <Button size="sm" onClick={() => { setBusinessStatus(b.id, "active"); toast.success(`Activated ${b.companyName}.`); }}>
              Activate
            </Button>
          ) : (
            <Button size="sm" variant="danger" onClick={() => { setBusinessStatus(b.id, "suspended"); toast.info(`Suspended ${b.companyName}.`); }}>
              Suspend
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Account Management" title="Business Management" description={`Monitor, verify, suspend, or activate all ${businesses.length} registered businesses.`} />
      <DataTable data={businesses} columns={columns} pageSize={10} searchPlaceholder="Search company, city, or GSTIN..." searchKeys={(b) => `${b.companyName} ${b.contactName} ${b.city} ${b.gstin}`} />
    </div>
  );
}
