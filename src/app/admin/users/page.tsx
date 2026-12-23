"use client";

import React, { useMemo } from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, PageHeader, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate } from "@/lib/format";

interface UnifiedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  city: string;
  status: string;
  verification: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const businesses = useCygenixStore((s) => s.businesses);
  const freelancers = useCygenixStore((s) => s.freelancers);

  const users = useMemo<UnifiedUser[]>(() => {
    return [
      { id: "admin-1", name: "CyGenix Admin", email: "admin@cygenix.demo", role: "SUPER_ADMIN", city: "Bengaluru", status: "active", verification: "verified", createdAt: "2026-09-01T00:00:00Z" },
      ...businesses.map((b) => ({ id: b.id, name: b.companyName, email: b.email, role: "BUSINESS", city: b.city, status: b.status, verification: b.verification, createdAt: b.createdAt })),
      ...freelancers.map((f) => ({ id: f.id, name: f.name, email: f.email, role: "FREELANCER", city: f.city, status: f.status, verification: f.verification, createdAt: f.createdAt })),
    ];
  }, [businesses, freelancers]);

  const columns: DataColumn<UnifiedUser>[] = [
    { key: "name", header: "Account", sortable: true, sortValue: (u) => u.name, render: (u) => <div><p className="font-semibold">{u.name}</p><p className="text-[11px] text-muted-brown">{u.email}</p></div> },
    { key: "role", header: "Role", render: (u) => <Badge tone={u.role === "SUPER_ADMIN" ? "dark" : u.role === "BUSINESS" ? "primary" : "neutral"}>{u.role}</Badge> },
    { key: "city", header: "City", render: (u) => u.city },
    { key: "verification", header: "Verification", render: (u) => <StatusBadge status={u.verification} /> },
    { key: "status", header: "Status", render: (u) => <StatusBadge status={u.status} /> },
    { key: "createdAt", header: "Joined", sortable: true, sortValue: (u) => u.createdAt, render: (u) => <span className="tabular-nums text-[12px]">{formatDate(u.createdAt)}</span> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Directory" title="All Users" description={`Unified directory covering ${users.length} demo platform accounts.`} />
      <DataTable data={users} columns={columns} pageSize={12} searchPlaceholder="Search name, email, role, or city..." searchKeys={(u) => `${u.name} ${u.email} ${u.role} ${u.city}`} />
    </div>
  );
}
