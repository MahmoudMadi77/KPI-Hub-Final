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
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Loader2 } from "lucide-react";
import { Separator } from "./ui/separator";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long."),
  avatar: z.any().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
})
.refine(data => {
    if (data.newPassword && !data.currentPassword) {
        return false;
    }
    return true;
}, {
    message: "Current password is required to set a new password.",
    path: ["currentPassword"],
})
.refine(data => {
    if (data.newPassword && data.newPassword.length < 8) {
        return false;
    }
    return true;
}, {
    message: "New password must be at least 8 characters long.",
    path: ["newPassword"],
})
.refine(data => data.newPassword === data.confirmPassword, {
    message: "New passwords do not match.",
    path: ["confirmPassword"],
});


export function AccountManagementForm() {
  const { user, updateUser, changePassword } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user?.avatarUrl || null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user?.name || "",
      avatar: undefined,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) return;
    setIsSubmitting(true);

    let profileUpdated = false;
    let passwordChanged = false;

    // Update profile info if changed
    const newAvatarUrl = avatarPreview || user.avatarUrl;
    if (values.name !== user.name || newAvatarUrl !== user.avatarUrl) {
      updateUser(user.id, {
        name: values.name,
        avatarUrl: newAvatarUrl,
      });
      profileUpdated = true;
    }

    // Change password if fields are filled
    if (values.currentPassword && values.newPassword) {
        const passwordSuccess = await changePassword(user.id, values.currentPassword, values.newPassword);
        if (passwordSuccess) {
            passwordChanged = true;
        } else {
            toast({
                variant: 'destructive',
                title: "Password Change Failed",
                description: "Your current password was incorrect.",
            });
            setIsSubmitting(false);
            return;
        }
    }
    
    setTimeout(() => {
        setIsSubmitting(false);
        if(profileUpdated || passwordChanged) {
            toast({
                title: "Account Updated",
                description: "Your account details have been successfully saved.",
            });
            form.reset({
                ...form.getValues(),
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
        } else {
             toast({
                title: "No Changes Detected",
                description: "You haven't made any changes to your account.",
            });
        }
    }, 1000);
  }

  if (!user) {
    return null;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24 border-4 border-muted">
                <AvatarImage src={avatarPreview || user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <FormField
            control={form.control}
            name="avatar"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Upload Profile Picture</FormLabel>
                <FormControl>
                    <Input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => {
                            field.onChange(e.target.files);
                            handleAvatarChange(e);
                        }}
                    />
                </FormControl>
                <FormDescription>
                    Choose a new photo for your profile.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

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
        
        <Separator />

        <div>
            <h3 className="text-lg font-medium">Change Password</h3>
            <p className="text-sm text-muted-foreground">
                Leave these fields blank to keep your current password.
            </p>
        </div>

        <div className="space-y-4">
             <FormField
                control={form.control}
                name="currentPassword"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Current Password</FormLabel>
                    <FormControl>
                        <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                        <Input type="password" {...field} />
                    </FormControl>
                     <FormDescription>
                        Must be at least 8 characters long.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
             <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Confirm New Password</FormLabel>
                    <FormControl>
                        <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
        </div>
        
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
          ) : "Save Changes"}
        </Button>
      </form>
    </Form>
  );
}