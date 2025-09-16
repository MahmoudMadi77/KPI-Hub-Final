import { DashboardLayoutClient } from "@/components/dashboard-layout-client";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
