import Link from "next/link";
import { MailCheck } from "lucide-react";
import { AuthShell } from "@/components/layouts/AuthShell";
import { Button, Card } from "@/components/ui";

export default function EmailVerificationPage() {
  return (
    <AuthShell
      eyebrow="01.09 · Email Verification"
      title="Check Your"
      italicWord="Inbox"
      description="Confirm your email address to unlock credit top-ups, requirement publishing, and verified badge checks."
    >
      <Card className="p-8 flex flex-col items-center text-center gap-4">
        <span className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
          <MailCheck className="w-6 h-6" />
        </span>
        <h2 className="font-headline text-[26px] font-semibold text-deep-espresso">
          Email Confirmed (Demo)
        </h2>
        <p className="text-[13px] text-muted-brown max-w-sm">
          In production, clicking the emailed token activates your workspace. In demo mode you can proceed directly.
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          <Link href="/business/dashboard"><Button>Go to Business Portal</Button></Link>
          <Link href="/freelancer/dashboard"><Button variant="outline">Go to Freelancer Portal</Button></Link>
        </div>
      </Card>
    </AuthShell>
  );
}
