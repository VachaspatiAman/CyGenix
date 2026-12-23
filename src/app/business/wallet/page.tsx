"use client";

import React, { useState } from "react";
import { PlusCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Badge,
  Button,
  Card,
  Input,
  PageHeader,
  StatusBadge,
} from "@/components/ui";
import { DataTable, type DataColumn } from "@/components/tables/DataTable";
import { formatDate, formatInr } from "@/lib/format";
import type { CreditTransaction } from "@/types";

export default function BusinessWalletPage() {
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const creditPackages = useCygenixStore((s) => s.creditPackages);
  const transactions = useCygenixStore((s) => s.transactions);
  const settings = useCygenixStore((s) => s.settings);
  const purchaseCredits = useCygenixStore((s) => s.purchaseCredits);

  const [customCredits, setCustomCredits] = useState(250);
  const [banner, setBanner] = useState("");

  const bizTxns = transactions.filter((t) => t.userId === activeBiz.id || t.role === "BUSINESS");

  const handleBuy = (credits: number, label: string) => {
    const res = purchaseCredits(activeBiz.id, credits, label);
    if (res.ok) {
      setBanner(res.message);
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  };

  const handleCustom = () => {
    if (customCredits < settings.minCustomPurchaseCredits) {
      toast.error(`Minimum custom purchase is ${settings.minCustomPurchaseCredits} credits.`);
      return;
    }
    handleBuy(customCredits, "Custom Demo Purchase");
  };

  const columns: DataColumn<CreditTransaction>[] = [
    { key: "id", header: "Txn ID", render: (t) => <span className="font-mono text-[11px] text-muted-brown">{t.id}</span> },
    { key: "date", header: "Date", sortable: true, sortValue: (t) => t.date, render: (t) => <span className="whitespace-nowrap tabular-nums">{formatDate(t.date)}</span> },
    { key: "description", header: "Description", render: (t) => <span className="font-medium text-deep-espresso">{t.description}</span> },
    { key: "type", header: "Type", render: (t) => <Badge tone="neutral">{t.type.replace(/_/g, " ")}</Badge> },
    { key: "status", header: "Status", render: (t) => <StatusBadge status={t.status} /> },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      sortable: true,
      sortValue: (t) => t.amount,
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
        eyebrow="Credits & Billing"
        title="Credits Overview"
        description="Manage your available credit balance, review workspace escrow holds and ledger activity, and top up demo credit packs anytime."
        actions={
          <a href="#buy-credits">
            <Button>
              <PlusCircle className="w-4 h-4" /> Buy Credits
            </Button>
          </a>
        }
      />

      {/* Exact Stitch 3 balance cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card accent className="p-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-muted-brown">Available Credit Balance</span>
          <p className="font-metric text-[32px] font-medium text-deep-espresso tabular-nums">
            {activeBiz.availableCredits} Credits
          </p>
          <span className="text-[12px] text-success">Ready for requirements &amp; templates</span>
        </Card>
        <Card className="p-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-muted-brown">Reserved in Escrow</span>
          <p className="font-metric text-[32px] font-medium text-deep-espresso tabular-nums">
            {activeBiz.reservedCredits} Credits
          </p>
          <span className="text-[12px] text-muted-brown">Across active workspaces</span>
        </Card>
        <Card className="p-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-muted-brown">Credits Used (Last 30 Days)</span>
          <p className="font-metric text-[32px] font-medium text-deep-espresso tabular-nums">
            {activeBiz.spentCredits} Credits
          </p>
          <span className="text-[12px] text-muted-brown">Refunded lifetime: {activeBiz.refundedCredits} Cr</span>
        </Card>
      </section>

      {banner && (
        <div className="rounded-[10px] bg-success-container border border-success/40 px-4 py-3 flex items-center justify-between gap-3 text-[13px] text-on-success-container">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4" /> {banner}
          </span>
          <button type="button" onClick={() => setBanner("")} className="underline text-[12px] cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Buy Credit Packs */}
      <section id="buy-credits" className="flex flex-col gap-4">
        <div>
          <h2 className="cy-headline-md text-deep-espresso">Buy Credit Packs</h2>
          <p className="text-[13px] text-muted-brown">
            Demo mode only — no real payment gateway charged. 1 Credit = {formatInr(settings.creditToInrRate)}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {creditPackages.filter((p) => p.active).map((pkg) => (
            <Card
              key={pkg.id}
              className={`p-6 flex flex-col justify-between gap-5 ${pkg.popular ? "border-2 border-primary" : ""}`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-primary">{pkg.name}</span>
                  {pkg.popular && <Badge tone="primary">Most Popular</Badge>}
                </div>
                <h3 className="cy-headline-sm text-deep-espresso">
                  {pkg.credits.toLocaleString("en-IN")} Credits
                </h3>
                <p className="text-[12px] text-muted-brown leading-relaxed">{pkg.description}</p>
                <p className="text-[13px] font-semibold text-deep-espresso tabular-nums pt-1">
                  Demo Value: {formatInr(pkg.priceInr)}
                  {pkg.bonusCredits > 0 && (
                    <span className="text-success ml-2">+{pkg.bonusCredits} Bonus</span>
                  )}
                </p>
              </div>
              <Button
                variant={pkg.popular ? "primary" : "secondary"}
                className="w-full"
                onClick={() => handleBuy(pkg.credits + pkg.bonusCredits, pkg.name)}
              >
                Add {(pkg.credits + pkg.bonusCredits).toLocaleString("en-IN")} Credits
              </Button>
            </Card>
          ))}
        </div>

        <Card className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-lg">
            <h3 className="cy-headline-sm text-deep-espresso">Custom Credit Purchase</h3>
            <p className="text-[12px] text-muted-brown">
              Enter the exact number of credits needed (minimum {settings.minCustomPurchaseCredits} credits).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-semibold text-deep-espresso">Credits</span>
              <Input
                type="number"
                min={settings.minCustomPurchaseCredits}
                step={10}
                value={customCredits}
                onChange={(e) => setCustomCredits(Number(e.target.value))}
                className="w-32 tabular-nums font-semibold"
              />
            </div>
            <Button onClick={handleCustom}>Buy Custom Credits</Button>
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="cy-headline-sm text-deep-espresso">Credit Transaction History</h2>
          <p className="text-[12px] text-muted-brown">
            Complete ledger of top-ups, escrow reservations, milestone releases, and refunds.
          </p>
        </div>
        <DataTable
          data={bizTxns}
          columns={columns}
          pageSize={8}
          searchPlaceholder="Search transaction ID, description, or type..."
          searchKeys={(t) => `${t.id} ${t.description} ${t.type} ${t.status}`}
        />
      </section>
    </div>
  );
}
