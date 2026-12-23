"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Briefcase,
  ClipboardCheck,
  Users,
  Wallet,
  Trophy,
  Star,
  FilePlus2,
  UserSearch,
  Wand2,
  LayoutGrid,
  Check,
  Coins,
  BadgeCheck,
} from "lucide-react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Badge, Card, ProgressBar } from "@/components/ui";
import { formatDate } from "@/lib/format";

export default function BusinessDashboardPage() {
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const freelancers = useCygenixStore((s) => s.freelancers);
  const contracts = useCygenixStore((s) => s.contracts);
  const projects = useCygenixStore((s) => s.projects);

  const openCount = projects.filter(
    (p) => p.businessId === activeBiz.id && p.status === "open"
  ).length;
  const activeContract =
    contracts.find((c) => c.code === "WS-2095") ??
    contracts.find((c) => c.businessId === activeBiz.id) ??
    contracts[0];
  const recommendedFl =
    freelancers.find((f) => f.name === "Priya Sharma") ?? freelancers[1] ?? freelancers[0];

  const kpis = [
    { label: "Active Work", value: activeBiz.activeProjects, trend: "↑ +12%", icon: Briefcase },
    { label: "Open Requirements", value: Math.max(openCount, 5), trend: "↑ +8%", icon: ClipboardCheck },
    { label: "Connected Contributors", value: 24, trend: "↑ +20%", icon: Users },
    { label: "Available Credits", value: activeBiz.availableCredits, trend: "↑ +5%", icon: Wallet },
    { label: "Completed Work", value: activeBiz.completedProjects, trend: "↑ +15%", icon: Trophy },
    { label: "Your Rating", value: activeBiz.rating.toFixed(1), trend: "★★★★★", icon: Star },
  ];

  const quickActions = [
    { title: "Post a Requirement", sub: "Find the right talent", href: "/business/projects/new", icon: FilePlus2 },
    { title: "Find Contributors", sub: "Browse verified experts", href: "/business/instant-connect", icon: UserSearch },
    { title: "Instant Connect", sub: "Get AI matches", href: "/business/instant-connect", icon: Wand2 },
    { title: "Explore Solutions", sub: "Discover templates", href: "/business/templates", icon: LayoutGrid },
    { title: "Manage Projects", sub: "Track your work", href: "/business/contracts", icon: Briefcase },
    { title: "Buy Credits", sub: "Continue seamlessly", href: "/business/wallet", icon: Wallet },
  ];

  const recentActivities = [
    { title: "Requirement Published", sub: "Web Development Project", time: "2h ago", icon: Check, tone: "bg-success text-on-success" },
    { title: "New Application Received", sub: "from Sarah Tech Solutions", time: "3h ago", icon: Users, tone: "bg-deep-espresso text-warm-ivory" },
    { title: "Work Completed", sub: "Logo Design Task", time: "5h ago", icon: Check, tone: "bg-success text-on-success" },
    { title: "Payment Received", sub: "85 Credits for Project #CYG-1024", time: "1 day ago", icon: Coins, tone: "bg-primary text-on-primary" },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Hero AI Banner — exact Stitch BusinessDashboard */}
      <section className="relative overflow-hidden rounded-[12px] border border-antique-bronze bg-deep-espresso min-h-[220px] flex items-center justify-between p-6 sm:p-8 shadow-[0_1px_3px_rgba(56,37,27,0.08)]">
        <img
          src="/images/hero_ai_advisor.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(56,37,27,0.97) 0%, rgba(56,37,27,0.92) 52%, rgba(56,37,27,0.25) 100%)",
          }}
        />
        <div className="relative z-10 max-w-xl flex flex-col gap-3">
          <div className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-primary text-on-primary text-[11px] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CyGenix AI Business Advisor</span>
          </div>
          <h1 className="cy-display-lg text-warm-ivory">
            Not sure how to get your work done?
          </h1>
          <p className="text-[14px] text-soft-beige max-w-lg leading-relaxed">
            Tell us what you need. We&apos;ll help you find the right solution and connect you
            with verified contributors.
          </p>
          <div className="pt-1">
            <Link
              href="/business/ai-analysis"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-semibold transition-colors"
            >
              <span>Connect Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="relative z-10 hidden md:flex flex-col items-end self-center pr-2">
          <span className="font-headline italic text-[22px] text-deep-espresso bg-warm-ivory/90 px-3.5 py-1.5 rounded-[8px]">
            Your Vision, Our Talent
          </span>
        </div>
      </section>

      {/* 6-Card KPI Row — exact Stitch */}
      <section aria-label="Key Business Metrics" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label} className="p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-deep-espresso">
                <Icon className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="truncate">{k.label}</span>
              </div>
              <p className="font-metric text-[28px] font-medium text-deep-espresso tabular-nums leading-tight">
                {k.value}
              </p>
              <span
                className={`text-[11px] font-semibold ${
                  k.label === "Your Rating" ? "text-primary" : "text-success"
                }`}
              >
                {k.trend}
              </span>
            </Card>
          );
        })}
      </section>

      {/* Middle 2-Column Row: Quick Actions + Your Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-8 p-5 sm:p-6 flex flex-col gap-4">
          <div>
            <h2 className="cy-headline-md text-deep-espresso">Quick Actions</h2>
            <p className="text-[13px] text-muted-brown">
              Get started with these powerful options
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {quickActions.map((qa) => {
              const Icon = qa.icon;
              return (
                <Link
                  key={qa.title}
                  href={qa.href}
                  className="bg-warm-ivory border border-border-beige hover:border-primary rounded-[10px] p-4 flex items-center justify-between gap-2 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-[8px] bg-primary text-on-primary flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-deep-espresso truncate">
                        {qa.title}
                      </p>
                      <p className="text-[11px] text-muted-brown truncate">{qa.sub}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0" />
                </Link>
              );
            })}
          </div>
        </Card>

        <Card className="lg:col-span-4 p-5 sm:p-6 flex flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="cy-headline-sm text-deep-espresso">Your Recent Activity</h2>
            <Link
              href="/business/contracts"
              className="text-[11px] font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View All →
            </Link>
          </div>
          <ul className="flex flex-col divide-y divide-border-beige">
            {recentActivities.map((a) => {
              const Icon = a.icon;
              return (
                <li key={a.title} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${a.tone}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-deep-espresso truncate">
                        {a.title}
                      </p>
                      <p className="text-[11px] text-muted-brown truncate">{a.sub}</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-muted-brown shrink-0">{a.time}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {/* Bottom 2-Column Row: Active Projects + Recommended Contributors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-7 p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="cy-headline-sm text-deep-espresso">Your Active Projects</h2>
            <Link
              href="/business/contracts"
              className="text-[11px] font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View All →
            </Link>
          </div>
          {activeContract && (
            <Link
              href={`/business/contracts/${activeContract.id}`}
              className="bg-warm-ivory border border-border-beige hover:border-primary rounded-[10px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <img
                  src={activeContract.image ?? "/images/project_website_dev.jpg"}
                  alt={activeContract.projectTitle}
                  className="w-24 h-16 rounded-[6px] object-cover shrink-0 border border-border-beige"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[13px] font-semibold text-deep-espresso">
                      {activeContract.projectTitle}
                    </h3>
                    <Badge tone="success">In Progress</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar value={activeContract.progress} />
                    <span className="text-[11px] font-semibold text-deep-espresso tabular-nums">
                      {activeContract.progress}%
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <div className="flex items-center -space-x-1.5">
                  <Avatar src="/images/avatar_priya.jpg" name="Priya Sharma" size="sm" />
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary text-[10px] font-semibold flex items-center justify-center border border-card-surface">
                    RV
                  </span>
                  <span className="w-7 h-7 rounded-full bg-deep-espresso text-warm-ivory text-[10px] font-semibold flex items-center justify-center border border-card-surface">
                    AK
                  </span>
                </div>
                <span className="text-[11px] text-muted-brown whitespace-nowrap">
                  Due {formatDate(activeContract.deadline)}
                </span>
              </div>
            </Link>
          )}
        </Card>

        <Card className="lg:col-span-5 p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="cy-headline-sm text-deep-espresso">Recommended Contributors</h2>
            <Link
              href="/business/instant-connect"
              className="text-[11px] font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View All →
            </Link>
          </div>
          {recommendedFl && (
            <div className="bg-warm-ivory border border-border-beige rounded-[10px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar src={recommendedFl.avatar} name={recommendedFl.name} size="lg" />
                <div className="min-w-0 flex flex-col gap-1">
                  <div className="flex items-center gap-1">
                    <span className="text-[13px] font-semibold text-deep-espresso">
                      {recommendedFl.name}
                    </span>
                    <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
                  </div>
                  <p className="text-[11px] text-muted-brown">
                    {recommendedFl.title} · {recommendedFl.rating} ★ ({recommendedFl.reviewCount} reviews)
                  </p>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {recommendedFl.skills.slice(0, 3).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-[6px] bg-soft-beige text-[10px] font-medium text-deep-espresso"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                href={`/business/freelancers/${recommendedFl.id}`}
                className="px-3.5 py-2 rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary text-[12px] font-semibold shrink-0 text-center transition-colors"
              >
                Connect
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
