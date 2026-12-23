"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Star } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Button, Card, PageHeader, StatusBadge, Tabs } from "@/components/ui";

export default function BusinessProposalsPage() {
  const router = useRouter();
  const proposals = useCygenixStore((s) => s.proposals);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const acceptProposal = useCygenixStore((s) => s.acceptProposal);
  const shortlistProposal = useCygenixStore((s) => s.shortlistProposal);
  const rejectProposal = useCygenixStore((s) => s.rejectProposal);

  const [tab, setTab] = useState<"all" | "pending" | "shortlisted" | "accepted" | "rejected">("all");
  const filtered = proposals.filter((p) => tab === "all" || p.status === tab);

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow="Review Proposals"
        title="Review Proposals"
        description={`Compare contributor bids, shortlist favorites, and accept with atomic escrow reservation. Available: ${activeBiz.availableCredits} Cr.`}
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: proposals.length },
          { value: "pending", label: "Pending", count: proposals.filter((p) => p.status === "pending").length },
          { value: "shortlisted", label: "Shortlisted", count: proposals.filter((p) => p.status === "shortlisted").length },
          { value: "accepted", label: "Accepted", count: proposals.filter((p) => p.status === "accepted").length },
          { value: "rejected", label: "Rejected", count: proposals.filter((p) => p.status === "rejected").length },
        ]}
      />

      <div className="grid grid-cols-1 gap-4">
        {filtered.slice(0, 20).map((p) => (
          <Card key={p.id} className="p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar src={p.freelancerAvatar} name={p.freelancerName} size="lg" />
                <div>
                  <p className="text-[14px] font-semibold text-deep-espresso">{p.freelancerName}</p>
                  <p className="text-[12px] text-muted-brown">
                    {p.freelancerTitle} · <span className="text-primary font-semibold inline-flex items-center gap-0.5"><Star className="w-3 h-3 fill-primary" />{p.freelancerRating}</span>
                  </p>
                  <p className="text-[12px] text-primary mt-0.5">For: {p.projectTitle}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <StatusBadge status={p.status} />
                <p className="font-metric text-[20px] font-semibold text-deep-espresso tabular-nums">
                  {p.proposedCredits} Cr
                </p>
                <span className="text-[11px] text-muted-brown">{p.deliveryDays} days</span>
              </div>
            </div>

            <p className="text-[13px] text-muted-brown leading-relaxed">{p.coverLetter}</p>

            {(p.status === "pending" || p.status === "shortlisted") && (
              <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-border-beige">
                {p.status !== "shortlisted" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      shortlistProposal(p.id);
                      toast.success(`Shortlisted ${p.freelancerName}.`);
                    }}
                  >
                    <Bookmark className="w-3.5 h-3.5" /> Shortlist
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    rejectProposal(p.id);
                    toast.info("Proposal rejected.");
                  }}
                >
                  Reject
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const res = acceptProposal(p.id);
                    if (!res.ok) toast.error(res.message);
                    else {
                      toast.success(res.message);
                      if (res.id) router.push(`/business/contracts/${res.id}`);
                    }
                  }}
                >
                  Accept &amp; Hire
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
