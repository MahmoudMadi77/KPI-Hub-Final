'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating suggested responses to admin feedback.
 *
 * It includes:
 * - `generateSuggestedResponse`: An async function that generates a suggested response.
 * - `SuggestedResponseInput`: The input type for the `generateSuggestedResponse` function.
 * - `SuggestedResponseOutput`: The output type for the `generateSuggestedResponse` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestedResponseInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The history of the conversation between the user and the admin.'),
  adminFeedback: z.string().describe('The latest feedback from the admin.'),
});
export type SuggestedResponseInput = z.infer<typeof SuggestedResponseInputSchema>;

const SuggestedResponseOutputSchema = z.object({
  suggestedResponse: z
    .string()
    .describe('The suggested response to the admin feedback.'),
});
export type SuggestedResponseOutput = z.infer<typeof SuggestedResponseOutputSchema>;

export async function generateSuggestedResponse(
  input: SuggestedResponseInput
): Promise<SuggestedResponseOutput> {
  return generateSuggestedResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestedResponsePrompt',
  input: {schema: SuggestedResponseInputSchema},
  output: {schema: SuggestedResponseOutputSchema},
  prompt: `You are an AI assistant helping users respond to feedback from admins.

  Given the conversation history and the latest feedback from the admin, generate a suggested response for the user.

  Conversation History:
  {{conversationHistory}}

  Admin Feedback:
  {{adminFeedback}}

  Suggested Response:`,
});

const generateSuggestedResponseFlow = ai.defineFlow(
  {
    name: 'generateSuggestedResponseFlow',
    inputSchema: SuggestedResponseInputSchema,
    outputSchema: SuggestedResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
