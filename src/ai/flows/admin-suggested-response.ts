'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting responses to user reports for admins.
 *
 * - generateSuggestedResponse - A function that generates a suggested response to a user report.
 * - GenerateSuggestedResponseInput - The input type for the generateSuggestedResponse function.
 * - GenerateSuggestedResponseOutput - The return type for the generateSuggestedResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSuggestedResponseInputSchema = z.object({
  reportContext: z
    .string()
    .describe('The context of the user report, including previous comments.'),
  newComment: z.string().describe('The latest comment from the user.'),
});
export type GenerateSuggestedResponseInput = z.infer<
  typeof GenerateSuggestedResponseInputSchema
>;

const GenerateSuggestedResponseOutputSchema = z.object({
  suggestedResponse: z
    .string()
    .describe('The AI-suggested response for the admin to the user report.'),
});
export type GenerateSuggestedResponseOutput = z.infer<
  typeof GenerateSuggestedResponseOutputSchema
>;

export async function generateSuggestedResponse(
  input: GenerateSuggestedResponseInput
): Promise<GenerateSuggestedResponseOutput> {
  return generateSuggestedResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSuggestedResponsePrompt',
  input: {schema: GenerateSuggestedResponseInputSchema},
  output: {schema: GenerateSuggestedResponseOutputSchema},
  prompt: `You are an AI assistant helping an admin respond to user reports.

  Based on the context of the report and the latest user comment, suggest a response that is helpful, professional, and addresses the user's concerns.

  Report Context: {{{reportContext}}}
  Latest User Comment: {{{newComment}}}

  Suggested Response:`,
});

const generateSuggestedResponseFlow = ai.defineFlow(
  {
    name: 'generateSuggestedResponseFlow',
    inputSchema: GenerateSuggestedResponseInputSchema,
    outputSchema: GenerateSuggestedResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {suggestedResponse: output!.suggestedResponse};
  }
);
