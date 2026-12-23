"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageSquare, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Avatar,
  Button,
  Card,
  Field,
  Modal,
  ProgressBar,
  StatusBadge,
  Textarea,
} from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function BusinessContractWorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const contracts = useCygenixStore((s) => s.contracts);
  const approveMilestone = useCygenixStore((s) => s.approveMilestone);
  const requestMilestoneRevision = useCygenixStore((s) => s.requestMilestoneRevision);
  const createTicket = useCygenixStore((s) => s.createTicket);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());

  const ctr = contracts.find((c) => c.id === id) ?? contracts[0];
  const [revMilestone, setRevMilestone] = useState<string | null>(null);
  const [revNote, setRevNote] = useState("");
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeText, setDisputeText] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <Link href="/business/contracts" className="text-[12px] font-semibold text-primary inline-flex items-center gap-1 hover:underline w-fit">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Contracts
      </Link>

      <Card accent className="p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar src={ctr.freelancerAvatar} name={ctr.freelancerName} size="lg" />
            <div>
              <span className="text-[12px] font-semibold text-primary tabular-nums">{ctr.code}</span>
              <h1 className="cy-headline-md text-deep-espresso">{ctr.projectTitle}</h1>
              <p className="text-[12px] text-muted-brown">
                Contributor: <strong className="text-deep-espresso">{ctr.freelancerName}</strong> · Due {formatDate(ctr.deadline)}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={ctr.status} />
            <Link href="/business/messages">
              <Button size="sm" variant="outline"><MessageSquare className="w-3.5 h-3.5" /> Chat</Button>
            </Link>
            <Button size="sm" variant="danger" onClick={() => setDisputeOpen(true)}>
              <AlertTriangle className="w-3.5 h-3.5" /> Raise Dispute
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-border-beige">
          <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
            <span className="text-[11px] text-muted-brown">Total Contract</span>
            <p className="text-[20px] font-semibold tabular-nums">{ctr.totalCredits} Cr</p>
          </div>
          <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
            <span className="text-[11px] text-muted-brown">Held in Escrow</span>
            <p className="text-[20px] font-semibold text-warning tabular-nums">{ctr.escrowCredits} Cr</p>
          </div>
          <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
            <span className="text-[11px] text-muted-brown">Released to Contributor</span>
            <p className="text-[20px] font-semibold text-success tabular-nums">{ctr.releasedCredits} Cr</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ProgressBar value={ctr.progress} />
          <span className="text-[12px] font-semibold tabular-nums">{ctr.progress}%</span>
        </div>
      </Card>

      <div className="flex flex-col gap-3">
        <h2 className="cy-headline-sm text-deep-espresso">Track Work &amp; Milestones</h2>
        {ctr.milestones.map((m) => (
          <Card key={m.id} className="p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${m.status === "approved" ? "text-success" : "text-muted-brown"}`} />
                <h3 className="text-[14px] font-semibold text-deep-espresso">{m.title}</h3>
              </div>
              <div className="flex items-center gap-2.5">
                <StatusBadge status={m.status} />
                <span className="font-metric text-[16px] font-semibold tabular-nums">{m.credits} Cr</span>
              </div>
            </div>
            {m.deliverableNote && (
              <div className="p-3 rounded-[8px] bg-warm-ivory border border-border-beige text-[12px] text-deep-espresso">
                <strong>Deliverable Note:</strong> {m.deliverableNote}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-brown">
              <span>Target Date: {formatDate(m.dueDate)}</span>
              {m.status !== "approved" && (
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => setRevMilestone(m.id)}>
                    Request Revision
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      const res = approveMilestone(ctr.id, m.id);
                      if (res.ok) toast.success(res.message);
                      else toast.error(res.message);
                    }}
                  >
                    Approve &amp; Release {m.credits} Cr
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Modal open={Boolean(revMilestone)} onClose={() => setRevMilestone(null)} title="Request Revision">
        <div className="flex flex-col gap-4">
          <Field label="Revision Feedback" required>
            <Textarea rows={4} value={revNote} onChange={(e) => setRevNote(e.target.value)} placeholder="Explain what adjustments are needed before approval..." />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRevMilestone(null)}>Cancel</Button>
            <Button onClick={() => {
              if (!revMilestone || !revNote.trim()) return;
              requestMilestoneRevision(ctr.id, revMilestone, revNote);
              toast.success("Revision request sent.");
              setRevMilestone(null);
              setRevNote("");
            }}>Send Request</Button>
          </div>
        </div>
      </Modal>

      <Modal open={disputeOpen} onClose={() => setDisputeOpen(false)} title="Raise Escrow Dispute">
        <div className="flex flex-col gap-4">
          <Field label="Dispute Details" required>
            <Textarea rows={4} value={disputeText} onChange={(e) => setDisputeText(e.target.value)} placeholder="Provide clear details for the Super Admin resolution team..." />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDisputeOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => {
              if (!disputeText.trim()) return;
              const res = createTicket({
                type: "dispute",
                subject: `Escrow Dispute · ${ctr.code}`,
                description: disputeText,
                raisedById: activeBiz.id,
                raisedByName: activeBiz.companyName,
                raisedByRole: "BUSINESS",
                relatedProjectCode: ctr.code,
                priority: "high",
              });
              toast.success(res.message);
              setDisputeOpen(false);
              setDisputeText("");
            }}>Submit Dispute</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
