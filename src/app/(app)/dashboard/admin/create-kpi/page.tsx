import { KpiCreationForm } from "@/components/kpi-creation-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateKpiPage() {
  // In a real app, you'd protect this route server-side with authentication checks.
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Create New KPI</CardTitle>
            <CardDescription>
              Define a new Key Performance Indicator and assign it to faculty members.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <KpiCreationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
