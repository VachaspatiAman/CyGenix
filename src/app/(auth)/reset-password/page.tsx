"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card, Field, Input } from "@/components/ui";

export default function ResetPasswordPage() {
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.length < 8 || pw !== confirm) {
      toast.error("Passwords must match and be at least 8 characters.");
      return;
    }
    setDone(true);
    toast.success("Password updated (demo mode).");
  };

  return (
    <AuthShell
      eyebrow="01.08 · Update Credentials"
      title="Reset"
      italicWord="Password"
      description="Choose a strong password to protect your CyGenix workspace and escrow approvals."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        {done ? (
          <div className="flex flex-col gap-4 text-center">
            <h2 className="font-headline text-[26px] font-semibold text-deep-espresso">
              Password Updated
            </h2>
            <p className="text-[13px] text-muted-brown">
              You can now sign in with your demo credentials.
            </p>
            <Link href="/login">
              <Button className="w-full">Return to Login</Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field label="New Password" required>
              <Input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
            </Field>
            <Field label="Confirm Password" required>
              <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </Field>
            <Button type="submit" size="lg" className="w-full">
              Update Password
            </Button>
          </form>
        )}
      </Card>
    </AuthShell>
  );
}
