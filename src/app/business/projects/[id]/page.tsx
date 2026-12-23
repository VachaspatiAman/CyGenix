"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Badge, Button, Card, StatusBadge } from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function BusinessProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const projects = useCygenixStore((s) => s.projects);
  const proposals = useCygenixStore((s) => s.proposals);
  const acceptProposal = useCygenixStore((s) => s.acceptProposal);
  const rejectProposal = useCygenixStore((s) => s.rejectProposal);

  const project = projects.find((p) => p.id === id) ?? projects[0];
  const projProps = proposals.filter((p) => p.projectId === project.id);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/business/projects" className="text-[12px] font-semibold text-primary inline-flex items-center gap-1 hover:underline w-fit">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to My Requirements
      </Link>

      <Card accent className="p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[12px] font-semibold text-primary tabular-nums">{project.code}</span>
              <StatusBadge status={project.status} />
              <Badge tone="neutral">{project.category}</Badge>
            </div>
            <h1 className="cy-headline-md text-deep-espresso">{project.title}</h1>
          </div>
          <div className="text-right">
            <p className="font-metric text-[26px] font-medium text-deep-espresso tabular-nums">
              {project.budgetCredits} Credits
            </p>
            <p className="text-[12px] text-muted-brown">Due {formatDate(project.deadline)}</p>
          </div>
        </div>
        <p className="text-[14px] text-deep-espresso/90 leading-relaxed">{project.description}</p>
        <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-brown">
            Original Requirement Scope
          </span>
          {project.scope.map((s) => (
            <div key={s} className="flex items-center gap-2 text-[13px] text-deep-espresso">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex flex-col gap-3">
        <h2 className="cy-headline-sm text-deep-espresso">
          Submitted Proposals ({projProps.length})
        </h2>
        {projProps.length === 0 ? (
          <Card className="p-6 text-[13px] text-muted-brown">
            No proposals submitted for this requirement yet. Visit <Link href="/business/instant-connect" className="text-primary font-semibold underline">Instant Connect</Link> to invite contributors.
          </Card>
        ) : (
          projProps.map((prop) => (
            <Card key={prop.id} className="p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar src={prop.freelancerAvatar} name={prop.freelancerName} size="lg" />
                  <div>
                    <p className="text-[14px] font-semibold text-deep-espresso">{prop.freelancerName}</p>
                    <p className="text-[12px] text-muted-brown">{prop.freelancerTitle} · {prop.freelancerRating} ★</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={prop.status} />
                  <span className="font-metric text-[18px] font-semibold text-deep-espresso tabular-nums">
                    {prop.proposedCredits} Cr
                  </span>
                </div>
              </div>
              <p className="text-[13px] text-muted-brown">{prop.coverLetter}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-beige">
                <span className="text-[12px] text-muted-brown">Estimated delivery: {prop.deliveryDays} days</span>
                {prop.status === "pending" || prop.status === "shortlisted" ? (
                  <div className="flex gap-2">
                    <Button size="sm" variant="danger" onClick={() => { rejectProposal(prop.id); toast.info("Proposal rejected."); }}>
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        const res = acceptProposal(prop.id);
                        if (!res.ok) toast.error(res.message);
                        else {
                          toast.success(res.message);
                          if (res.id) router.push(`/business/contracts/${res.id}`);
                        }
                      }}
                    >
                      Accept &amp; Reserve Escrow
                    </Button>
                  </div>
                ) : null}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
