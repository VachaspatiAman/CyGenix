"use client";

import React from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Button, PageHeader, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import type { FreelancerProfile } from "@/types";

export default function AdminFreelancersPage() {
  const freelancers = useCygenixStore((s) => s.freelancers);
  const setFreelancerStatus = useCygenixStore((s) => s.setFreelancerStatus);

  const columns: DataColumn<FreelancerProfile>[] = [
    {
      key: "name",
      header: "Contributor",
      sortable: true,
      sortValue: (f) => f.name,
      render: (f) => (
        <div className="flex items-center gap-2.5">
          <Avatar src={f.avatar} name={f.name} size="sm" />
          <div>
            <p className="font-semibold text-deep-espresso">{f.name}</p>
            <p className="text-[11px] text-muted-brown">{f.title} · {f.city}</p>
          </div>
        </div>
      ),
    },
    { key: "rating", header: "Rating", sortable: true, sortValue: (f) => f.rating, render: (f) => <span className="font-semibold text-primary">{f.rating.toFixed(1)} ★</span> },
    { key: "earnings", header: "Available / Lifetime", align: "right", sortable: true, sortValue: (f) => f.lifetimeEarnings, render: (f) => <span className="tabular-nums font-semibold">{f.availableEarnings} / {f.lifetimeEarnings} Cr</span> },
    { key: "verification", header: "Verification", render: (f) => <StatusBadge status={f.verification} /> },
    { key: "status", header: "Status", render: (f) => <StatusBadge status={f.status} /> },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (f) => (
        <div className="inline-flex gap-1.5">
          {f.verification !== "verified" && (
            <Button size="sm" variant="secondary" onClick={() => { setFreelancerStatus(f.id, "active", "verified"); toast.success(`Verified ${f.name}.`); }}>
              Verify
            </Button>
          )}
          {f.status === "suspended" ? (
            <Button size="sm" onClick={() => { setFreelancerStatus(f.id, "active"); toast.success(`Activated ${f.name}.`); }}>
              Activate
            </Button>
          ) : (
            <Button size="sm" variant="danger" onClick={() => { setFreelancerStatus(f.id, "suspended"); toast.info(`Suspended ${f.name}.`); }}>
              Suspend
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Talent Operations" title="Freelancer Management" description={`Review earnings, verification states, and account status for all ${freelancers.length} contributors.`} />
      <DataTable data={freelancers} columns={columns} pageSize={10} searchPlaceholder="Search contributor, role, or city..." searchKeys={(f) => `${f.name} ${f.title} ${f.city} ${f.skills.join(" ")}`} />
    </div>
  );
}
