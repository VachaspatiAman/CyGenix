import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  Badge,
  BrandLogo,
  Button,
  Card,
  Field,
  Input,
  ProgressBar,
  StatusBadge,
} from "@/components/ui";

const SWATCHES = [
  { name: "Warm Ivory", hex: "#F5F0E7", cls: "bg-warm-ivory" },
  { name: "Soft Beige", hex: "#E9DFD0", cls: "bg-soft-beige" },
  { name: "Card Surface", hex: "#FCFAF6", cls: "bg-card-surface" },
  { name: "Deep Espresso", hex: "#38251B", cls: "bg-deep-espresso" },
  { name: "Muted Brown", hex: "#786657", cls: "bg-muted-brown" },
  { name: "Antique Bronze", hex: "#A77B50", cls: "bg-antique-bronze" },
  { name: "Primary", hex: "#7D562F", cls: "bg-primary" },
  { name: "Success Sage", hex: "#53634D", cls: "bg-success" },
  { name: "Warning Amber", hex: "#7D571D", cls: "bg-warning" },
  { name: "Error Rust", hex: "#9A4436", cls: "bg-error" },
];

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen archival-paper px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-beige pb-5">
          <BrandLogo subtitle="Editorial Enterprise Design System" />
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4" />
              Back to Landing
            </Button>
          </Link>
        </div>

        <section className="flex flex-col gap-3">
          <h1 className="cy-display-lg text-deep-espresso">
            CyGenix — Design System
          </h1>
          <p className="text-[15px] text-muted-brown max-w-2xl">
            Canonical palette, typography, elevation, and UI primitives extracted directly
            from Google Stitch (`DESIGN.md` &amp; `tailwind.config.js`).
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="cy-headline-md text-deep-espresso">Color Palette</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {SWATCHES.map((s) => (
              <Card key={s.name} className="overflow-hidden">
                <div className={`h-20 w-full ${s.cls} border-b border-border-beige`} />
                <div className="p-3">
                  <p className="text-[12px] font-semibold text-deep-espresso">{s.name}</p>
                  <p className="text-[11px] text-muted-brown font-mono">{s.hex}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 flex flex-col gap-3">
            <h2 className="cy-headline-sm text-deep-espresso">Typography</h2>
            <p className="cy-display-lg text-deep-espresso">Cormorant Display</p>
            <p className="cy-headline-md text-deep-espresso">Editorial Heading</p>
            <p className="text-[14px] text-deep-espresso">
              Inter Regular body copy for calm, trustworthy enterprise workflows.
            </p>
            <p className="text-[24px] font-medium tabular-nums text-primary">
              ₹1,25,000 · 240 Credits
            </p>
          </Card>

          <Card className="p-6 flex flex-col gap-4">
            <h2 className="cy-headline-sm text-deep-espresso">Buttons &amp; Status Badges</h2>
            <div className="flex flex-wrap gap-2">
              <Button>Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusBadge status="verified" />
              <StatusBadge status="in_review" />
              <StatusBadge status="pending" />
              <StatusBadge status="suspended" />
              <Badge tone="primary">Instant Earning</Badge>
            </div>
            <ProgressBar value={78} />
            <Field label="Sample Input Field" required>
              <Input placeholder="Enter your business GSTIN or email..." />
            </Field>
          </Card>
        </section>
      </div>
    </div>
  );
}
