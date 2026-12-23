"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, PageHeader, StatusBadge, Tabs } from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function FreelancerProposalsPage() {
  const proposals = useCygenixStore((s) => s.proposals);
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const withdrawProposal = useCygenixStore((s) => s.withdrawProposal);
  const [tab, setTab] = useState<"all" | "pending" | "shortlisted" | "accepted" | "rejected" | "withdrawn">("all");

  const mine = proposals.filter((p) => p.freelancerId === activeFl.id || p.freelancerId === "fl-1");
  const filtered = mine.filter((p) => tab === "all" || p.status === tab);

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow="05 · Applications"
        title="My Applications"
        description="Track submitted proposals, shortlists, accepted offers, and credit bids."
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: mine.length },
          { value: "pending", label: "Pending" },
          { value: "shortlisted", label: "Shortlisted" },
          { value: "accepted", label: "Accepted" },
          { value: "rejected", label: "Rejected" },
        ]}
      />

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((p) => (
          <Card key={p.id} className="p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold text-primary">{p.businessName}</p>
                <h2 className="cy-headline-sm text-deep-espresso">{p.projectTitle}</h2>
                <p className="text-[12px] text-muted-brown mt-0.5">Submitted {formatDate(p.createdAt)} · {p.deliveryDays} days delivery</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <StatusBadge status={p.status} />
                <span className="font-metric text-[18px] font-semibold tabular-nums">{p.proposedCredits} Cr</span>
              </div>
            </div>
            <p className="text-[13px] text-muted-brown">{p.coverLetter}</p>
            {(p.status === "pending" || p.status === "shortlisted") && (
              <div className="flex justify-end pt-2 border-t border-border-beige">
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    const res = withdrawProposal(p.id);
                    toast.info(res.message);
                  }}
                >
                  Withdraw Proposal
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
