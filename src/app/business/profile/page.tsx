"use client";

import React, { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, Button, Card, Field, Input, PageHeader, StatusBadge, Textarea } from "@/components/ui";

export default function BusinessProfilePage() {
  const activeBiz = useCygenixStore((s) => s.getActiveBusiness());
  const updateBusinessProfile = useCygenixStore((s) => s.updateBusinessProfile);
  const [form, setForm] = useState({
    companyName: activeBiz.companyName,
    contactName: activeBiz.contactName,
    phone: activeBiz.phone,
    industry: activeBiz.industry,
    city: activeBiz.city,
    state: activeBiz.state,
    gstin: activeBiz.gstin,
    website: activeBiz.website,
    description: activeBiz.description,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessProfile(activeBiz.id, form);
    toast.success("Company profile saved.");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Business Identity"
        title="Company Profile"
        description="Manage verified company credentials, GSTIN invoicing details, and public profile copy."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-4 p-6 flex flex-col items-start gap-3 h-fit">
          <Avatar src={activeBiz.avatar} name={activeBiz.companyName} size="xl" />
          <div className="flex items-center gap-1.5">
            <h2 className="cy-headline-sm text-deep-espresso">{activeBiz.companyName}</h2>
            {activeBiz.verification === "verified" && <BadgeCheck className="w-5 h-5 text-primary" />}
          </div>
          <p className="text-[12px] text-muted-brown">{activeBiz.industry} · {activeBiz.city}</p>
          <StatusBadge status={activeBiz.verification} />
          <div className="w-full pt-3 border-t border-border-beige text-[12px] flex flex-col gap-1.5">
            <div className="flex justify-between"><span className="text-muted-brown">GSTIN</span><strong className="font-mono text-[11px]">{activeBiz.gstin}</strong></div>
            <div className="flex justify-between"><span className="text-muted-brown">Rating</span><strong>{activeBiz.rating} ★</strong></div>
            <div className="flex justify-between"><span className="text-muted-brown">Completed Projects</span><strong>{activeBiz.completedProjects}</strong></div>
          </div>
        </Card>

        <Card className="lg:col-span-8 p-6">
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Company Name" required>
              <Input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
            </Field>
            <Field label="Contact Person" required>
              <Input value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
            </Field>
            <Field label="Phone">
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </Field>
            <Field label="Industry">
              <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
            </Field>
            <Field label="City">
              <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </Field>
            <Field label="State">
              <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </Field>
            <Field label="GSTIN">
              <Input value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} />
            </Field>
            <Field label="Website">
              <Input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Company Bio">
                <Textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </Field>
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit">Save Profile Changes</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
