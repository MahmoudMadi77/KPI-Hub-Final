"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Role } from "@/lib/types";
import { Copy, RefreshCw } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long."),
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters long."),
  role: z.enum(["user", "admin", "super-admin"]),
  avatarUrl: z.string().url("Please enter a valid URL for the avatar."),
});

export function UserCreationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordInputType, setPasswordInputType] = useState<"password" | "text">("password");
  const { toast } = useToast();
  const router = useRouter();
  const { addUser } = useAuth();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "user",
      avatarUrl: "https://picsum.photos/seed/newuser/100/100",
    },
  });

  const handleGeneratePassword = () => {
    const newPassword = Math.random().toString(36).slice(-10);
    form.setValue("password", newPassword, { shouldValidate: true });
    setPasswordInputType("text");
  };

  const handleCopyPassword = () => {
    const password = form.getValues("password");
    if(password) {
        navigator.clipboard.writeText(password);
        toast({
            title: "Copied!",
            description: "Password copied to clipboard.",
        })
    }
  }


  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    // In a real app, you would send this to your backend to create the user.
    // Here we are using a mock client-side function from our AuthContext.
    addUser({
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role as Role,
        avatarUrl: values.avatarUrl || `https://picsum.photos/seed/${values.name.replace(/\s/g, '')}/100/100`,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "User Created!",
        description: `Account for "${values.name}" has been successfully created.`,
      });
      // Optionally redirect or clear form
      form.reset();
      setPasswordInputType("password");
      // router.push("/dashboard/admin/users"); // Example redirect
    }, 1000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Dr. Jane Smith" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input type="email" placeholder="jane.smith@university.edu" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <div className="flex items-center gap-2">
                <FormControl>
                  <Input type={passwordInputType} placeholder="••••••••" {...field} onFocus={() => setPasswordInputType("password")} />
                </FormControl>
                <Button type="button" variant="ghost" size="icon" onClick={handleGeneratePassword} aria-label="Generate Password">
                    <RefreshCw className="h-4 w-4" />
                </Button>
                 <Button type="button" variant="ghost" size="icon" onClick={handleCopyPassword} aria-label="Copy Password" disabled={!field.value}>
                    <Copy className="h-4 w-4" />
                </Button>
              </div>
              <FormDescription>
                Must be at least 8 characters long. You can also generate one.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a role for the user" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="user">User (Faculty)</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="super-admin">Super Admin</SelectItem>
                    </SelectContent>
                </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="avatarUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Avatar URL</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com/avatar.png" {...field} />
              </FormControl>
               <FormDescription>
                Uses a random placeholder if left empty.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </Button>
      </form>
    </Form>
  );
}
