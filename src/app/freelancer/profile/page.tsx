"use client";

import React, { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Field,
  Input,
  PageHeader,
  ProgressBar,
  Textarea,
} from "@/components/ui";

export default function FreelancerProfilePage() {
  const activeFl = useCygenixStore((s) => s.getActiveFreelancer());
  const updateFreelancerProfile = useCygenixStore((s) => s.updateFreelancerProfile);
  const [form, setForm] = useState({
    name: activeFl.name,
    title: activeFl.title,
    city: activeFl.city,
    state: activeFl.state,
    phone: activeFl.phone,
    bio: activeFl.bio,
    hourlyRateCredits: activeFl.hourlyRateCredits,
    availabilityHoursPerWeek: activeFl.availabilityHoursPerWeek,
    upiId: activeFl.upiId,
    skillsInput: activeFl.skills.join(", "),
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateFreelancerProfile(activeFl.id, {
      name: form.name,
      title: form.title,
      city: form.city,
      state: form.state,
      phone: form.phone,
      bio: form.bio,
      hourlyRateCredits: form.hourlyRateCredits,
      availabilityHoursPerWeek: form.availabilityHoursPerWeek,
      upiId: form.upiId,
      skills: form.skillsInput.split(",").map((s) => s.trim()).filter(Boolean),
      profileCompletion: Math.min(100, Math.max(activeFl.profileCompletion, 88)),
    });
    toast.success("Contributor profile updated.");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="10 · Contributor Identity" title="My Profile" description="Keep your headline, bio, skills, certifications, and payout details up to date." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-4 p-6 flex flex-col gap-3 h-fit">
          <Avatar src={activeFl.avatar} name={activeFl.name} size="xl" />
          <div className="flex items-center gap-1.5">
            <h2 className="cy-headline-sm text-deep-espresso">{activeFl.name}</h2>
            {activeFl.verification === "verified" && <BadgeCheck className="w-5 h-5 text-primary" />}
          </div>
          <p className="text-[12px] text-muted-brown">{activeFl.title} · {activeFl.city}</p>
          <Badge tone="success">{activeFl.skillLevel}</Badge>
          <div className="pt-2">
            <div className="flex justify-between text-[11px] mb-1"><span>Profile Completion</span><strong>{activeFl.profileCompletion}%</strong></div>
            <ProgressBar value={activeFl.profileCompletion} />
          </div>
          <div className="pt-3 border-t border-border-beige text-[12px] flex flex-col gap-1.5">
            <span className="font-semibold text-deep-espresso">Certifications</span>
            {activeFl.certifications.map((c) => <span key={c} className="text-muted-brown">• {c}</span>)}
          </div>
        </Card>

        <Card className="lg:col-span-8 p-6">
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name" required><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Professional Title" required><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
            <Field label="City"><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></Field>
            <Field label="Phone"><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
            <Field label="Rate (Credits / Hr)"><Input type="number" value={form.hourlyRateCredits} onChange={(e) => setForm({ ...form, hourlyRateCredits: Number(e.target.value) })} /></Field>
            <Field label="Hours / Week"><Input type="number" value={form.availabilityHoursPerWeek} onChange={(e) => setForm({ ...form, availabilityHoursPerWeek: Number(e.target.value) })} /></Field>
            <Field label="UPI Payout ID"><Input value={form.upiId} onChange={(e) => setForm({ ...form, upiId: e.target.value })} /></Field>
            <Field label="Skills (comma separated)"><Input value={form.skillsInput} onChange={(e) => setForm({ ...form, skillsInput: e.target.value })} /></Field>
            <div className="sm:col-span-2">
              <Field label="Professional Bio"><Textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></Field>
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
