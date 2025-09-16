import { UserManagementTable } from "@/components/user-management-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ManageUsersPage() {
    // In a real app, you'd protect this route server-side with authentication checks.
    // The client-side layout already protects this route.
    return (
        <div className="container mx-auto p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-bold">Manage Users</CardTitle>
                    <CardDescription>
                        View, edit, and manage all user accounts in the system.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <UserManagementTable />
                </CardContent>
            </Card>
        </div>
    );
}
