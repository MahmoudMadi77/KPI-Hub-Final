"use client";

import { useState } from "react";
import { Report, Comment } from "@/lib/types";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { users } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import { WandSparkles, Send, Loader2 } from "lucide-react";
import { getAiSuggestion } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

interface CommentThreadProps {
  report?: Report;
  onReportUpdate: (report: Report) => void;
}

export function CommentThread({ report, onReportUpdate }: CommentThreadProps) {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const handleSuggest = async () => {
    if (!report || !user) return;
    setIsSuggesting(true);

    const conversationHistory = report.comments
      .map(c => {
        const author = users.find(u => u.id === c.userId);
        return `${author?.name || 'Unknown'} (${author?.role}): ${c.text}`;
      })
      .join("\n");
      
    const lastComment = report.comments[report.comments.length - 1]?.text || '';

    const result = await getAiSuggestion(user.role, conversationHistory, lastComment);
    
    if (result.suggestion) {
      setNewComment(result.suggestion);
    } else {
      toast({
        variant: 'destructive',
        title: 'Suggestion Failed',
        description: result.error || 'Could not generate a suggestion at this time.'
      })
    }
    setIsSuggesting(false);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user || !report) return;

    setIsSubmitting(true);
    setTimeout(() => {
        const comment: Comment = {
            id: `comment-${Date.now()}`,
            userId: user.id,
            text: newComment,
            timestamp: new Date().toISOString(),
        };

        const updatedReport: Report = {
            ...report,
            comments: [...report.comments, comment],
        };

        onReportUpdate(updatedReport);
        setNewComment("");
        setIsSubmitting(false);
    }, 500);
  };

  if (!report) {
    return (
        <Card className="bg-secondary/50">
            <CardHeader>
                <CardTitle>Discussion</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-center py-8">Submit a report to start a discussion.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Discussion Thread</CardTitle>
        <CardDescription>Review feedback and communicate with the admin.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 max-h-96 overflow-y-auto pr-4">
          {report.comments.map((comment) => {
            const author = users.find((u) => u.id === comment.userId);
            const isCurrentUser = author?.id === user?.id;
            return (
              <div key={comment.id} className={`flex items-start gap-3 ${isCurrentUser ? "justify-end" : ""}`}>
                 {!isCurrentUser && (
                    <Avatar className="h-8 w-8 border">
                        <AvatarImage src={author?.avatarUrl} />
                        <AvatarFallback>{author?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                 )}
                <div className={`max-w-md rounded-lg p-3 ${isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  <div className="font-semibold text-sm">{author?.name}</div>
                  <p className="text-sm">{comment.text}</p>
                  <div className={`text-xs mt-1 ${isCurrentUser ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
                  </div>
                </div>
                {isCurrentUser && (
                    <Avatar className="h-8 w-8 border">
                        <AvatarImage src={author?.avatarUrl} />
                        <AvatarFallback>{author?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                 )}
              </div>
            );
          })}
           {report.comments.length === 0 && (
            <p className="text-muted-foreground text-center py-8">No comments yet. Add a comment below.</p>
           )}
        </div>
        <form onSubmit={handleSubmitComment} className="space-y-4">
          <Textarea
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={4}
          />
          <div className="flex justify-between items-center">
            <Button type="button" variant="outline" onClick={handleSuggest} disabled={isSuggesting || report.comments.length === 0}>
              {isSuggesting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <WandSparkles className="mr-2 h-4 w-4" />
              )}
              Suggest Response
            </Button>
            <Button type="submit" disabled={isSubmitting || !newComment.trim()}>
              {isSubmitting ? 'Sending...' : 'Send'}
              {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
