import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button, Card } from "@/components/ui";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 archival-paper">
      <Card className="max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
        <span className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" />
        </span>
        <h1 className="cy-headline-md text-deep-espresso">Access Restricted</h1>
        <p className="text-[13px] text-muted-brown">
          This area requires a different portal role in demo mode. Switch roles from the login screen to continue.
        </p>
        <Link href="/login">
          <Button>Switch Demo Account</Button>
        </Link>
      </Card>
    </div>
  );
}
