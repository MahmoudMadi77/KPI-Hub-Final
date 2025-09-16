"use server";

import { generateSuggestedResponse as adminSuggest } from "@/ai/flows/admin-suggested-response";
import { generateSuggestedResponse as userSuggest } from "@/ai/flows/user-suggested-response";
import { Role } from "@/lib/types";

export async function getAiSuggestion(
  role: Role,
  conversationHistory: string,
  lastComment: string
) {
  try {
    if (role === "admin") {
      const result = await adminSuggest({
        reportContext: conversationHistory,
        newComment: lastComment,
      });
      return { suggestion: result.suggestedResponse };
    } else {
      const result = await userSuggest({
        conversationHistory: conversationHistory,
        adminFeedback: lastComment,
      });
      return { suggestion: result.suggestedResponse };
    }
  } catch (error) {
    console.error("Error getting AI suggestion:", error);
    return { error: "Failed to get AI suggestion." };
  }
}
