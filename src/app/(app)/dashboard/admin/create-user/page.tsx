import { UserCreationForm } from "@/components/user-creation-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateUserPage() {
  // In a real app, you'd protect this route server-side with authentication checks.
  // We will add client-side protection in the layout.
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Create New User</CardTitle>
            <CardDescription>
              Add a new faculty or admin account to the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UserCreationForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
