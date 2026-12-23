"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, Field, Input, PageHeader, StatusBadge } from "@/components/ui";

const TABS = [
  "Business Profile",
  "Account Settings",
  "Team & Members",
  "Security & Privacy",
  "Notification Preferences",
  "Credits & Payment",
  "Invoices & Tax",
  "Integrations",
  "AI Preferences",
  "Language & Appearance",
  "Help Center & Support",
  "Legal & Account",
] as const;

type SettingTab = (typeof TABS)[number];

export default function BusinessSettingsPage() {
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const updateBusinessProfile = useCygenixStore((s) => s.updateBusinessProfile);
  const resetDemoData = useCygenixStore((s) => s.resetDemoData);
  const [tab, setTab] = useState<SettingTab>("Business Profile");
  const [companyName, setCompanyName] = useState(activeBiz.companyName);
  const [gstin, setGstin] = useState(activeBiz.gstin);

  const [toggles, setToggles] = useState<Record<string, boolean>>({
    "2FA Verification": true,
    "Proposal Alerts": true,
    "Milestone Escrow Emails": true,
    "Auto-AI Brief Screening": true,
    "Tally Prime Sync Connector": true,
    "WhatsApp Business API": false,
  });

  const flip = (k: string) => {
    setToggles((p) => ({ ...p, [k]: !p[k] }));
    toast.success(`${k} updated.`);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="12 · Settings & Support"
        title="Settings & Support"
        description="Complete configuration workspace covering company details, team seats, security, GST invoices, AI advisor preferences, and legal controls."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-3 p-3 flex lg:flex-col gap-1 overflow-x-auto h-fit">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-3 py-2 rounded-[8px] text-left text-[12px] whitespace-nowrap cursor-pointer transition-colors ${
                tab === t
                  ? "bg-soft-beige text-primary font-semibold"
                  : "text-deep-espresso hover:bg-warm-ivory"
              }`}
            >
              {t}
            </button>
          ))}
        </Card>

        <Card className="lg:col-span-9 p-6 flex flex-col gap-5">
          <div className="border-b border-border-beige pb-3 flex items-center justify-between">
            <h2 className="cy-headline-sm text-deep-espresso">{tab}</h2>
            <StatusBadge status={activeBiz.verification} />
          </div>

          {(tab === "Business Profile" || tab === "Account Settings" || tab === "Invoices & Tax") && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Company Name">
                <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
              </Field>
              <Field label="GSTIN">
                <Input value={gstin} onChange={(e) => setGstin(e.target.value)} />
              </Field>
              <Field label="Registered Email">
                <Input value={activeBiz.email} readOnly />
              </Field>
              <Field label="Billing City">
                <Input value={`${activeBiz.city}, ${activeBiz.state}`} readOnly />
              </Field>
              <div className="sm:col-span-2 flex justify-end">
                <Button onClick={() => { updateBusinessProfile(activeBiz.id, { companyName, gstin }); toast.success(`${tab} saved.`); }}>
                  Save Changes
                </Button>
              </div>
            </div>
          )}

          {tab === "Team & Members" && (
            <div className="divide-y divide-border-beige text-[13px]">
              {[
                { name: activeBiz.contactName, role: "Owner", email: activeBiz.email },
                { name: "Suresh Nair", role: "Operations Manager", email: "ops@technova.demo" },
                { name: "Kavita Deshmukh", role: "Accounts / GST", email: "accounts@technova.demo" },
              ].map((m) => (
                <div key={m.email} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-deep-espresso">{m.name}</p>
                    <p className="text-[12px] text-muted-brown">{m.email}</p>
                  </div>
                  <StatusBadge status="active" />
                </div>
              ))}
            </div>
          )}

          {(tab === "Security & Privacy" || tab === "Notification Preferences" || tab === "AI Preferences" || tab === "Integrations") && (
            <div className="divide-y divide-border-beige">
              {Object.entries(toggles).map(([k, v]) => (
                <label key={k} className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
                  <div>
                    <p className="text-[13px] font-semibold text-deep-espresso">{k}</p>
                    <p className="text-[11px] text-muted-brown">Configured for {activeBiz.companyName} demo workspace.</p>
                  </div>
                  <input type="checkbox" checked={v} onChange={() => flip(k)} className="w-4 h-4 accent-primary" />
                </label>
              ))}
            </div>
          )}

          {(tab === "Credits & Payment" || tab === "Language & Appearance" || tab === "Help Center & Support" || tab === "Legal & Account") && (
            <div className="flex flex-col gap-4 text-[13px] text-deep-espresso">
              <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige">
                <p className="font-semibold">Current Configuration</p>
                <p className="text-[12px] text-muted-brown mt-1">
                  Editorial Enterprise Light Theme · Locale: en-IN (INR ₹ &amp; Credits) · Support desk: support@cygenix.demo
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => toast.info("Demo GST invoice archive downloaded.")}>
                  Export Demo Invoice Pack
                </Button>
                <Button variant="danger" onClick={() => { resetDemoData(); toast.success("Demo data reset cleanly."); }}>
                  Reset Demo Data
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
