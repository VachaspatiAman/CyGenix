"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Button, Card, PageHeader, ProgressBar, StatusBadge, Tabs } from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function BusinessContractsPage() {
  const contracts = useCygenixStore((s) => s.contracts);
  const [tab, setTab] = useState<"all" | "active" | "in_review" | "completed" | "disputed">("all");
  const filtered = contracts.filter((c) => tab === "all" || c.status === tab);

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow="My Workspace & Contracts"
        title="Active Contracts"
        description="Track milestones, review submitted deliverables, release escrow credits, or request revisions."
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: contracts.length },
          { value: "active", label: "Active", count: contracts.filter((c) => c.status === "active").length },
          { value: "in_review", label: "In Review", count: contracts.filter((c) => c.status === "in_review").length },
          { value: "completed", label: "Completed", count: contracts.filter((c) => c.status === "completed").length },
          { value: "disputed", label: "Disputed", count: contracts.filter((c) => c.status === "disputed").length },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <Card key={c.id} className="p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar src={c.freelancerAvatar} name={c.freelancerName} size="lg" />
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-primary tabular-nums">{c.code}</span>
                  <h2 className="font-headline text-[20px] font-semibold text-deep-espresso truncate">
                    {c.projectTitle}
                  </h2>
                  <p className="text-[12px] text-muted-brown">{c.freelancerName}</p>
                </div>
              </div>
              <StatusBadge status={c.status} />
            </div>

            <div className="flex items-center gap-3">
              <ProgressBar value={c.progress} />
              <span className="text-[12px] font-semibold text-deep-espresso tabular-nums">{c.progress}%</span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border-beige text-[12px]">
              <div><span className="text-[10px] text-muted-brown block">Escrow</span><strong className="tabular-nums">{c.escrowCredits} Cr</strong></div>
              <div><span className="text-[10px] text-muted-brown block">Released</span><strong className="tabular-nums text-success">{c.releasedCredits} Cr</strong></div>
              <div><span className="text-[10px] text-muted-brown block">Deadline</span><strong>{formatDate(c.deadline)}</strong></div>
            </div>

            <div className="flex justify-end">
              <Link href={`/business/contracts/${c.id}`}>
                <Button size="sm">
                  Open Workspace <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
