"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, Button, Card, Field, PageHeader, Select, Textarea } from "@/components/ui";
import { formatInr } from "@/lib/format";

export default function AIAnalysisPage() {
  const router = useRouter();
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const createProject = useCygenixStore((s) => s.createProject);
  const categories = useCygenixStore((s) => s.categories);
  const settings = useCygenixStore((s) => s.settings);

  const [prompt, setPrompt] = useState(
    "We track cold-room sensor temperatures manually across 4 Pune hubs and reconcile dispatch bills in Tally Prime every evening."
  );
  const [category, setCategory] = useState("Finance");
  const [urgency, setUrgency] = useState("Standard (10–14 days)");
  const [analyzed, setAnalyzed] = useState(true);

  const recommendedCredits = category === "Development" ? 165 : category === "Operations" ? 140 : 120;

  const handleCreateDraft = () => {
    const res = createProject({
      businessId: activeBiz.id,
      businessName: activeBiz.companyName,
      businessAvatar: activeBiz.avatar,
      businessVerified: activeBiz.verification === "verified",
      title: `AI Scoped · ${category} Workflow Automation`,
      category,
      subcategory: categories.find((c) => c.name === category)?.subcategories[0] ?? "Automation",
      type: "project",
      description: prompt,
      scope: [
        "Automated intake & Tally/CSV validation script",
        "Dashboard exception view with email/WhatsApp alerts",
        "QA check and operations handover playbook",
      ],
      skills: category === "Finance" ? ["Tally Prime", "GST Automation", "Python"] : ["React", "Node.js", "UI/UX"],
      budgetCredits: recommendedCredits,
      deadline: new Date(Date.now() + 14 * 86400000).toISOString(),
      timelineLabel: urgency,
      city: activeBiz.city,
      status: "open",
      image: "/images/tpl_tally_sync.jpg",
    });
    if (res.ok) {
      toast.success("AI-scoped requirement published!");
      router.push("/business/projects");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="CyGenix AI Business Advisor"
        title="AI Problem Analysis"
        description="Describe your business bottleneck in plain language to generate a structured scope, estimated credits, and recommended execution path."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-6 p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">
            Let&apos;s understand your business better.
          </h2>
          <Field label="Describe the operational challenge" required>
            <Textarea
              rows={6}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Explain what manual steps slow your team down..."
            />
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Primary Category">
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </Select>
            </Field>
            <Field label="Target Timeline">
              <Select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                <option>Urgent (3–5 days)</option>
                <option>Standard (10–14 days)</option>
                <option>Ongoing Retainer</option>
              </Select>
            </Field>
          </div>
          <Button
            size="lg"
            onClick={() => {
              setAnalyzed(true);
              toast.success("AI diagnostic updated based on your brief.");
            }}
          >
            <Sparkles className="w-4 h-4" />
            Analyze Problem
          </Button>
        </Card>

        <Card accent className="lg:col-span-6 p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
              Structured AI Diagnosis
            </span>
            <Badge tone="success">High Confidence · 91%</Badge>
          </div>

          {analyzed ? (
            <>
              <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige flex flex-col gap-2">
                <p className="text-[12px] text-muted-brown">Recommended Scope</p>
                <h3 className="font-headline text-[22px] font-semibold text-deep-espresso">
                  {category} Workflow Automation Blueprint
                </h3>
                <ul className="flex flex-col gap-1.5 text-[13px] text-deep-espresso">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0" />Automate repetitive CSV/register validation</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0" />Set up instant exception alerts for hub managers</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0" />Run sample data QA before escrow release</li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-[10px] bg-soft-beige/60 border border-border-beige">
                  <span className="text-[11px] text-muted-brown">Estimated Budget</span>
                  <p className="text-[20px] font-semibold text-deep-espresso tabular-nums">
                    {recommendedCredits} Credits
                  </p>
                  <span className="text-[11px] text-muted-brown tabular-nums">
                    {formatInr(recommendedCredits * settings.creditToInrRate)}
                  </span>
                </div>
                <div className="p-3.5 rounded-[10px] bg-soft-beige/60 border border-border-beige">
                  <span className="text-[11px] text-muted-brown flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Timeline
                  </span>
                  <p className="text-[16px] font-semibold text-deep-espresso mt-1">
                    {urgency}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button onClick={handleCreateDraft}>
                  Publish as Requirement
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={() => router.push("/business/templates")}>
                  Browse Matching Templates
                </Button>
              </div>
            </>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
