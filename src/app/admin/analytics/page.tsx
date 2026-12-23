"use client";

import React, { useMemo } from "react";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Card, PageHeader, StatCard } from "@/components/ui";
import { CreditTrendChart, SimpleBarChart } from "@/components/charts/AnalyticsCharts";
import { formatInr } from "@/lib/format";

const GROWTH = [
  { label: "Jul", businesses: 6, freelancers: 11 },
  { label: "Aug", businesses: 8, freelancers: 15 },
  { label: "Sep", businesses: 10, freelancers: 19 },
  { label: "Oct", businesses: 12, freelancers: 23 },
  { label: "Nov", businesses: 14, freelancers: 27 },
  { label: "Dec", businesses: 15, freelancers: 30 },
];

export default function AdminAnalyticsPage() {
  const businesses = useCygenixStore((s) => s.businesses);
  const freelancers = useCygenixStore((s) => s.freelancers);
  const projects = useCygenixStore((s) => s.projects);
  const settings = useCygenixStore((s) => s.settings);

  const byCat = useMemo(() => {
    const map: Record<string, number> = {};
    projects.forEach((p) => { map[p.category] = (map[p.category] ?? 0) + 1; });
    return Object.entries(map).map(([label, count]) => ({ label, count }));
  }, [projects]);

  const gmvCredits = businesses.reduce((a, b) => a + b.purchasedCredits, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Reports" title="Platform Analytics" description="Weekly/monthly revenue proxies, user growth trajectories, and project distribution by category." />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Gross Credit Volume" value={formatInr(gmvCredits * settings.creditToInrRate)} subtext={`${gmvCredits.toLocaleString("en-IN")} Cr`} accent />
        <StatCard label="Total Businesses" value={businesses.length} trend="+25% QoQ" />
        <StatCard label="Total Freelancers" value={freelancers.length} trend="+32% QoQ" />
        <StatCard label="Completed Projects" value={projects.filter((p) => p.status === "completed").length} subtext={`of ${projects.length} total`} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">User Growth Analytics</h2>
          <CreditTrendChart
            data={GROWTH}
            seriesA={{ key: "freelancers", label: "Freelancers", color: "#7D562F" }}
            seriesB={{ key: "businesses", label: "Businesses", color: "#71816A" }}
          />
        </Card>
        <Card className="p-6 flex flex-col gap-4">
          <h2 className="cy-headline-sm text-deep-espresso">Projects by Category</h2>
          <SimpleBarChart data={byCat} bars={[{ key: "count", label: "Requirements", color: "#A77B50" }]} />
        </Card>
      </div>
    </div>
  );
}
