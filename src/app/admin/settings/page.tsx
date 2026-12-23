"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, Field, Input, PageHeader } from "@/components/ui";

export default function AdminSettingsPage() {
  const settings = useCygenixStore((s) => s.settings);
  const updateSettings = useCygenixStore((s) => s.updateSettings);
  const resetDemoData = useCygenixStore((s) => s.resetDemoData);
  const [form, setForm] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    toast.success("Platform settings updated.");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Configuration" title="Platform Settings" description="Configure demo credit conversion rates, fee percentages, verification policies, and support channels." />

      <Card className="p-6 max-w-3xl">
        <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Credit → INR Rate (₹ per 1 Cr)">
            <Input type="number" value={form.creditToInrRate} onChange={(e) => setForm({ ...form, creditToInrRate: Number(e.target.value) })} />
          </Field>
          <Field label="Platform Fee (%)">
            <Input type="number" value={form.platformFeePercent} onChange={(e) => setForm({ ...form, platformFeePercent: Number(e.target.value) })} />
          </Field>
          <Field label="Min Custom Purchase (Cr)">
            <Input type="number" value={form.minCustomPurchaseCredits} onChange={(e) => setForm({ ...form, minCustomPurchaseCredits: Number(e.target.value) })} />
          </Field>
          <Field label="Min Withdrawal (Cr)">
            <Input type="number" value={form.minWithdrawalCredits} onChange={(e) => setForm({ ...form, minWithdrawalCredits: Number(e.target.value) })} />
          </Field>
          <Field label="Support Email">
            <Input value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} />
          </Field>
          <Field label="Support Phone">
            <Input value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} />
          </Field>
          <label className="sm:col-span-2 flex items-center justify-between py-2 border-t border-border-beige cursor-pointer text-[13px]">
            <span>Enable automated AI Verification screening</span>
            <input type="checkbox" checked={form.autoAiScreening} onChange={(e) => setForm({ ...form, autoAiScreening: e.target.checked })} className="w-4 h-4 accent-primary" />
          </label>
          <div className="sm:col-span-2 flex flex-wrap justify-between gap-2 pt-3 border-t border-border-beige">
            <Button variant="danger" onClick={() => { resetDemoData(); toast.success("All demo records reset to seed state."); }}>
              Reset All Demo Data
            </Button>
            <Button type="submit">Save Platform Settings</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
