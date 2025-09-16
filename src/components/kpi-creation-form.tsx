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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { users } from "@/lib/data";
import { useState } from "react";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long."),
  description: z.string().min(10, "Description must be at least 10 characters long."),
  assignedTo: z.array(z.string()).min(1, "You must assign the KPI to at least one user."),
  reportTemplate: z.any().optional(),
});

export function KpiCreationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      assignedTo: [],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    console.log(values);

    // Simulate API call
    setTimeout(() => {
        // In a real app, you would add the new KPI to your data store.
        // kpis.push({ ... });
      setIsSubmitting(false);
      toast({
        title: "KPI Created!",
        description: `"${values.title}" has been successfully created.`,
      });
      router.push("/dashboard");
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
          render={({ field }) => (
            <FormItem>
              <FormLabel>Assign To</FormLabel>
               <Controller
                control={form.control}
                name="assignedTo"
                render={({ field: { onChange, value, ...restField } }) => (
                <Select onValueChange={(val) => onChange([val])} value={value?.[0]}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a faculty member to assign" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    {facultyMembers.map(user => (
                        <SelectItem key={user.id} value={user.id}>
                            {user.name}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                )}
               />
              <FormDescription>
                Select the faculty member this KPI applies to. Multi-select will be supported in a future version.
              </FormDescription>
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
              <FormControl>
                <Input type="file" {...form.register('reportTemplate')} />
              </FormControl>
              <FormDescription>
                Upload the document template for this KPI report.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create KPI"}
        </Button>
      </form>
    </Form>
  );
}
