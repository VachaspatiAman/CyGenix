import { PortalShell } from "@/components/layouts/PortalShell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell role="SUPER_ADMIN">{children}</PortalShell>;
}
