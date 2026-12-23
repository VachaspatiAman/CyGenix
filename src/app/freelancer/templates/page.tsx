"use client";

import React from "react";
import Link from "next/link";
import { Settings2, Star } from "lucide-react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Badge, Button, Card, PageHeader, StatusBadge } from "@/components/ui";

export default function FreelancerTemplatesPage() {
  const templates = useCygenixStore((s) => s.templates);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="08 · Reusable Solutions"
        title="My Templates"
        description="Package repeatable operational solutions as ready-to-deploy templates earning recurring credits."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {templates.map((t) => (
          <Card key={t.id} className="overflow-hidden flex flex-col">
            <img src={t.image} alt={t.title} className="w-full h-40 object-cover border-b border-border-beige" />
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-center justify-between">
                <StatusBadge status={t.status} />
                <span className="text-[12px] text-primary font-semibold inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-primary" /> {t.rating}
                </span>
              </div>
              <h2 className="cy-headline-sm text-deep-espresso">{t.title}</h2>
              <p className="text-[12px] text-muted-brown flex-1">{t.summary}</p>
              <div className="flex items-center justify-between pt-3 border-t border-border-beige text-[12px]">
                <Badge tone="neutral">{t.deployments} deploys</Badge>
                <span className="font-semibold tabular-nums">{t.monthlyEarnings} Cr / mo</span>
              </div>
              <Link href={`/freelancer/templates/${t.id}`}>
                <Button size="sm" variant="outline" className="w-full">
                  <Settings2 className="w-3.5 h-3.5" /> Manage Template
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
