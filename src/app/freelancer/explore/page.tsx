"use client";

import React, { useState } from "react";
import { Search, Bookmark, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Field,
  Input,
  Modal,
  PageHeader,
  Select,
  Tabs,
  Textarea,
} from "@/components/ui";
import type { Project } from "@/types";

export default function FreelancerExplorePage() {
  const projects = useCygenixStore((s) => s.projects);
  const savedIds = useCygenixStore((s) => s.savedProjectIds);
  const toggleSaveProject = useCygenixStore((s) => s.toggleSaveProject);
  const submitProposal = useCygenixStore((s) => s.submitProposal);
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState<"all" | "instant" | "project" | "contract">("all");
  const [target, setTarget] = useState<Project | null>(null);
  const [proposedCredits, setProposedCredits] = useState(100);
  const [deliveryDays, setDeliveryDays] = useState(7);
  const [coverLetter, setCoverLetter] = useState("");

  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const list = projects.filter((p) => {
    const isOpen = p.status === "open";
    const matchType = type === "all" || p.type === type;
    const matchCat = category === "All" || p.category === category;
    const matchQ =
      !query.trim() ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(query.toLowerCase())) ||
      p.businessName.toLowerCase().includes(query.toLowerCase());
    return isOpen && matchType && matchCat && matchQ;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;
    const res = submitProposal({
      projectId: target.id,
      freelancerId: activeFl.id,
      proposedCredits,
      deliveryDays,
      coverLetter,
      approach: "Structured milestone execution with sample review.",
    });
    if (res.ok) {
      toast.success(res.message);
      setTarget(null);
      setCoverLetter("");
    } else toast.error(res.message);
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        eyebrow="04 · Opportunities Marketplace"
        title="Explore Opportunities"
        description="Search verified SME challenges, bookmark favorites, and submit clear outcome-focused proposals."
      />

      <Card className="p-4 flex flex-col gap-3">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-muted-brown absolute left-3 top-1/2 -translate-y-1/2" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, skill, or business..." className="pl-9" />
          </div>
          <Select value={category} onChange={(e) => setCategory(e.target.value)} className="w-44">
            {cats.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </div>
        <Tabs
          value={type}
          onChange={setType}
          items={[
            { value: "all", label: "All Types" },
            { value: "instant", label: "Instant Earning" },
            { value: "project", label: "Project Based" },
            { value: "contract", label: "Contract Based" },
          ]}
        />
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((p) => {
          const saved = savedIds.includes(p.id);
          return (
            <Card key={p.id} className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Avatar src={p.businessAvatar} name={p.businessName} size="sm" />
                  <span className="text-[12px] font-semibold truncate">{p.businessName}</span>
                  {p.businessVerified && <BadgeCheck className="w-4 h-4 text-primary shrink-0" />}
                </div>
                <Badge tone={p.type === "instant" ? "warning" : "primary"}>{p.type}</Badge>
              </div>
              <h2 className="cy-headline-sm text-deep-espresso">{p.title}</h2>
              <p className="text-[12px] text-muted-brown leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.skills.map((sk) => (
                  <span key={sk} className="px-2 py-0.5 rounded-[6px] bg-soft-beige text-[10px] text-deep-espresso">{sk}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border-beige">
                <div>
                  <span className="font-metric text-[18px] font-semibold tabular-nums">{p.budgetCredits} Cr</span>
                  <span className="text-[11px] text-muted-brown ml-2">{p.timelineLabel}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toggleSaveProject(p.id);
                      toast.success(saved ? "Unsaved." : "Saved project.");
                    }}
                    className={`p-2 rounded-[8px] border cursor-pointer ${saved ? "bg-primary text-on-primary border-primary" : "bg-warm-ivory border-border-beige"}`}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <Button size="sm" onClick={() => { setTarget(p); setProposedCredits(p.budgetCredits); }}>
                    Submit Proposal
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={Boolean(target)} onClose={() => setTarget(null)} title="Submit Proposal" subtitle={target?.title}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Bid (Credits)" required>
              <Input type="number" value={proposedCredits} onChange={(e) => setProposedCredits(Number(e.target.value))} required />
            </Field>
            <Field label="Delivery Days" required>
              <Input type="number" value={deliveryDays} onChange={(e) => setDeliveryDays(Number(e.target.value))} required />
            </Field>
          </div>
          <Field label="Cover Letter" required>
            <Textarea rows={4} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Describe relevant experience and delivery plan..." required />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setTarget(null)}>Cancel</Button>
            <Button type="submit">Send Proposal</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
