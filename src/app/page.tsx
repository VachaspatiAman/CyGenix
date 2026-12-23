import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/ui";

export default function WelcomeLandingPage() {
  return (
    <div className="min-h-screen flex flex-col archival-paper">
      {/* Top Header — exact Stitch WelcomeLanding */}
      <header className="sticky top-0 z-40 w-full bg-card-surface/95 border-b border-border-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between gap-6">
          <BrandLogo href="/" />
          <nav
            aria-label="Landing Navigation"
            className="hidden md:flex items-center gap-7 text-[13px] text-deep-espresso"
          >
            <a href="#how-it-works" className="hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#portals" className="hover:text-primary transition-colors">
              Portals
            </a>
            <a href="#solutions" className="hover:text-primary transition-colors">
              Solutions
            </a>
            <Link href="/design-system" className="hover:text-primary transition-colors">
              Design System
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden sm:inline-flex px-4 py-2 rounded-[10px] bg-warm-ivory border border-border-beige hover:border-primary text-[12px] font-semibold text-deep-espresso transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2 rounded-[10px] bg-primary hover:bg-primary-hover text-[12px] font-semibold text-on-primary transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border-beige">
        <svg
          className="pointer-events-none select-none absolute inset-0 w-full h-full opacity-[0.10]"
          viewBox="0 0 1280 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M36 84 V36 H84 M36 52 H52 V36" stroke="#786657" strokeWidth="1" strokeLinecap="round" />
          <path
            d="M960 720 V340 C960 210 1065 105 1195 105 C1228 105 1260 112 1288 124"
            stroke="#786657"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="1160" cy="340" r="145" stroke="#A77B50" strokeWidth="0.8" strokeDasharray="2 5" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
                CyGenix Editorial Enterprise
              </span>
            </div>
            <h1 className="cy-display-lg text-deep-espresso text-[42px] sm:text-[54px] leading-[1.08]">
              From someone&apos;s challenge{" "}
              <span className="italic font-normal">to someone&apos;s opportunity.</span>
            </h1>
            <p className="text-[16px] text-deep-espresso/90 max-w-2xl leading-relaxed">
              CyGenix connects Indian business owners—shopkeepers, manufacturers, and
              regional enterprises—with skilled young contributors. Diagnose bottlenecks
              with AI, fund INR escrow safely, and receive verified outcomes.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-primary hover:bg-primary-hover text-on-primary text-[14px] font-semibold transition-colors"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-card-surface border border-border-beige hover:border-primary text-deep-espresso text-[14px] font-semibold transition-colors"
              >
                Sign In to Portal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-card-surface border border-antique-bronze rounded-[12px] p-6 flex flex-col gap-4 shadow-[0_1px_3px_rgba(56,37,27,0.04)]">
            <div className="flex items-center justify-between border-b border-border-beige pb-3">
              <span className="text-[11px] font-semibold text-primary inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Platform Blueprint
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                AI Verified Flow
              </span>
            </div>
            <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige flex flex-col gap-1.5">
              <span className="text-[11px] font-medium text-muted-brown">
                Business Challenge · Pune
              </span>
              <p className="font-headline text-[22px] font-semibold text-deep-espresso leading-tight">
                Cold-Room Sensor Log Automation
              </p>
              <p className="text-[13px] text-deep-espresso/90">
                Manual register entries across 4 hubs replaced with automated Tally CSV alerts.
              </p>
            </div>
            <div className="p-4 rounded-[10px] bg-warm-ivory border border-border-beige flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/images/avatar_vikram.jpg"
                  alt="Karthik Iyer"
                  className="w-10 h-10 rounded-full object-cover border border-border-beige"
                />
                <div>
                  <span className="text-[11px] font-medium text-muted-brown block">
                    Matched Contributor
                  </span>
                  <p className="text-[13px] font-semibold text-deep-espresso">
                    Karthik Iyer · 6 Days
                  </p>
                </div>
              </div>
              <span className="font-metric text-[18px] font-semibold text-deep-espresso tabular-nums">
                ₹24,000
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-muted-brown pt-1">
              <ShieldCheck className="w-4 h-4 text-success shrink-0" />
              <span>Demo Credits &amp; Escrow Protected · No Real Payments</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="bg-soft-beige border-b border-border-beige archival-paper-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <span className="font-metric text-[36px] font-semibold text-deep-espresso tabular-nums">
              1,420+
            </span>
            <p className="text-[13px] text-deep-espresso mt-1">Indian SMEs active</p>
          </div>
          <div>
            <span className="font-metric text-[36px] font-semibold text-deep-espresso tabular-nums">
              ₹3.8 Cr
            </span>
            <p className="text-[13px] text-deep-espresso mt-1">Escrow payouts settled</p>
          </div>
          <div>
            <span className="font-metric text-[36px] font-semibold text-deep-espresso tabular-nums">
              3,900+
            </span>
            <p className="text-[13px] text-deep-espresso mt-1">Verified contributors</p>
          </div>
          <div>
            <span className="font-metric text-[36px] font-semibold text-primary tabular-nums">
              0
            </span>
            <p className="text-[13px] text-deep-espresso mt-1">Portfolio needed to start</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto w-full px-6 lg:px-10 py-16 flex flex-col gap-8"
      >
        <div>
          <span className="text-[12px] font-semibold text-primary">Structured Execution</span>
          <h2 className="cy-headline-lg text-deep-espresso mt-1">
            Three steps from <span className="italic font-normal">bottleneck to clarity</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-card-surface border border-border-beige rounded-[12px] p-6 flex flex-col gap-3">
            <span className="w-10 h-10 rounded-[10px] bg-soft-beige text-primary flex items-center justify-center font-metric text-[18px] font-semibold">
              01
            </span>
            <h3 className="font-headline text-[22px] font-semibold text-deep-espresso">
              AI Problem Diagnosis
            </h3>
            <p className="text-[13px] text-deep-espresso/90 leading-relaxed">
              Describe your business issue in plain language and receive a structured scope
              and INR budget.
            </p>
          </article>
          <article className="bg-card-surface border border-border-beige rounded-[12px] p-6 flex flex-col gap-3">
            <span className="w-10 h-10 rounded-[10px] bg-soft-beige text-primary flex items-center justify-center font-metric text-[18px] font-semibold">
              02
            </span>
            <h3 className="font-headline text-[22px] font-semibold text-deep-espresso">
              Match &amp; Fund Escrow
            </h3>
            <p className="text-[13px] text-deep-espresso/90 leading-relaxed">
              Pick a solution template, connect with a specialist, or publish to the
              contributor feed.
            </p>
          </article>
          <article className="bg-card-surface border border-border-beige rounded-[12px] p-6 flex flex-col gap-3">
            <span className="w-10 h-10 rounded-[10px] bg-soft-beige text-primary flex items-center justify-center font-metric text-[18px] font-semibold">
              03
            </span>
            <h3 className="font-headline text-[22px] font-semibold text-deep-espresso">
              Verify &amp; Settle
            </h3>
            <p className="text-[13px] text-deep-espresso/90 leading-relaxed">
              Deliverables pass AI quality checks before sign-off and instant UPI or bank
              payout.
            </p>
          </article>
        </div>
      </section>

      {/* Portals */}
      <section
        id="portals"
        className="max-w-7xl mx-auto w-full px-6 lg:px-10 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <article className="bg-card-surface border border-antique-bronze rounded-[12px] p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold text-primary">Business Owner Portal</span>
            <h2 className="font-headline text-[28px] font-semibold text-deep-espresso">
              For Traditional &amp; Growing Businesses
            </h2>
            <p className="text-[14px] text-deep-espresso/90 leading-relaxed">
              AI diagnostics, ready-to-deploy solution templates, and GST-compliant escrow
              execution.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register/business"
              className="px-5 py-2.5 rounded-[10px] bg-primary hover:bg-primary-hover text-on-primary text-[12px] font-semibold transition-colors"
            >
              Register Business
            </Link>
            <Link
              href="/business/dashboard"
              className="px-5 py-2.5 rounded-[10px] bg-warm-ivory border border-border-beige hover:border-primary text-deep-espresso text-[12px] font-semibold transition-colors"
            >
              Preview Business Demo
            </Link>
          </div>
        </article>
        <article className="bg-deep-espresso text-warm-ivory rounded-[12px] p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold text-soft-beige">Contributor Portal</span>
            <h2 className="font-headline text-[28px] font-semibold text-warm-ivory">
              For Young Talent &amp; Specialists
            </h2>
            <p className="text-[14px] text-soft-beige leading-relaxed">
              Instant tasks, projects, and retainers with AI-verified portfolio history and
              guaranteed INR payouts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register/freelancer"
              className="px-5 py-2.5 rounded-[10px] bg-primary hover:bg-primary-hover text-on-primary text-[12px] font-semibold transition-colors"
            >
              Join as Contributor
            </Link>
            <Link
              href="/freelancer/dashboard"
              className="px-5 py-2.5 rounded-[10px] border border-soft-champagne/40 text-warm-ivory hover:bg-warm-ivory/10 text-[12px] font-semibold transition-colors"
            >
              Preview Contributor Demo
            </Link>
          </div>
        </article>
      </section>

      {/* Footer */}
      <footer
        id="solutions"
        className="mt-auto bg-soft-beige border-t border-border-beige archival-paper-beige"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-deep-espresso">
          <span>CyGenix Editorial Enterprise · Problem-solving &amp; Verified Earning Platform</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/login" className="hover:text-primary">
              Login
            </Link>
            <Link href="/signup" className="hover:text-primary">
              Sign Up
            </Link>
            <Link href="/forgot-password" className="hover:text-primary">
              Recover Account
            </Link>
            <Link href="/admin/dashboard" className="hover:text-primary">
              Admin Demo
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
