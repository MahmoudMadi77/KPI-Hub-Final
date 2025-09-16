import { kpis } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { KpiEditForm } from '@/components/kpi-edit-form';

export default function EditKpiPage({ params }: { params: { id: string } }) {
  const kpi = kpis.find((k) => k.id === params.id);

  if (!kpi) {
    notFound();
  }

  // In a real app, you'd protect this route server-side with authentication checks.
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Edit KPI</CardTitle>
            <CardDescription>
              Update the details for this Key Performance Indicator.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <KpiEditForm kpi={kpi} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
