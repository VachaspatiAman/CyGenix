"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Banknote, Building2, Users, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, PageHeader, StatCard, StatusBadge, Tabs } from "@/components/ui";
import { CreditTrendChart } from "@/components/charts/AnalyticsCharts";
import { formatDate, formatInr } from "@/lib/format";

export default function AdminDashboardPage() {
  const businesses = useCygenixStore((s) => s.businesses);
  const freelancers = useCygenixStore((s) => s.freelancers);
  const projects = useCygenixStore((s) => s.projects);
  const withdrawals = useCygenixStore((s) => s.withdrawals);
  const auditLogs = useCygenixStore((s) => s.auditLogs);
  const settings = useCygenixStore((s) => s.settings);
  const processWithdrawal = useCygenixStore((s) => s.processWithdrawal);

  const [windowMode, setWindowMode] = useState<"weekly" | "monthly">("monthly");

  const totals = useMemo(() => {
    const purchased = businesses.reduce((a, b) => a + b.purchasedCredits, 0);
    const spent = businesses.reduce((a, b) => a + b.spentCredits, 0);
    const earned = freelancers.reduce((a, f) => a + f.lifetimeEarnings, 0);
    const withdrawn = freelancers.reduce((a, f) => a + f.withdrawnCredits, 0);
    const pendingWd = withdrawals.filter((w) => w.status === "pending");
    return { purchased, spent, earned, withdrawn, pendingWd };
  }, [businesses, freelancers, withdrawals]);

  const chartData =
    windowMode === "monthly"
      ? [
          { label: "Jul", purchased: 1450, spent: 920 },
          { label: "Aug", purchased: 1890, spent: 1180 },
          { label: "Sep", purchased: 1640, spent: 1310 },
          { label: "Oct", purchased: 2420, spent: 1580 },
          { label: "Nov", purchased: 2790, spent: 1840 },
          { label: "Dec", purchased: 2310, spent: 1490 },
        ]
      : [
          { label: "Wk 1", purchased: 420, spent: 280 },
          { label: "Wk 2", purchased: 610, spent: 390 },
          { label: "Wk 3", purchased: 540, spent: 410 },
          { label: "Wk 4", purchased: 740, spent: 490 },
        ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Super Admin Console"
        title="Platform Overview Dashboard"
        description="Monitor businesses, freelancers, escrow credits, payouts, disputes, and weekly/monthly platform ledger activity."
        actions={
          <Tabs
            value={windowMode}
            onChange={setWindowMode}
            items={[
              { value: "weekly", label: "Weekly" },
              { value: "monthly", label: "Monthly" },
            ]}
          />
        }
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Credits Purchased"
          value={totals.purchased.toLocaleString("en-IN")}
          subtext={formatInr(totals.purchased * settings.creditToInrRate)}
          icon={<Wallet className="w-4 h-4" />}
          accent
        />
        <StatCard
          label="Total Credits Spent"
          value={totals.spent.toLocaleString("en-IN")}
          trend={`${projects.length} total projects`}
          icon={<Building2 className="w-4 h-4" />}
        />
        <StatCard
          label="Freelancer Earnings"
          value={totals.earned.toLocaleString("en-IN")}
          subtext={`${totals.withdrawn.toLocaleString("en-IN")} Cr withdrawn`}
          icon={<Users className="w-4 h-4" />}
        />
        <StatCard
          label="Pending Withdrawals"
          value={totals.pendingWd.length}
          subtext={`${totals.pendingWd.reduce((a, w) => a + w.credits, 0)} Cr queued`}
          icon={<Banknote className="w-4 h-4" />}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-8 p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="cy-headline-sm text-deep-espresso">
              {windowMode === "monthly" ? "Monthly" : "Weekly"} Credit Activity
            </h2>
            <Link href="/admin/analytics" className="text-[12px] font-semibold text-primary hover:underline inline-flex items-center gap-1">
              Full Analytics <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <CreditTrendChart
            data={chartData}
            seriesA={{ key: "purchased", label: "Credits Purchased", color: "#7D562F" }}
            seriesB={{ key: "spent", label: "Credits Spent", color: "#71816A" }}
          />
        </Card>

        <Card className="lg:col-span-4 p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="cy-headline-sm text-deep-espresso">Recent Audit Logs</h2>
            <Link href="/admin/audit-logs" className="text-[12px] font-semibold text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="divide-y divide-border-beige">
            {auditLogs.slice(0, 5).map((a) => (
              <div key={a.id} className="py-2.5 flex flex-col gap-0.5">
                <p className="text-[12px] font-semibold text-deep-espresso">{a.action}</p>
                <p className="text-[11px] text-muted-brown">{a.target}</p>
                <span className="text-[10px] text-muted-brown">{formatDate(a.createdAt)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="cy-headline-sm text-deep-espresso">Pending Withdrawal Approvals</h2>
            <p className="text-[12px] text-muted-brown">Approve, settle, or reject queued payouts. Rejecting automatically restores credits.</p>
          </div>
          <Link href="/admin/withdrawals">
            <Button size="sm" variant="outline">Manage All ({withdrawals.length})</Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-border-beige text-[11px] font-semibold text-muted-brown uppercase">
                <th className="py-2.5 pr-3">Reference</th>
                <th className="py-2.5 px-3">Contributor</th>
                <th className="py-2.5 px-3">Destination</th>
                <th className="py-2.5 px-3">Credits</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-beige text-[13px]">
              {totals.pendingWd.slice(0, 5).map((w) => (
                <tr key={w.id}>
                  <td className="py-3 pr-3 font-mono text-[12px]">{w.reference}</td>
                  <td className="py-3 px-3 font-semibold">{w.freelancerName}</td>
                  <td className="py-3 px-3 text-[12px] text-muted-brown">{w.destination}</td>
                  <td className="py-3 px-3 font-semibold tabular-nums">{w.credits} Cr</td>
                  <td className="py-3 px-3"><StatusBadge status={w.status} /></td>
                  <td className="py-3 pl-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <Button size="sm" onClick={() => toast.success(processWithdrawal(w.id, "settle").message)}>Settle</Button>
                      <Button size="sm" variant="danger" onClick={() => toast.info(processWithdrawal(w.id, "reject").message)}>Reject</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
