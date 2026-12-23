import Link from "next/link";
import { Button, Card } from "@/components/ui";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 archival-paper">
      <Card className="max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
        <span className="font-headline text-[54px] font-semibold text-primary leading-none">
          404
        </span>
        <h1 className="cy-headline-md text-deep-espresso">Page not found</h1>
        <p className="text-[13px] text-muted-brown">
          The page you requested does not exist or was moved during redevelopment.
        </p>
        <div className="flex gap-2">
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline">Sign In</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
