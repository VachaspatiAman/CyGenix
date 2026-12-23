"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, Button, Card, Field, Input, PageHeader, Select, Textarea } from "@/components/ui";

export default function AdminContentPage() {
  const announcements = useCygenixStore((s) => s.announcements);
  const faqs = useCygenixStore((s) => s.faqs);
  const addAnnouncement = useCygenixStore((s) => s.addAnnouncement);
  const addFaq = useCygenixStore((s) => s.addFaq);
  const toggleFaqPublished = useCygenixStore((s) => s.toggleFaqPublished);

  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [audience, setAudience] = useState<"ALL" | "BUSINESS" | "FREELANCER">("ALL");
  const [faqQ, setFaqQ] = useState("");
  const [faqA, setFaqA] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="CMS & Broadcasts" title="Announcements, FAQs & Content" description="Manage platform-wide announcements and Help Center FAQs." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Announcements</h2>
          <div className="flex flex-col gap-3">
            <Field label="Title"><Input value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} /></Field>
            <Field label="Audience">
              <Select value={audience} onChange={(e) => setAudience(e.target.value as typeof audience)}>
                <option value="ALL">All Users</option>
                <option value="BUSINESS">Businesses</option>
                <option value="FREELANCER">Freelancers</option>
              </Select>
            </Field>
            <Field label="Message"><Textarea rows={2} value={annBody} onChange={(e) => setAnnBody(e.target.value)} /></Field>
            <Button onClick={() => {
              if (!annTitle.trim() || !annBody.trim()) return;
              addAnnouncement({ title: annTitle, body: annBody, audience, status: "active" });
              setAnnTitle(""); setAnnBody("");
              toast.success("Announcement published.");
            }}>Publish Announcement</Button>
          </div>
          <div className="divide-y divide-border-beige pt-2">
            {announcements.map((a) => (
              <div key={a.id} className="py-3 flex flex-col gap-1">
                <div className="flex items-center justify-between"><strong className="text-[13px]">{a.title}</strong><Badge tone="primary">{a.audience}</Badge></div>
                <p className="text-[12px] text-muted-brown">{a.body}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">FAQ Management</h2>
          <div className="flex flex-col gap-3">
            <Field label="Question"><Input value={faqQ} onChange={(e) => setFaqQ(e.target.value)} /></Field>
            <Field label="Answer"><Textarea rows={2} value={faqA} onChange={(e) => setFaqA(e.target.value)} /></Field>
            <Button onClick={() => {
              if (!faqQ.trim() || !faqA.trim()) return;
              addFaq({ category: "Platform", question: faqQ, answer: faqA, published: true });
              setFaqQ(""); setFaqA("");
              toast.success("FAQ added.");
            }}>Add FAQ</Button>
          </div>
          <div className="divide-y divide-border-beige pt-2">
            {faqs.map((f) => (
              <div key={f.id} className="py-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold">{f.question}</p>
                  <p className="text-[11px] text-muted-brown mt-0.5">{f.answer}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => toggleFaqPublished(f.id)}>
                  {f.published ? "Hide" : "Show"}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
