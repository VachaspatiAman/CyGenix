import { PortalShell } from "@/components/layouts/PortalShell";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell role="BUSINESS">{children}</PortalShell>;
}
