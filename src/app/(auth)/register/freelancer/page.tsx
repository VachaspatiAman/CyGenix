"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card, Field, Input, ProgressBar, Textarea } from "@/components/ui";
import { useCygenixStore } from "@/store/useCygenixStore";

export default function RegisterFreelancerPage() {
  const router = useRouter();
  const registerFreelancer = useCygenixStore((s) => s.registerFreelancer);
  const allSkills = useCygenixStore((s) => s.skills);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    title: "UI/UX & Frontend",
    bio: "",
    city: "Bengaluru",
    state: "Karnataka",
    availabilityHoursPerWeek: 25,
    hourlyRateCredits: 8,
    upiId: "",
    skills: ["UI/UX", "React"] as string[],
  });

  const toggleSkill = (sk: string) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(sk)
        ? prev.skills.filter((s) => s !== sk)
        : [...prev.skills, sk],
    }));
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please enter your full name and email.");
      return;
    }
    const res = registerFreelancer(form);
    if (!res.ok) {
      toast.error(res.message);
      return;
    }
    toast.success("Contributor profile created! Welcome to CyGenix.");
    router.push("/freelancer/dashboard");
  };

  return (
    <AuthShell
      eyebrow={`01.${12 + step} · Contributor Setup · Step ${step} of 4`}
      title={step === 1 ? "Personal" : step === 2 ? "Skills &" : step === 3 ? "Availability &" : "Contributor"}
      italicWord={step === 1 ? "Details" : step === 2 ? "Interests" : step === 3 ? "Location" : "Verification"}
      description="Zero portfolio needed to begin. Complete 4 calm steps to unlock matched opportunities and instant payouts."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-[11px] font-semibold text-muted-brown">
            <span>4-Step Profile</span>
            <span>{step * 25}% Complete</span>
          </div>
          <ProgressBar value={step * 25} />
        </div>

        <form onSubmit={handleFinish} className="flex flex-col gap-4">
          {step === 1 && (
            <>
              <Field label="Full Name" required>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Divyansh Rao" required />
              </Field>
              <Field label="Email Address" required>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@domain.in" required />
              </Field>
              <Field label="Primary Role / Headline">
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </Field>
              <Field label="Short Bio">
                <Textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Share what problems you love solving..." />
              </Field>
            </>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-3">
              <span className="text-[12px] font-semibold text-deep-espresso">
                Select Skills ({form.skills.length} selected)
              </span>
              <div className="flex flex-wrap gap-2">
                {allSkills.map((sk) => {
                  const active = form.skills.includes(sk);
                  return (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => toggleSkill(sk)}
                      className={`px-3 py-1.5 rounded-full text-[12px] font-medium cursor-pointer border transition-colors ${
                        active
                          ? "bg-primary text-on-primary border-primary"
                          : "bg-warm-ivory text-deep-espresso border-border-beige hover:border-antique-bronze"
                      }`}
                    >
                      {sk}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City">
                  <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                </Field>
                <Field label="State">
                  <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Hours / Week">
                  <Input type="number" value={form.availabilityHoursPerWeek} onChange={(e) => setForm({ ...form, availabilityHoursPerWeek: Number(e.target.value) })} />
                </Field>
                <Field label="Rate (Credits / Hr)">
                  <Input type="number" value={form.hourlyRateCredits} onChange={(e) => setForm({ ...form, hourlyRateCredits: Number(e.target.value) })} />
                </Field>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <Field label="UPI ID for Demo Payouts">
                <Input value={form.upiId} onChange={(e) => setForm({ ...form, upiId: e.target.value })} placeholder="name@okhdfc" />
              </Field>
              <div className="p-4 rounded-[10px] bg-success-container text-on-success-container text-[12px]">
                Every completed milestone automatically appends to your verified CyGenix portfolio history.
              </div>
            </>
          )}

          <div className="flex items-center justify-between gap-2 pt-2">
            {step > 1 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : <span />}
            {step < 4 ? (
              <Button onClick={() => setStep(step + 1)}>
                Continue to Step {step + 1}
              </Button>
            ) : (
              <Button type="submit">Create Contributor Account</Button>
            )}
          </div>
        </form>
      </Card>
    </AuthShell>
  );
}
