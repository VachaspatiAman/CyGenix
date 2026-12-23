"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Button, Card, Field, Input, PageHeader } from "@/components/ui";

const TABS = ["Profile Settings", "Account & Security", "Notification Preferences", "Earnings & Payout Settings", "Support & Privacy"];

export default function FreelancerSettingsPage() {
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const updateFreelancerProfile = useCygenixStore((s) => s.updateFreelancerProfile);
  const resetDemoData = useCygenixStore((s) => s.resetDemoData);
  const [tab, setTab] = useState(TABS[0]);
  const [upiId, setUpiId] = useState(activeFl.upiId);
  const [hours, setHours] = useState(activeFl.availabilityHoursPerWeek);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="12 · Preferences" title="Settings & Support" description="Configure availability, payout destinations, notifications, and account preferences." />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-3 p-3 flex lg:flex-col gap-1 overflow-x-auto h-fit">
          {TABS.map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={`px-3 py-2 rounded-[8px] text-left text-[12px] whitespace-nowrap cursor-pointer ${tab === t ? "bg-soft-beige text-primary font-semibold" : "hover:bg-warm-ivory"}`}>
              {t}
            </button>
          ))}
        </Card>
        <Card className="lg:col-span-9 p-6 flex flex-col gap-5">
          <h2 className="cy-headline-sm text-deep-espresso border-b border-border-beige pb-3">{tab}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Default UPI Handle"><Input value={upiId} onChange={(e) => setUpiId(e.target.value)} /></Field>
            <Field label="Weekly Availability (Hrs)"><Input type="number" value={hours} onChange={(e) => setHours(Number(e.target.value))} /></Field>
          </div>
          <div className="flex flex-wrap justify-between gap-2 pt-3 border-t border-border-beige">
            <Button variant="danger" onClick={() => { resetDemoData(); toast.success("Demo data reset."); }}>Reset Demo Data</Button>
            <Button onClick={() => { updateFreelancerProfile(activeFl.id, { upiId, availabilityHoursPerWeek: hours }); toast.success("Settings saved."); }}>Save Settings</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
