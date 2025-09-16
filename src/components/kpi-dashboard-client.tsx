"use client";

import { useAuth } from "@/hooks/use-auth";
import { kpis as allKpis } from "@/lib/data";
import { KpiCard } from "@/components/kpi-card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

export function KpiDashboardClient() {
  const { user } = useAuth();

  const userKpis = useMemo(() => {
    if (!user) return [];
    if (user.role === "admin" || user.role === "super-admin") {
      return allKpis;
    }
    return allKpis.filter((kpi) => kpi.assignedTo.includes(user.id));
  }, [user]);

  const canCreateKpi = user && (user.role === 'admin' || user.role === 'super-admin');

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of Key Performance Indicators.
          </p>
        </div>
        {canCreateKpi && (
          <Link href="/dashboard/admin/create-kpi" passHref>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create KPI
            </Button>
          </Link>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {userKpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>
      {userKpis.length === 0 && (
        <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
          <h3 className="text-lg font-semibold text-muted-foreground">No KPIs Found</h3>
          <p className="text-sm text-muted-foreground">
            {canCreateKpi 
              ? "You can create a new KPI to get started."
              : "No KPIs have been assigned to you yet."
            }
          </p>
        </div>
      )}
    </div>
  );
}
