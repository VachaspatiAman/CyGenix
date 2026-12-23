"use client";

import React from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, PageHeader, StatusBadge } from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function AdminDisputesPage() {
  const tickets = useCygenixStore((s) => s.tickets);
  const updateTicketStatus = useCygenixStore((s) => s.updateTicketStatus);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Resolution Desk" title="Dispute & Support Ticket Management" description="Review escrow disputes and support inquiries submitted by businesses and contributors." />
      <div className="flex flex-col gap-4">
        {tickets.map((t) => (
          <Card key={t.id} className="p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[12px] font-semibold text-primary">{t.code}</span>
                <StatusBadge status={t.type} />
                <StatusBadge status={t.priority} />
              </div>
              <StatusBadge status={t.status} />
            </div>
            <h2 className="cy-headline-sm text-deep-espresso">{t.subject}</h2>
            <p className="text-[13px] text-muted-brown">{t.description}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-beige">
              <span className="text-[12px] text-muted-brown">{t.raisedByName} ({t.raisedByRole}) · {formatDate(t.createdAt)}</span>
              {t.status !== "resolved" && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => { updateTicketStatus(t.id, "in_progress"); toast.info(`${t.code} marked in progress.`); }}>
                    Mark In Progress
                  </Button>
                  <Button size="sm" onClick={() => { updateTicketStatus(t.id, "resolved", "Reviewed and resolved by Super Admin operations desk."); toast.success(`${t.code} resolved.`); }}>
                    Resolve Case
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
