"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { users } from "@/lib/data";
import { useState } from "react";
import { Label } from "./ui/label";

export function LoginForm() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUserId) {
      login(selectedUserId);
      router.push("/dashboard");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <div className="space-y-2">
      <Label htmlFor="user-select">Select User</Label>
        <Select onValueChange={setSelectedUserId} required>
          <SelectTrigger id="user-select" className="w-full">
            <SelectValue placeholder="Select a user to log in as" />
          </SelectTrigger>
          <SelectContent>
            {users.map((user) => (
              <SelectItem key={user.id} value={user.id}>
                {user.name} ({user.role})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="w-full" disabled={!selectedUserId}>
        Login
      </Button>
    </form>
  );
}
