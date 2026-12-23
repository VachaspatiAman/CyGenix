"use client";

import React, { useState } from "react";
import { Star, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Avatar,
  Button,
  Card,
  Field,
  Modal,
  PageHeader,
  Select,
  Textarea,
} from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function BusinessReviewsPage() {
  const reviews = useCygenixStore((s) => s.reviews);
  const freelancers = useCygenixStore((s) => s.freelancers);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const addReview = useCygenixStore((s) => s.addReview);

  const [open, setOpen] = useState(false);
  const [flId, setFlId] = useState(freelancers[1]?.id ?? freelancers[0].id);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fl = freelancers.find((f) => f.id === flId);
    if (!fl || !comment.trim()) return;
    addReview({
      projectId: "proj-1",
      projectTitle: "Completed CyGenix Engagement",
      businessId: activeBiz.id,
      businessName: activeBiz.companyName,
      freelancerId: fl.id,
      freelancerName: fl.name,
      freelancerAvatar: fl.avatar,
      rating,
      comment,
    });
    toast.success("Contributor review published.");
    setOpen(false);
    setComment("");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Reputation & Feedback"
        title="Reviews & Feedback"
        description="Rate verified contributors after milestone completion and view published feedback."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="w-4 h-4" /> Write Contributor Review
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4">
        {reviews.map((r) => (
          <Card key={r.id} className="p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <Avatar src={r.freelancerAvatar} name={r.freelancerName} size="md" />
                <div>
                  <p className="text-[14px] font-semibold text-deep-espresso">{r.freelancerName}</p>
                  <p className="text-[11px] text-muted-brown">{r.projectTitle} · {formatDate(r.createdAt)}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary">
                <Star className="w-4 h-4 fill-primary" /> {r.rating.toFixed(1)}
              </span>
            </div>
            <p className="text-[13px] text-deep-espresso/90 leading-relaxed">{r.comment}</p>
            {r.reply && (
              <div className="p-3 rounded-[8px] bg-warm-ivory border border-border-beige text-[12px] text-muted-brown">
                <strong className="text-deep-espresso">Contributor Reply:</strong> {r.reply}
              </div>
            )}
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Write a Contributor Review">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Contributor">
            <Select value={flId} onChange={(e) => setFlId(e.target.value)}>
              {freelancers.slice(0, 12).map((f) => (
                <option key={f.id} value={f.id}>{f.name} · {f.title}</option>
              ))}
            </Select>
          </Field>
          <Field label="Rating">
            <Select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              <option value={5}>5.0 — Exceptional</option>
              <option value={4.5}>4.5 — Very Strong</option>
              <option value={4}>4.0 — Solid Delivery</option>
              <option value={3.5}>3.5 — Satisfactory</option>
            </Select>
          </Field>
          <Field label="Feedback" required>
            <Textarea rows={4} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share outcome clarity, responsiveness, and quality..." />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Publish Review</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
