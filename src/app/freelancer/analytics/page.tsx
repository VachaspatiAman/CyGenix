"use client";

import React from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Card, PageHeader, ProgressBar, StatCard } from "@/components/ui";
import { CreditTrendChart, SimpleBarChart } from "@/components/charts/AnalyticsCharts";

const MONTHLY = [
  { label: "Jul", earned: 145, withdrawn: 100 },
  { label: "Aug", earned: 210, withdrawn: 140 },
  { label: "Sep", earned: 185, withdrawn: 150 },
  { label: "Oct", earned: 290, withdrawn: 220 },
  { label: "Nov", earned: 320, withdrawn: 180 },
  { label: "Dec", earned: 270, withdrawn: 70 },
];

const LAST_7_DAYS = [
  { label: "Mon", apps: 2, earnings: 45 },
  { label: "Tue", apps: 1, earnings: 0 },
  { label: "Wed", apps: 3, earnings: 65 },
  { label: "Thu", apps: 2, earnings: 100 },
  { label: "Fri", apps: 1, earnings: 54 },
  { label: "Sat", apps: 0, earnings: 0 },
  { label: "Sun", apps: 1, earnings: 45 },
];

export default function FreelancerAnalyticsPage() {
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const proposals = useCygenixStore((s) => s.proposals);

  const myApps = proposals.filter((p) => p.freelancerId === activeFl.id);
  const accepted = myApps.filter((p) => p.status === "accepted").length;
  const conversion = myApps.length > 0 ? Math.round((accepted / myApps.length) * 100) : 34;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="03 · Performance & Insights"
        title="Freelancer Analytics Dashboard"
        description="Track monthly earnings, proposal conversion rates, and weekly execution momentum."
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Lifetime Earned" value={`${activeFl.lifetimeEarnings} Cr`} trend="↑ +18% vs Q3" />
        <StatCard label="Verified Jobs" value={activeFl.completedJobs} trend="98% on-time" />
        <StatCard label="Avg Rating" value={activeFl.rating.toFixed(1)} subtext={`${activeFl.reviewCount} reviews`} />
        <StatCard label="Proposal Win Rate" value={`${conversion}%`} trend="Above platform avg" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-8 p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Monthly Performance Chart</h2>
          <CreditTrendChart
            data={MONTHLY}
            seriesA={{ key: "earned", label: "Credits Earned", color: "#7D562F" }}
            seriesB={{ key: "withdrawn", label: "Withdrawn", color: "#71816A" }}
          />
        </Card>

        <Card className="lg:col-span-4 p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Daily Goals Tracker</h2>
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-[12px] mb-1"><span>Proposals Sent</span><strong>3 / 5</strong></div>
              <ProgressBar value={60} />
            </div>
            <div>
              <div className="flex justify-between text-[12px] mb-1"><span>Profile Completion</span><strong>{activeFl.profileCompletion}%</strong></div>
              <ProgressBar value={activeFl.profileCompletion} />
            </div>
            <div>
              <div className="flex justify-between text-[12px] mb-1"><span>Monthly Earnings Goal</span><strong>270 / 350 Cr</strong></div>
              <ProgressBar value={77} />
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 flex flex-col gap-4">
        <h2 className="cy-headline-sm text-deep-espresso">Last 7 Days Report</h2>
        <SimpleBarChart
          data={LAST_7_DAYS}
          bars={[
            { key: "earnings", label: "Credits Earned", color: "#7D562F" },
            { key: "apps", label: "Applications", color: "#A77B50" },
          ]}
        />
      </Card>
    </div>
  );
}
