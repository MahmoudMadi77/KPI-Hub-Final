import { kpis } from '@/lib/data';
import { notFound } from 'next/navigation';
import { KpiDetailsClient } from '@/components/kpi-details-client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function KpiPage({ params }: { params: { id: string } }) {
  const kpi = kpis.find((k) => k.id === params.id);

  if (!kpi) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6">
            <Link href="/dashboard" passHref>
                <Button variant="outline" size="sm">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Button>
            </Link>
        </div>
      <KpiDetailsClient initialKpi={kpi} />
    </div>
  );
}
