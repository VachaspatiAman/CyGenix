"use client";

import React, { useState } from "react";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Button,
  Card,
  Field,
  Modal,
  PageHeader,
  ProgressBar,
  StatusBadge,
  Textarea,
} from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function FreelancerWorkPage() {
  const contracts = useCygenixStore((s) => s.contracts);
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const submitDeliverable = useCygenixStore((s) => s.submitMilestoneDeliverable);

  const [submitTarget, setSubmitTarget] = useState<{ ctrId: string; msId: string; title: string } | null>(null);
  const [note, setNote] = useState("");

  const mine = contracts.filter((c) => c.freelancerId === activeFl.id || c.freelancerId === "fl-1");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="06 · Active Contracts & Deliverables"
        title="My Work"
        description="Submit milestone deliverables, track escrow release progress, and review completed history."
      />

      <div className="flex flex-col gap-4">
        {mine.map((c) => (
          <Card key={c.id} className="p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-semibold text-primary tabular-nums">{c.code} · {c.businessName}</span>
                <h2 className="cy-headline-sm text-deep-espresso">{c.projectTitle}</h2>
                <p className="text-[12px] text-muted-brown">Due {formatDate(c.deadline)}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <StatusBadge status={c.status} />
                <span className="font-metric text-[18px] font-semibold tabular-nums">{c.totalCredits} Cr</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ProgressBar value={c.progress} />
              <span className="text-[12px] font-semibold tabular-nums">{c.progress}%</span>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 border-t border-border-beige">
              {c.milestones.map((m) => (
                <div key={m.id} className="p-3.5 rounded-[10px] bg-warm-ivory border border-border-beige flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-deep-espresso">{m.title}</p>
                    <p className="text-[11px] text-muted-brown tabular-nums">{m.credits} Cr · Due {formatDate(m.dueDate)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={m.status} />
                    {(m.status === "in_progress" || m.status === "revision_requested" || m.status === "pending") && (
                      <Button size="sm" onClick={() => setSubmitTarget({ ctrId: c.id, msId: m.id, title: m.title })}>
                        <UploadCloud className="w-3.5 h-3.5" /> Submit Work
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Modal open={Boolean(submitTarget)} onClose={() => setSubmitTarget(null)} title="Submit Deliverable" subtitle={submitTarget?.title}>
        <div className="flex flex-col gap-4">
          <Field label="Deliverable Summary & Links" required>
            <Textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Include Figma / GitHub / spreadsheet links and QA checklist..." />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSubmitTarget(null)}>Cancel</Button>
            <Button
              onClick={() => {
                if (!submitTarget || !note.trim()) return;
                const res = submitDeliverable(submitTarget.ctrId, submitTarget.msId, note);
                toast.success(res.message);
                setSubmitTarget(null);
                setNote("");
              }}
            >
              Submit for Approval
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
