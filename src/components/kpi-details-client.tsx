"use client";

import { useState } from "react";
import { KPI, Report } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { KpiActions } from "./kpi-actions";
import { CommentThread } from "./comment-thread";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "./ui/button";
import { Pencil } from "lucide-react";
import Link from "next/link";

interface KpiDetailsClientProps {
  initialKpi: KPI;
}

export function KpiDetailsClient({ initialKpi }: KpiDetailsClientProps) {
  const [kpi, setKpi] = useState(initialKpi);
  const { user } = useAuth();

  // In a real app, you would have a more robust way of handling reports for different users.
  // For this mock, we'll just use the first report if it exists, or create a placeholder.
  const userReport: Report | undefined = kpi.reports.find(r => r.userId === user?.id);
  
  const handleReportUpdate = (updatedReport: Report) => {
    setKpi(prevKpi => {
        const otherReports = prevKpi.reports.filter(r => r.userId !== user?.id);
        const newStatus = updatedReport.comments.length > (userReport?.comments.length || 0) && user?.role !== 'admin'
            ? prevKpi.status // if user adds comment, status doesn't change
            : 'Submitted'; 

        const finalStatus = user?.role === 'admin' ? 'Feedback Provided' : newStatus;

        return {
            ...prevKpi,
            reports: [...otherReports, updatedReport],
            status: finalStatus,
        }
    });
  }

  const canEditKpi = user && (user.role === 'admin' || user.role === 'super-admin');

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-3xl font-bold">{kpi.title}</CardTitle>
                <CardDescription>{kpi.description}</CardDescription>
            </div>
            {canEditKpi && (
                <Link href={`/dashboard/kpi/${kpi.id}/edit`} passHref>
                    <Button variant="outline" size="sm">
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit KPI
                    </Button>
                </Link>
            )}
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="submission" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="submission">Submission & Progress</TabsTrigger>
            <TabsTrigger value="discussion">Discussion</TabsTrigger>
          </TabsList>
          <TabsContent value="submission" className="mt-4">
            <KpiActions report={userReport} onReportUpdate={handleReportUpdate} kpiTemplateUrl={kpi.reportTemplateUrl} />
          </TabsContent>
          <TabsContent value="discussion" className="mt-4">
             <CommentThread report={userReport} onReportUpdate={handleReportUpdate} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
