import { PortalShell } from "@/components/layout/PortalShell";

export default function ChwLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell role="chw">{children}</PortalShell>;
}

