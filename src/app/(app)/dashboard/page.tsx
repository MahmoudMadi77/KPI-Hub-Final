import { kpis as allKpis } from "@/lib/data";
import { KpiCard } from "@/components/kpi-card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { headers } from "next/headers";

// This is a placeholder for getting the current user. In a real app, this would come from a session.
// For this mock, we can't use hooks in server components, so we'll filter on client or assume a user.
// Since we are mocking auth, we'll display a generic dashboard page.
// The actual filtering will happen on a client component if needed, but for now we will show all.
// A client component wrapper could be created to fetch the user and filter KPIs.

export default async function DashboardPage() {
  // A real implementation would fetch the user from the session and filter KPIs:
  // const user = await getSessionUser();
  // const userKpis = allKpis.filter(kpi => kpi.assignedTo.includes(user.id) || user.role === 'admin' || user.role === 'super-admin');
  
  // For the purpose of this example, we show all KPIs.
  // A client component could use the useAuth hook to get the user and filter.
  
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of Key Performance Indicators.
          </p>
        </div>
        {/* We would normally check user role here, but for mock, we link directly.
            The sidebar already handles role-based visibility of this link's equivalent. */}
        <Link href="/dashboard/admin/create-kpi" passHref>
           <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create KPI
            </Button>
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {allKpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>
       {allKpis.length === 0 && (
        <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
            <h3 className="text-lg font-semibold text-muted-foreground">No KPIs Found</h3>
            <p className="text-sm text-muted-foreground">Admins can create a new KPI to get started.</p>
        </div>
       )}
    </div>
  );
}
