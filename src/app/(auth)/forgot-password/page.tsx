"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card, Field, Input } from "@/components/ui";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success("Demo password reset link sent.");
  };

  return (
    <AuthShell
      eyebrow="01.07 · Account Recovery"
      title="Forgot"
      italicWord="Password"
      description="Enter your account email and we will send instructions to reset your credentials safely."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        {sent ? (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-[10px] bg-success-container text-on-success-container text-[13px]">
              A demo reset link has been prepared for <strong>{email}</strong>.
            </div>
            <Link href="/reset-password">
              <Button className="w-full">Open Reset Password Screen</Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field label="Registered Email" required>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.in"
              />
            </Field>
            <Button type="submit" size="lg" className="w-full">
              Send Reset Instructions
            </Button>
          </form>
        )}
        <Link href="/login" className="text-center text-[12px] text-primary font-semibold hover:underline">
          Back to Sign In
        </Link>
      </Card>
    </AuthShell>
  );
}
