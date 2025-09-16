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

export default async function DashboardPage() {
  // A real implementation would fetch the user from the session
  // const user = await getSessionUser();
  // const userKpis = allKpis.filter(kpi => kpi.assignedTo.includes(user.id));
  
  // For the purpose of this example, we'll assume we can determine role somehow server-side
  // A robust solution would use a proper auth library.
  // Here we'll just show all KPIs for simplicity, as we can't access client-side auth context here.
  
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your Key Performance Indicators.
          </p>
        </div>
        {/* We would normally check user role here */}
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
