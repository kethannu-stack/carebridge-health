import { PortalShell } from "@/components/layout/PortalShell";

export default function PharmacyLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell role="pharmacy">{children}</PortalShell>;
}

