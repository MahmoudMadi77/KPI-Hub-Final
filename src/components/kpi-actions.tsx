"use client";

import { Report } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Download, Upload, X, Paperclip } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

interface KpiActionsProps {
    report?: Report;
    onReportUpdate: (report: Report) => void;
    kpiTemplateUrl: string;
}

export function KpiActions({ report, onReportUpdate, kpiTemplateUrl }: KpiActionsProps) {
    const [progressText, setProgressText] = useState(report?.progressText || '');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [completedReportFile, setCompletedReportFile] = useState<File | null>(null);
    const [supportingDocs, setSupportingDocs] = useState<File[]>([]);
    const { toast } = useToast();
    const { user } = useAuth();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target;
        if (files) {
            setSupportingDocs(prev => [...prev, ...Array.from(files)]);
        }
    };

    const handleRemoveFile = (index: number) => {
        setSupportingDocs(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            const updatedReport: Report = {
                id: report?.id || `report-${Date.now()}`,
                userId: user.id,
                progressText: progressText,
                // In a real app, these would be actual URLs from a file upload service
                reportUrl: completedReportFile ? `/mock/${completedReportFile.name}` : report?.reportUrl, 
                supportingDocsUrls: supportingDocs.map(f => `/mock/${f.name}`),
                submittedAt: new Date().toISOString(),
                comments: report?.comments || [],
            };
            onReportUpdate(updatedReport);
            setIsSubmitting(false);
            toast({
                title: "Report Submitted",
                description: "Your progress has been successfully saved.",
            });
        }, 1000);
    };

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle>Submit Your Report</CardTitle>
        <CardDescription>
            Download the template, fill it out, and upload it along with your progress notes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <Label>Report Template</Label>
                <a href={kpiTemplateUrl} download>
                    <Button type="button" variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" />
                        Download Template
                    </Button>
                </a>
            </div>
            <div className="space-y-2">
                <Label htmlFor="progress-text">Progress Report Text</Label>
                <Textarea 
                    id="progress-text"
                    placeholder="Describe your progress, challenges, and outcomes..."
                    value={progressText}
                    onChange={(e) => setProgressText(e.target.value)}
                    rows={5}
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="completed-report">Upload Completed Report</Label>
                    <Input id="completed-report" type="file" onChange={(e) => setCompletedReportFile(e.target.files?.[0] || null)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="supporting-docs">Upload Supporting Documents</Label>
                    <Input id="supporting-docs" type="file" multiple onChange={handleFileChange} />
                </div>
            </div>
            {supportingDocs.length > 0 && (
                <div className="space-y-3">
                    <Label>Selected Documents</Label>
                    <div className="space-y-2">
                        {supportingDocs.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 rounded-md bg-background border">
                                <div className="flex items-center gap-2">
                                    <Paperclip className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm font-medium truncate">{file.name}</span>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() => handleRemoveFile(index)}
                                >
                                    <X className="h-4 w-4" />
                                    <span className="sr-only">Remove file</span>
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
             <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Progress'}
                {!isSubmitting && <Upload className="ml-2 h-4 w-4" />}
            </Button>
        </form>
      </CardContent>
    </Card>
  );
}
