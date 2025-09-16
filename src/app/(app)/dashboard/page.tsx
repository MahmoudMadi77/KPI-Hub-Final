import { KpiDashboardClient } from "@/components/kpi-dashboard-client";

export default async function DashboardPage() {
  // We are using a client component to handle role-based filtering
  // as this server component doesn't have access to the client-side auth context.
  return <KpiDashboardClient />;
}
