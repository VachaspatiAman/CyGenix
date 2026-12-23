"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Bookmark, Wallet, TrendingUp, CheckCircle2 } from "lucide-react";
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
  ProgressBar,
  Tabs,
  Textarea,
} from "@/components/ui";
import type { Project } from "@/types";

export default function FreelancerDashboardPage() {
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const projects = useCygenixStore((s) => s.projects);
  const savedIds = useCygenixStore((s) => s.savedProjectIds);
  const toggleSaveProject = useCygenixStore((s) => s.toggleSaveProject);
  const submitProposal = useCygenixStore((s) => s.submitProposal);
  const portfolio = useCygenixStore((s) => s.portfolio);

  const [oppType, setOppType] = useState<"all" | "instant" | "project" | "contract">("all");
  const [applyTarget, setApplyTarget] = useState<Project | null>(null);
  const [proposedCredits, setProposedCredits] = useState(120);
  const [deliveryDays, setDeliveryDays] = useState(7);
  const [coverLetter, setCoverLetter] = useState("");

  const openOpps = projects.filter(
    (p) => p.status === "open" && (oppType === "all" || p.type === oppType)
  );

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyTarget) return;
    const res = submitProposal({
      projectId: applyTarget.id,
      freelancerId: activeFl.id,
      proposedCredits,
      deliveryDays,
      coverLetter: coverLetter || `I am ready to deliver ${applyTarget.title} with verified QA documentation.`,
      approach: "Scope check → prototype → verified handover.",
    });
    if (res.ok) {
      toast.success(res.message);
      setApplyTarget(null);
      setCoverLetter("");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Main Feed Column */}
      <div className="xl:col-span-8 flex flex-col gap-6">
        {/* Welcome / Profile Overview — exact Stitch */}
        <Card className="p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="cy-headline-lg text-deep-espresso">
                Good morning, {activeFl.name.split(" ")[0]}!
              </h1>
              <p className="text-[14px] text-muted-brown">
                Discover opportunities, showcase your skills and turn your work into earnings.
              </p>
            </div>
            <Link href="/freelancer/profile">
              <Button>Complete Your Profile</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border-beige">
            <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
              <span className="text-[11px] font-medium text-muted-brown">Profile Completion</span>
              <p className="font-metric text-[20px] font-semibold text-deep-espresso tabular-nums">
                {activeFl.profileCompletion}%
              </p>
            </div>
            <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
              <span className="text-[11px] font-medium text-muted-brown">Verification Status</span>
              <p className="text-[12px] font-semibold text-warning mt-1">
                {activeFl.verificationStagesDone}/5 Stages Done
              </p>
            </div>
            <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
              <span className="text-[11px] font-medium text-muted-brown">Skill Level</span>
              <p className="text-[12px] font-semibold text-deep-espresso mt-1">
                {activeFl.skillLevel}
              </p>
            </div>
            <div className="p-3 rounded-[10px] bg-warm-ivory border border-border-beige">
              <span className="text-[11px] font-medium text-muted-brown">Availability</span>
              <p className="text-[12px] font-semibold text-success mt-1">
                Available · {activeFl.availabilityHoursPerWeek} hrs/wk
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ProgressBar value={activeFl.profileCompletion} />
            <span className="text-[11px] font-medium text-muted-brown tabular-nums whitespace-nowrap">
              {activeFl.profileCompletion}% complete
            </span>
          </div>
        </Card>

        {/* Opportunities Feed */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="cy-headline-md text-deep-espresso">Opportunities For You</h2>
              <p className="text-[13px] text-muted-brown">
                Discover work that matches your skills and interests — no endless bidding.
              </p>
            </div>
            <Link
              href="/freelancer/explore"
              className="text-[12px] font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              View All Opportunities <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Tabs
            value={oppType}
            onChange={setOppType}
            items={[
              { value: "all", label: "All Opportunities", count: projects.filter((p) => p.status === "open").length },
              { value: "instant", label: "Instant Earning" },
              { value: "project", label: "Project Based" },
              { value: "contract", label: "Contract Based" },
            ]}
          />

          <div className="flex flex-col gap-4">
            {openOpps.slice(0, 5).map((opp) => {
              const saved = savedIds.includes(opp.id);
              return (
                <Card key={opp.id} accent={opp.type === "instant"} className="p-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Avatar src={opp.businessAvatar} name={opp.businessName} size="sm" />
                      <span className="text-[13px] font-semibold text-deep-espresso">{opp.businessName}</span>
                      {opp.businessVerified && (
                        <Badge tone="success">
                          <BadgeCheck className="w-3 h-3" /> Verified Business
                        </Badge>
                      )}
                    </div>
                    <Badge tone={opp.type === "instant" ? "warning" : opp.type === "contract" ? "dark" : "primary"}>
                      {opp.type === "instant" ? "INSTANT EARNING" : opp.type === "contract" ? "CONTRACT BASED" : "PROJECT BASED"}
                    </Badge>
                  </div>

                  <h3 className="cy-headline-sm text-deep-espresso">{opp.title}</h3>
                  <p className="text-[13px] text-muted-brown leading-relaxed">{opp.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {opp.skills.map((sk) => (
                      <span key={sk} className="px-2 py-0.5 rounded-[6px] bg-soft-beige text-[11px] text-deep-espresso">
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-beige">
                    <div className="flex items-center gap-4">
                      <span className="font-metric text-[18px] font-semibold text-deep-espresso tabular-nums">
                        {opp.budgetCredits} Credits
                      </span>
                      <span className="text-[12px] text-muted-brown">{opp.timelineLabel} · {opp.city}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          toggleSaveProject(opp.id);
                          toast.success(saved ? "Removed from saved projects." : "Saved project.");
                        }}
                        aria-label="Save opportunity"
                        className={`p-2 rounded-[8px] border cursor-pointer ${saved ? "bg-primary text-on-primary border-primary" : "bg-warm-ivory border-border-beige text-muted-brown"}`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                      <Button
                        size="sm"
                        onClick={() => {
                          setApplyTarget(opp);
                          setProposedCredits(opp.budgetCredits);
                        }}
                      >
                        Apply / Accept Brief
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right Sidebar: Earnings Overview & Community Showcases */}
      <aside className="xl:col-span-4 flex flex-col gap-5">
        <Card accent className="p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="cy-headline-sm text-deep-espresso">Earnings Overview</h2>
            <Wallet className="w-4 h-4 text-primary" />
          </div>
          <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige">
            <span className="text-[11px] text-muted-brown">Available Balance</span>
            <p className="font-metric text-[30px] font-medium text-deep-espresso tabular-nums">
              {activeFl.availableEarnings} <span className="text-[14px]">Credits</span>
            </p>
            <span className="text-[11px] text-success">Ready for instant withdrawal</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-[12px]">
            <div className="p-3 rounded-[8px] bg-soft-beige/55">
              <span className="text-[10px] text-muted-brown block">Pending Escrow</span>
              <strong className="tabular-nums text-warning">{activeFl.pendingEarnings} Cr</strong>
            </div>
            <div className="p-3 rounded-[8px] bg-soft-beige/55">
              <span className="text-[10px] text-muted-brown block">Lifetime Earned</span>
              <strong className="tabular-nums">{activeFl.lifetimeEarnings} Cr</strong>
            </div>
          </div>
          <Link href="/freelancer/wallet">
            <Button className="w-full">Withdraw Credits</Button>
          </Link>
        </Card>

        <Card className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="cy-headline-sm text-deep-espresso">Community &amp; Work Showcases</h2>
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <div className="flex flex-col gap-3">
            {portfolio.slice(0, 2).map((item) => (
              <Link
                key={item.id}
                href="/freelancer/portfolio"
                className="flex items-center gap-3 p-2.5 rounded-[10px] bg-warm-ivory border border-border-beige hover:border-primary transition-colors"
              >
                <img src={item.image} alt={item.title} className="w-16 h-12 rounded-[6px] object-cover border border-border-beige shrink-0" />
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-deep-espresso truncate">{item.title}</p>
                  <p className="text-[11px] text-muted-brown inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-success" /> Verified · {item.creditsEarned} Cr
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </aside>

      <Modal
        open={Boolean(applyTarget)}
        onClose={() => setApplyTarget(null)}
        title={`Submit Proposal · ${applyTarget?.code ?? ""}`}
        subtitle={applyTarget?.title}
      >
        <form onSubmit={handleApply} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Proposed Credits" required>
              <Input type="number" value={proposedCredits} onChange={(e) => setProposedCredits(Number(e.target.value))} required />
            </Field>
            <Field label="Delivery Days" required>
              <Input type="number" value={deliveryDays} onChange={(e) => setDeliveryDays(Number(e.target.value))} required />
            </Field>
          </div>
          <Field label="Cover Letter / Approach" required>
            <Textarea rows={4} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Outline how you will solve this challenge cleanly..." required />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setApplyTarget(null)}>Cancel</Button>
            <Button type="submit">Submit Proposal</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
