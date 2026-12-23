"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, Field, Input, PageHeader, Select, StatCard, Textarea } from "@/components/ui";
import { SimpleBarChart } from "@/components/charts/AnalyticsCharts";

const USAGE = [
  { label: "Jul", deploys: 4 },
  { label: "Aug", deploys: 6 },
  { label: "Sep", deploys: 5 },
  { label: "Oct", deploys: 8 },
  { label: "Nov", deploys: 11 },
  { label: "Dec", deploys: 9 },
];

export default function ManageTemplatePage() {
  const { id } = useParams<{ id: string }>();
  const templates = useCygenixStore((s) => s.templates);
  const updateTemplate = useCygenixStore((s) => s.updateTemplate);
  const tpl = templates.find((t) => t.id === id) ?? templates[0];

  const [title, setTitle] = useState(tpl.title);
  const [credits, setCredits] = useState(tpl.credits);
  const [summary, setSummary] = useState(tpl.summary);
  const [status, setStatus] = useState(tpl.status);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/freelancer/templates" className="text-[12px] font-semibold text-primary inline-flex items-center gap-1 hover:underline w-fit">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to My Templates
      </Link>
      <PageHeader eyebrow="08A · Manage Listing" title={tpl.title} description="Adjust template pricing, visibility, and summary copy." />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Deployments" value={tpl.deployments} />
        <StatCard label="Monthly Earnings" value={`${tpl.monthlyEarnings} Cr`} />
        <StatCard label="Average Rating" value={tpl.rating.toFixed(1)} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-6 p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Listing Details &amp; Pricing</h2>
          <Field label="Template Title"><Input value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Price (Credits)"><Input type="number" value={credits} onChange={(e) => setCredits(Number(e.target.value))} /></Field>
            <Field label="Status">
              <Select value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
                <option value="published">Published</option>
                <option value="paused">Paused</option>
                <option value="draft">Draft</option>
              </Select>
            </Field>
          </div>
          <Field label="Summary"><Textarea rows={4} value={summary} onChange={(e) => setSummary(e.target.value)} /></Field>
          <Button onClick={() => { updateTemplate(tpl.id, { title, credits, summary, status }); toast.success("Template listing saved."); }}>
            Save Template Changes
          </Button>
        </Card>
        <Card className="lg:col-span-6 p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Monthly Usage Trend</h2>
          <SimpleBarChart data={USAGE} bars={[{ key: "deploys", label: "Deployments", color: "#7D562F" }]} />
        </Card>
      </div>
    </div>
  );
}
