import Link from "next/link";
import { KPI, KpiStatus } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { users } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface KpiCardProps {
  kpi: KPI;
}

const statusVariant: Record<KpiStatus, "default" | "secondary" | "outline" | "destructive"> = {
    'Pending Submission': 'secondary',
    'Submitted': 'default',
    'Feedback Provided': 'outline',
    'Completed': 'default', // could be a success variant if we add one
}

const statusColor: Record<KpiStatus, string> = {
    'Pending Submission': 'bg-yellow-500',
    'Submitted': 'bg-blue-500',
    'Feedback Provided': 'bg-purple-500',
    'Completed': 'bg-green-500',
}


export function KpiCard({ kpi }: KpiCardProps) {
  const assignedUsers = users.filter(user => kpi.assignedTo.includes(user.id));

  return (
    <Link href={`/dashboard/kpi/${kpi.id}`} className="group block">
      <Card className="flex h-full flex-col transition-all duration-200 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl font-semibold leading-tight">{kpi.title}</CardTitle>
            <Badge variant={statusVariant[kpi.status]} className="whitespace-nowrap">
                <span className={cn("mr-2 h-2 w-2 rounded-full", statusColor[kpi.status])} />
                {kpi.status}
            </Badge>
          </div>
          <CardDescription className="line-clamp-2 pt-1">{kpi.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="text-sm font-medium">Assigned To:</div>
          <div className="flex -space-x-2 overflow-hidden mt-2">
            {assignedUsers.map(user => (
              <Avatar key={user.id} className="h-8 w-8 border-2 border-card">
                <AvatarImage src={user.avatarUrl} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            ))}
            {assignedUsers.length === 0 && <p className="text-xs text-muted-foreground">No one assigned</p>}
          </div>
        </CardContent>
        <CardFooter>
            <div className="text-sm font-medium text-primary flex items-center">
                View Details
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
