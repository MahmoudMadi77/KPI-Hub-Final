"use client";

import { useForm, Controller } from "react-hook-form";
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { users } from "@/lib/data";
import { useState } from "react";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import { KPI } from "@/lib/types";
import { Download } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long."),
  description: z.string().min(10, "Description must be at least 10 characters long."),
  assignedTo: z.array(z.string()).min(1, "You must assign the KPI to at least one user."),
  reportTemplate: z.any().optional(),
});

interface KpiEditFormProps {
    kpi: KPI;
}

export function KpiEditForm({ kpi }: KpiEditFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: kpi.title,
      description: kpi.description,
      assignedTo: kpi.assignedTo,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    console.log("Updated KPI:", values);

    // Simulate API call to update the KPI
    setTimeout(() => {
      // In a real app, you would find and update the KPI in your data store.
      // const kpiIndex = kpis.findIndex(k => k.id === kpi.id);
      // if (kpiIndex !== -1) { kpis[kpiIndex] = { ...kpis[kpiIndex], ...values }; }
      setIsSubmitting(false);
      toast({
        title: "KPI Updated!",
        description: `"${values.title}" has been successfully updated.`,
      });
      router.push(`/dashboard/kpi/${kpi.id}`);
    }, 1500);
  }

  const facultyMembers = users.filter(u => u.role === 'user');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>KPI Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Q2 Research Grant Applications" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Provide a detailed description of what is required for this KPI."
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="assignedTo"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel>Assign To</FormLabel>
                <FormDescription>
                  Select the faculty members this KPI applies to.
                </FormDescription>
              </div>
              <ScrollArea className="h-40 w-full rounded-md border p-4">
                {facultyMembers.map((user) => (
                  <FormField
                    key={user.id}
                    control={form.control}
                    name="assignedTo"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={user.id}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(user.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, user.id])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== user.id
                                      )
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {user.name}
                          </FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </ScrollArea>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="reportTemplate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Report Template</FormLabel>
               <div className="flex items-center gap-4">
                <Link href={kpi.reportTemplateUrl} download className="flex-1">
                    <Button type="button" variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" />
                        Download Current Template
                    </Button>
                </Link>
              </div>
              <FormControl>
                <Input type="file" {...form.register('reportTemplate')} />
              </FormControl>
              <FormDescription>
                Upload a new document to replace the current template for this KPI report.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
        </div>
      </form>
    </Form>
  );
}
