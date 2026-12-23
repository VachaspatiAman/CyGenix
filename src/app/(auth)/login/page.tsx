"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Building2, UserCheck, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card, Field, Input } from "@/components/ui";
import { useCygenixStore } from "@/store/useCygenixStore";
import { SITE_CONFIG } from "@/config/site";
import type { UserRole } from "@/types";

export default function LoginPage() {
  const router = useRouter();
  const loginDemo = useCygenixStore((s) => s.loginDemo);
  const quickLoginRole = useCygenixStore((s) => s.quickLoginRole);

  const [portal, setPortal] = useState<"BUSINESS" | "FREELANCER">("BUSINESS");
  const [email, setEmail] = useState("business@cygenix.demo");
  const [password, setPassword] = useState<string>(SITE_CONFIG.demoPassword);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = loginDemo(email, password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    toast.success(res.message);
    if (res.role === "SUPER_ADMIN") router.push("/admin/dashboard");
    else if (res.role === "FREELANCER") router.push("/freelancer/dashboard");
    else router.push("/business/dashboard");
  };

  const handleQuickDemo = (role: UserRole) => {
    quickLoginRole(role);
    toast.success(`Entered ${role.replace("_", " ")} demo workspace.`);
    if (role === "SUPER_ADMIN") router.push("/admin/dashboard");
    else if (role === "FREELANCER") router.push("/freelancer/dashboard");
    else router.push("/business/dashboard");
  };

  return (
    <AuthShell
      eyebrow="01.04 · Portal Sign In"
      title="Welcome"
      italicWord="back."
      description="Sign in to access your Business Owner Studio or Contributor Opportunity Hub."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        <div>
          <h2 className="font-headline text-[28px] font-semibold text-deep-espresso">
            Sign in to CyGenix
          </h2>
          <p className="text-[13px] text-muted-brown mt-1">
            Select your portal and enter your credentials.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-[10px] bg-warm-ivory border border-border-beige">
          <button
            type="button"
            onClick={() => {
              setPortal("BUSINESS");
              setEmail("business@cygenix.demo");
            }}
            className={`py-2 rounded-[8px] text-[12px] font-semibold cursor-pointer transition-colors ${
              portal === "BUSINESS" ? "bg-primary text-on-primary" : "text-deep-espresso"
            }`}
          >
            Business Owner
          </button>
          <button
            type="button"
            onClick={() => {
              setPortal("FREELANCER");
              setEmail("freelancer@cygenix.demo");
            }}
            className={`py-2 rounded-[8px] text-[12px] font-semibold cursor-pointer transition-colors ${
              portal === "FREELANCER" ? "bg-primary text-on-primary" : "text-deep-espresso"
            }`}
          >
            Contributor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Email Address" required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.in"
              required
            />
          </Field>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-deep-espresso">
                Password <span className="text-error">*</span>
              </span>
              <Link
                href="/forgot-password"
                className="text-[12px] font-semibold text-primary hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-brown hover:text-deep-espresso cursor-pointer"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-[8px] bg-error-container text-on-error-container text-[12px]">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between text-[12px]">
            <label className="inline-flex items-center gap-2 text-deep-espresso cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded accent-primary" />
              <span>Keep me signed in</span>
            </label>
            <Link href="/otp-verification" className="text-primary font-semibold hover:underline">
              Verify via OTP
            </Link>
          </div>

          <Button type="submit" size="lg" className="w-full">
            Sign In &amp; Open Portal
          </Button>
        </form>

        <div className="pt-4 border-t border-border-beige flex flex-col gap-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-brown">
            Instant Demo Shortcuts (Password: Cygenix123!)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Button variant="secondary" size="sm" onClick={() => handleQuickDemo("BUSINESS")}>
              <Building2 className="w-3.5 h-3.5" />
              Business
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleQuickDemo("FREELANCER")}>
              <UserCheck className="w-3.5 h-3.5" />
              Freelancer
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleQuickDemo("SUPER_ADMIN")}>
              <ShieldCheck className="w-3.5 h-3.5" />
              Super Admin
            </Button>
          </div>
          <p className="text-[11px] text-muted-brown">
            Demo authentication only — Super Admin registration is disabled publicly.
          </p>
        </div>

        <div className="pt-3 border-t border-border-beige text-center text-[13px] text-muted-brown">
          New to CyGenix?{" "}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            Create an Account
          </Link>
        </div>
      </Card>
    </AuthShell>
  );
}
