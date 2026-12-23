"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card, Input } from "@/components/ui";

export default function OtpVerificationPage() {
  const router = useRouter();
  const [digits, setDigits] = useState(["4", "8", "2", "1", "9", "0"]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Demo OTP verified successfully.");
    router.push("/business/dashboard");
  };

  return (
    <AuthShell
      eyebrow="01.06 · Security Check"
      title="Enter 6-Digit"
      italicWord="OTP"
      description="We sent a one-time demo verification code to your registered email and mobile number."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        <div>
          <h2 className="font-headline text-[26px] font-semibold text-deep-espresso">
            Verify Your Session
          </h2>
          <p className="text-[13px] text-muted-brown mt-1">
            Any 6 digits succeed in demo mode.
          </p>
        </div>

        <form onSubmit={handleVerify} className="flex flex-col gap-5">
          <div className="grid grid-cols-6 gap-2">
            {digits.map((d, i) => (
              <Input
                key={i}
                value={d}
                maxLength={1}
                onChange={(e) => {
                  const next = [...digits];
                  next[i] = e.target.value.replace(/\D/g, "").slice(-1);
                  setDigits(next);
                }}
                className="text-center font-semibold text-[18px] tabular-nums"
              />
            ))}
          </div>
          <Button type="submit" size="lg" className="w-full">
            Confirm &amp; Continue
          </Button>
          <div className="flex items-center justify-between text-[12px] text-muted-brown">
            <button
              type="button"
              onClick={() => toast.info("Demo OTP resent: 482190")}
              className="text-primary font-semibold hover:underline cursor-pointer"
            >
              Resend Code
            </button>
            <Link href="/login" className="hover:text-deep-espresso">
              Back to Login
            </Link>
          </div>
        </form>
      </Card>
    </AuthShell>
  );
}
