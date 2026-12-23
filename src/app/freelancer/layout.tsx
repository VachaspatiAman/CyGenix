import { PortalShell } from "@/components/layouts/PortalShell";

export default function FreelancerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell role="FREELANCER">{children}</PortalShell>;
}
