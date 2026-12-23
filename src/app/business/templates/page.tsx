"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Badge, Button, Card, Modal, PageHeader, Tabs } from "@/components/ui";
import type { SolutionTemplate } from "@/types";

export default function BusinessTemplatesPage() {
  const router = useRouter();
  const templates = useCygenixStore((s) => s.templates);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const createProject = useCygenixStore((s) => s.createProject);
  const [cat, setCat] = useState("All");
  const [preview, setPreview] = useState<SolutionTemplate | null>(null);

  const cats = ["All", ...Array.from(new Set(templates.map((t) => t.category)))];
  const visible = templates.filter((t) => cat === "All" || t.category === cat);

  const deployTemplate = (tpl: SolutionTemplate) => {
    const res = createProject({
      businessId: activeBiz.id,
      businessName: activeBiz.companyName,
      businessAvatar: activeBiz.avatar,
      businessVerified: activeBiz.verification === "verified",
      title: `Deploy: ${tpl.title}`,
      category: tpl.category,
      subcategory: tpl.subcategory,
      type: "instant",
      description: tpl.summary,
      scope: tpl.deliverables,
      skills: [tpl.category, tpl.subcategory],
      budgetCredits: tpl.credits,
      deadline: new Date(Date.now() + tpl.turnaroundDays * 86400000).toISOString(),
      timelineLabel: `${tpl.turnaroundDays} Days`,
      city: activeBiz.city,
      status: "open",
      image: tpl.image,
    });
    if (res.ok) {
      toast.success(`Deployed "${tpl.title}" as a live requirement!`);
      setPreview(null);
      router.push("/business/projects");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Editorial Solution Gallery"
        title="Curated Solution Gallery"
        description="Battle-tested SME automations, portals, and audits built by verified CyGenix contributors."
      />

      <Tabs
        value={cat}
        onChange={setCat}
        items={cats.map((c) => ({ value: c, label: c }))}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((tpl) => (
          <Card key={tpl.id} accent={tpl.featured} className="overflow-hidden flex flex-col">
            <img
              src={tpl.image}
              alt={tpl.title}
              className="w-full h-44 object-cover border-b border-border-beige"
            />
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-center justify-between gap-2">
                <Badge tone={tpl.featured ? "primary" : "neutral"}>{tpl.category}</Badge>
                <span className="text-[11px] text-muted-brown inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  {tpl.rating} ({tpl.deployments})
                </span>
              </div>
              <h2 className="cy-headline-sm text-deep-espresso">{tpl.title}</h2>
              <p className="text-[12px] text-muted-brown leading-relaxed flex-1">
                {tpl.summary}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-border-beige">
                <div>
                  <span className="text-[16px] font-semibold text-deep-espresso tabular-nums">
                    {tpl.credits} Cr
                  </span>
                  <span className="text-[11px] text-muted-brown ml-2 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {tpl.turnaroundDays}d
                  </span>
                </div>
                <Button size="sm" onClick={() => setPreview(tpl)}>
                  Preview
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title={preview?.title ?? ""}
        subtitle={`${preview?.category} · ${preview?.subcategory}`}
        maxWidth="max-w-xl"
      >
        {preview && (
          <div className="flex flex-col gap-4">
            <img
              src={preview.image}
              alt={preview.title}
              className="w-full h-52 object-cover rounded-[10px] border border-border-beige"
            />
            <p className="text-[13px] text-deep-espresso leading-relaxed">{preview.summary}</p>
            <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-brown">
                Included Deliverables
              </span>
              {preview.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2 text-[13px] text-deep-espresso">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border-beige">
              <div className="flex items-center gap-2.5">
                <Avatar src={preview.creatorAvatar} name={preview.creatorName} size="sm" />
                <span className="text-[12px] text-deep-espresso">
                  Built by <strong>{preview.creatorName}</strong>
                </span>
              </div>
              <Button onClick={() => deployTemplate(preview)}>
                Deploy ({preview.credits} Cr)
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
