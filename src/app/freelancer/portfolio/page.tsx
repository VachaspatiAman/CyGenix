"use client";

import React, { useState } from "react";
import { Plus, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Badge,
  Button,
  Card,
  Field,
  Input,
  Modal,
  PageHeader,
  Textarea,
} from "@/components/ui";

export default function FreelancerPortfolioPage() {
  const portfolio = useCygenixStore((s) => s.portfolio);
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const addPortfolioItem = useCygenixStore((s) => s.addPortfolioItem);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "UI/UX & Frontend",
    client: "",
    summary: "",
    outcome: "",
    skills: "React, Figma, Tailwind CSS",
    creditsEarned: 80,
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addPortfolioItem({
      freelancerId: activeFl.id,
      title: form.title,
      category: form.category,
      client: form.client || "Independent SME Client",
      summary: form.summary,
      outcome: form.outcome || "Delivered verified milestone on schedule.",
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      image: "/images/tpl_b2b_portal.jpg",
      verified: false,
      creditsEarned: form.creditsEarned,
    });
    toast.success("Case study added to portfolio.");
    setOpen(false);
    setForm({ title: "", category: "UI/UX & Frontend", client: "", summary: "", outcome: "", skills: "React, Figma", creditsEarned: 80 });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="07 · Verified Work History"
        title="My Portfolio"
        description="Showcase completed CyGenix deliverables and add external case studies with measurable outcomes."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="w-4 h-4" /> Add Case Study
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {portfolio.map((item) => (
          <Card key={item.id} className="overflow-hidden flex flex-col">
            <img src={item.image} alt={item.title} className="w-full h-44 object-cover border-b border-border-beige" />
            <div className="p-5 flex flex-col gap-2.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="neutral">{item.category}</Badge>
                {item.verified && (
                  <Badge tone="success">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </Badge>
                )}
              </div>
              <h2 className="cy-headline-sm text-deep-espresso">{item.title}</h2>
              <p className="text-[12px] text-primary font-medium">{item.client} · {item.creditsEarned} Cr</p>
              <p className="text-[12px] text-muted-brown leading-relaxed">{item.summary}</p>
              <p className="text-[12px] text-deep-espresso bg-warm-ivory p-2.5 rounded-[8px] border border-border-beige mt-auto">
                <strong>Outcome:</strong> {item.outcome}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Portfolio Case Study">
        <form onSubmit={handleAdd} className="flex flex-col gap-4">
          <Field label="Title" required><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Category"><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></Field>
            <Field label="Client"><Input value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} /></Field>
          </div>
          <Field label="Summary" required><Textarea rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} required /></Field>
          <Field label="Measurable Outcome"><Input value={form.outcome} onChange={(e) => setForm({ ...form, outcome: e.target.value })} placeholder="e.g. Cut manual dispatch time by 60%" /></Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Add to Portfolio</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
