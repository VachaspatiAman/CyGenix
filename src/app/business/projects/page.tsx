"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
  StatusBadge,
  Tabs,
} from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function BusinessProjectsPage() {
  const projects = useCygenixStore((s) => s.projects);
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const updateProject = useCygenixStore((s) => s.updateProject);
  const cancelProject = useCygenixStore((s) => s.cancelProject);

  const [tab, setTab] = useState<"all" | "open" | "in_progress" | "completed" | "draft">("all");
  const [query, setQuery] = useState("");

  const mine = projects.filter((p) => p.businessId === activeBiz.id || p.businessId === "biz-1");
  const filtered = mine.filter((p) => {
    const matchTab = tab === "all" || p.status === tab;
    const matchQ =
      !query.trim() ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.code.toLowerCase().includes(query.toLowerCase());
    return matchTab && matchQ;
  });

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow="My Requirements"
        title="My Requirements"
        description="Track published briefs, drafts, incoming proposals, and active escrow execution."
        actions={
          <Link href="/business/projects/new">
            <Button>
              <Plus className="w-4 h-4" /> Post Requirement
            </Button>
          </Link>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: "all", label: "All", count: mine.length },
            { value: "open", label: "Open", count: mine.filter((p) => p.status === "open").length },
            { value: "in_progress", label: "In Progress", count: mine.filter((p) => p.status === "in_progress").length },
            { value: "completed", label: "Completed", count: mine.filter((p) => p.status === "completed").length },
            { value: "draft", label: "Drafts", count: mine.filter((p) => p.status === "draft").length },
          ]}
        />
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-muted-brown absolute left-3 top-1/2 -translate-y-1/2" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search code or title..." className="pl-9 py-2 bg-card-surface" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No requirements match"
          description="Try another filter tab or publish a new operational requirement."
          action={<Link href="/business/projects/new"><Button>Post Requirement</Button></Link>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((p) => (
            <Card key={p.id} className="p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-primary tabular-nums">{p.code}</span>
                    <StatusBadge status={p.status} />
                    <Badge tone="neutral">{p.type.toUpperCase()}</Badge>
                    <span className="text-[11px] text-muted-brown">{p.category} · {p.city}</span>
                  </div>
                  <h2 className="cy-headline-sm text-deep-espresso">{p.title}</h2>
                </div>
                <div className="text-right">
                  <p className="font-metric text-[20px] font-semibold text-deep-espresso tabular-nums">
                    {p.budgetCredits} Cr
                  </p>
                  <p className="text-[11px] text-muted-brown">{p.timelineLabel}</p>
                </div>
              </div>

              <p className="text-[13px] text-muted-brown leading-relaxed">{p.description}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-beige">
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.skills.map((sk) => (
                    <span key={sk} className="px-2 py-0.5 rounded-[6px] bg-soft-beige text-[11px] text-deep-espresso">
                      {sk}
                    </span>
                  ))}
                  <span className="text-[11px] text-muted-brown ml-2">
                    Due {formatDate(p.deadline)} · {p.proposalCount} proposals
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.status === "draft" && (
                    <Button
                      size="sm"
                      onClick={() => {
                        updateProject(p.id, { status: "open" });
                        toast.success(`${p.code} published!`);
                      }}
                    >
                      Publish
                    </Button>
                  )}
                  {p.status === "open" && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => {
                        const res = cancelProject(p.id);
                        toast.success(res.message);
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                  <Link href={`/business/projects/${p.id}`}>
                    <Button size="sm" variant="outline">
                      Open Details <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
