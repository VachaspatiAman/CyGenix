"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card, Field, Input, ProgressBar, Select, Textarea } from "@/components/ui";
import { useCygenixStore } from "@/store/useCygenixStore";

export default function RegisterBusinessPage() {
  const router = useRouter();
  const registerBusiness = useCygenixStore((s) => s.registerBusiness);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    industry: "Logistics & Cold Chain",
    size: "11–50 employees",
    city: "Pune",
    state: "Maharashtra",
    gstin: "",
    website: "",
    description: "",
  });

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName || !form.email || !form.contactName) {
      toast.error("Please fill in company name, contact name, and email.");
      return;
    }
    const res = registerBusiness(form);
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    toast.success("Business account created! Welcome to CyGenix.");
    router.push("/business/dashboard");
  };

  return (
    <AuthShell
      eyebrow={`01.${9 + step} · Business Setup · Step ${step} of 3`}
      title={step === 1 ? "Business" : step === 2 ? "Details &" : "Business"}
      italicWord={step === 1 ? "Registration" : step === 2 ? "Industry" : "Verification"}
      description="Three calm steps to set up your Business Owner Studio, GST details, and AI Verification status."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-[11px] font-semibold text-muted-brown">
            <span>3-Step Setup</span>
            <span>{Math.round((step / 3) * 100)}% Complete</span>
          </div>
          <ProgressBar value={(step / 3) * 100} />
        </div>

        <form onSubmit={handleFinish} className="flex flex-col gap-4">
          {step === 1 && (
            <>
              <Field label="Company Name" required>
                <Input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} placeholder="e.g. Kaveri Cold Chain Pvt Ltd" required />
              </Field>
              <Field label="Primary Contact Name" required>
                <Input value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} placeholder="Full name" required />
              </Field>
              <Field label="Work Email" required>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.in" required />
              </Field>
              <Field label="Phone Number">
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98204 51120" />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field label="Industry">
                <Select value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })}>
                  <option>Logistics &amp; Cold Chain</option>
                  <option>Manufacturing &amp; Textiles</option>
                  <option>Wholesale &amp; Distribution</option>
                  <option>Pharmaceuticals</option>
                  <option>Retail &amp; D2C</option>
                  <option>Technology &amp; SaaS</option>
                </Select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City">
                  <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                </Field>
                <Field label="Team Size">
                  <Select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })}>
                    <option>1–10 employees</option>
                    <option>11–50 employees</option>
                    <option>51–200 employees</option>
                    <option>201–500 employees</option>
                  </Select>
                </Field>
              </div>
              <Field label="Brief Description">
                <Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What operational challenges are you looking to solve?" />
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <Field label="GSTIN (Optional for Demo)">
                <Input value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} placeholder="27AABCT1040R1Z5" />
              </Field>
              <Field label="Company Website">
                <Input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://company.in" />
              </Field>
              <div className="p-4 rounded-[10px] bg-warning-container text-on-warning-container text-[12px]">
                AI Verification runs as an initial automated check. Uncertain records are routed to Manual Review without blocking your sandbox access.
              </div>
            </>
          )}

          <div className="flex items-center justify-between gap-2 pt-2">
            {step > 1 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : <span />}
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)}>
                Continue to Step {step + 1}
              </Button>
            ) : (
              <Button type="submit">Complete Registration</Button>
            )}
          </div>
        </form>
      </Card>
    </AuthShell>
  );
}
