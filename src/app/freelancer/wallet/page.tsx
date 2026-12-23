"use client";

import React, { useState } from "react";
import { Landmark, QrCode, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, Input, PageHeader, StatusBadge } from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate, formatInr } from "@/lib/format";
import type { CreditTransaction } from "@/types";

export default function FreelancerWalletPage() {
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const withdrawals = useCygenixStore((s) => s.withdrawals);
  const transactions = useCygenixStore((s) => s.transactions);
  const settings = useCygenixStore((s) => s.settings);
  const requestWithdrawal = useCygenixStore((s) => s.requestWithdrawal);

  const [method, setMethod] = useState<"bank" | "upi">("bank");
  const [amount, setAmount] = useState(Math.min(activeFl.availableEarnings, 100));
  const [banner, setBanner] = useState("");

  const myWithdrawals = withdrawals.filter((w) => w.freelancerId === activeFl.id || w.freelancerId === "fl-1");
  const myTxns = transactions.filter((t) => t.userId === activeFl.id || t.role === "FREELANCER");

  const handleWithdraw = () => {
    const dest =
      method === "upi"
        ? `UPI · ${activeFl.upiId}`
        : `${activeFl.bankLabel} · •••• ${activeFl.bankLast4}`;
    const res = requestWithdrawal(activeFl.id, amount, method, dest);
    if (res.ok) {
      setBanner(`${res.message} Track it in Past Withdrawals or Super Admin Payout Queue.`);
      toast.success(res.message);
      setAmount(0);
    } else {
      toast.error(res.message);
    }
  };

  const txnColumns: DataColumn<CreditTransaction>[] = [
    { key: "date", header: "Date", sortable: true, sortValue: (t) => t.date, render: (t) => <span className="tabular-nums whitespace-nowrap">{formatDate(t.date)}</span> },
    { key: "description", header: "Description", render: (t) => <span className="font-medium text-deep-espresso">{t.description}</span> },
    { key: "status", header: "Status", render: (t) => <StatusBadge status={t.status} /> },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (t) => (
        <span className={`font-metric font-semibold tabular-nums ${t.direction === "in" ? "text-success" : "text-deep-espresso"}`}>
          {t.direction === "in" ? "+" : "-"}{t.amount} Cr
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="09 · Earnings & Payouts"
        title="Earnings & Wallet"
        description="Manage available credits, escrow milestones, transaction ledger, and payouts."
        actions={
          <a href="#withdrawal-section">
            <Button>Withdraw Credits</Button>
          </a>
        }
      />

      {banner && (
        <div className="px-4 py-3 rounded-[10px] bg-success-container text-on-success-container text-[13px] font-semibold flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />{banner}</span>
          <button type="button" onClick={() => setBanner("")} className="underline text-[12px] cursor-pointer">Dismiss</button>
        </div>
      )}

      {/* Exact Stitch 3 balance cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card accent className="p-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-deep-espresso">Available Wallet Balance</span>
          <p className="font-metric text-[32px] font-medium text-deep-espresso tabular-nums">
            {activeFl.availableEarnings} <span className="text-[16px]">Credits</span>
          </p>
          <span className="text-[12px] text-success">Ready for instant withdrawal</span>
        </Card>
        <Card className="p-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-muted-brown">Pending Escrow</span>
          <p className="font-metric text-[32px] font-medium text-warning tabular-nums">
            {activeFl.pendingEarnings} <span className="text-[16px]">Credits</span>
          </p>
          <span className="text-[12px] text-muted-brown">Reserved in withdrawal: {activeFl.reservedWithdrawalCredits} Cr</span>
        </Card>
        <Card className="p-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-muted-brown">Lifetime Credits Earned</span>
          <p className="font-metric text-[32px] font-medium text-deep-espresso tabular-nums">
            {activeFl.lifetimeEarnings.toLocaleString("en-IN")} <span className="text-[16px]">Credits</span>
          </p>
          <span className="text-[12px] text-muted-brown">Across {activeFl.completedJobs} completed engagements</span>
        </Card>
      </section>

      {/* Withdrawal Section — exact Stitch */}
      <section id="withdrawal-section" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-beige pb-2.5">
          <div>
            <h2 className="cy-headline-md text-deep-espresso">Withdrawal</h2>
            <p className="text-[13px] text-muted-brown">
              Select a verified payout method, enter credits to withdraw, and track past settlements.
            </p>
          </div>
          <span className="text-[12px] font-semibold text-deep-espresso tabular-nums">
            1 Credit = ₹{settings.creditToInrRate} · {settings.platformFeePercent}% Fee
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <Card accent className="lg:col-span-5 p-5 flex flex-col gap-4">
            <h3 className="cy-headline-sm text-deep-espresso">Request Payout</h3>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-deep-espresso">Payout Method</span>
              <button
                type="button"
                onClick={() => setMethod("bank")}
                className={`text-left p-3.5 rounded-[10px] bg-warm-ivory border flex items-center justify-between gap-3 cursor-pointer ${method === "bank" ? "border-antique-bronze" : "border-border-beige"}`}
              >
                <div className="flex items-center gap-2.5">
                  <Landmark className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-[12px] font-semibold text-deep-espresso">Bank Transfer · {activeFl.bankLabel}</p>
                    <p className="text-[11px] text-muted-brown">A/C •••• {activeFl.bankLast4} · 1–2 hrs</p>
                  </div>
                </div>
                <span className={`text-[11px] font-semibold ${method === "bank" ? "text-primary" : "text-muted-brown"}`}>
                  {method === "bank" ? "Selected" : "Select"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMethod("upi")}
                className={`text-left p-3.5 rounded-[10px] bg-warm-ivory border flex items-center justify-between gap-3 cursor-pointer ${method === "upi" ? "border-antique-bronze" : "border-border-beige"}`}
              >
                <div className="flex items-center gap-2.5">
                  <QrCode className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-[12px] font-semibold text-deep-espresso">UPI · {activeFl.upiId}</p>
                    <p className="text-[11px] text-muted-brown">Instant demo settlement</p>
                  </div>
                </div>
                <span className={`text-[11px] font-semibold ${method === "upi" ? "text-primary" : "text-muted-brown"}`}>
                  {method === "upi" ? "Selected" : "Select"}
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-deep-espresso">Amount to Withdraw (Credits)</span>
                <span className="font-semibold text-primary tabular-nums">
                  {formatInr(amount * settings.creditToInrRate)}
                </span>
              </div>
              <Input
                type="number"
                min={0}
                max={activeFl.availableEarnings}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="font-semibold tabular-nums"
              />
              <div className="flex flex-wrap gap-1.5">
                {[50, 100].map((v) => (
                  <button key={v} type="button" onClick={() => setAmount(Math.min(v, activeFl.availableEarnings))} className="px-2.5 py-1 rounded-[6px] bg-soft-beige hover:bg-primary-container text-[11px] font-semibold cursor-pointer tabular-nums">
                    {v} Cr
                  </button>
                ))}
                <button type="button" onClick={() => setAmount(activeFl.availableEarnings)} className="px-2.5 py-1 rounded-[6px] bg-soft-beige hover:bg-primary-container text-[11px] font-semibold cursor-pointer tabular-nums">
                  Max ({activeFl.availableEarnings} Cr)
                </button>
              </div>
            </div>

            <Button className="w-full" onClick={handleWithdraw}>
              Confirm Withdrawal
            </Button>
          </Card>

          <Card className="lg:col-span-7 overflow-hidden">
            <div className="px-5 py-4 border-b border-border-beige flex items-center justify-between">
              <div>
                <h3 className="cy-headline-sm text-deep-espresso">Past Withdrawals</h3>
                <p className="text-[11px] text-muted-brown">Recent bank and UPI settlements</p>
              </div>
              <span className="text-[12px] text-muted-brown font-semibold tabular-nums">
                {activeFl.withdrawnCredits} Cr Settled
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-soft-beige/65 border-b border-border-beige text-[11px] font-semibold text-deep-espresso">
                    <th className="py-3 px-4">Method &amp; Reference</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-beige text-[13px]">
                  {myWithdrawals.slice(0, 6).map((w) => (
                    <tr key={w.id} className="hover:bg-warm-ivory/60">
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[12px]">{w.destination}</p>
                        <p className="text-[11px] text-muted-brown font-mono">{w.reference}</p>
                      </td>
                      <td className="py-3 px-4 text-muted-brown text-[12px] whitespace-nowrap">{formatDate(w.requestedAt)}</td>
                      <td className="py-3 px-4"><StatusBadge status={w.status} /></td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums">{w.credits} Cr</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="cy-headline-sm text-deep-espresso">Transaction History</h2>
        <DataTable
          data={myTxns}
          columns={txnColumns}
          pageSize={8}
          searchPlaceholder="Search transactions..."
          searchKeys={(t) => `${t.description} ${t.status}`}
        />
      </section>
    </div>
  );
}
