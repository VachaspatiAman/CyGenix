import Link from "next/link";
import { Building2, UserCheck, ArrowRight } from "lucide-react";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Card } from "@/components/ui";

export default function SignUpPage() {
  return (
    <AuthShell
      eyebrow="01.05 · Choose Your Portal"
      title="Begin your"
      italicWord="CyGenix journey."
      description="Create a Business Owner account to post operational challenges, or join as a Contributor to earn with verified work history."
    >
      <Card className="p-7 sm:p-8 flex flex-col gap-5">
        <div>
          <h2 className="font-headline text-[28px] font-semibold text-deep-espresso">
            Create Your Account
          </h2>
          <p className="text-[13px] text-muted-brown mt-1">
            Select how you want to use CyGenix. (Super Admin accounts cannot be publicly registered.)
          </p>
        </div>

        <Link
          href="/register/business"
          className="p-5 rounded-[12px] bg-warm-ivory border border-antique-bronze hover:border-primary flex items-start justify-between gap-4 transition-colors"
        >
          <div className="flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-[10px] bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-headline text-[21px] font-semibold text-deep-espresso">
                Business Owner
              </h3>
              <p className="text-[12px] text-muted-brown mt-0.5">
                Diagnose bottlenecks with AI, buy credits, review proposals, and manage escrow deliverables.
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-primary mt-2 shrink-0" />
        </Link>

        <Link
          href="/register/freelancer"
          className="p-5 rounded-[12px] bg-warm-ivory border border-border-beige hover:border-primary flex items-start justify-between gap-4 transition-colors"
        >
          <div className="flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-[10px] bg-deep-espresso text-warm-ivory flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-headline text-[21px] font-semibold text-deep-espresso">
                Freelancer / Contributor
              </h3>
              <p className="text-[12px] text-muted-brown mt-0.5">
                Solve instant tasks, projects, or retainers and build a verified portfolio without needing one first.
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-primary mt-2 shrink-0" />
        </Link>

        <div className="pt-3 border-t border-border-beige text-center text-[13px] text-muted-brown">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Sign In
          </Link>
        </div>
      </Card>
    </AuthShell>
  );
}
