'use server';
/**
 * @fileOverview An AI agent that optimizes project descriptions for clarity, impact, and skill highlighting.
 *
 * - optimizeProjectDescription - A function that handles the project description optimization process.
 * - OptimizeProjectDescriptionInput - The input type for the optimizeProjectDescription function.
 * - OptimizeProjectDescriptionOutput - The return type for the optimizeProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeProjectDescriptionInputSchema = z.object({
  projectDescription: z
    .string()
    .describe(
      'The current project description to be analyzed and optimized. This should be clear, impactful, and highlight relevant skills.'
    ),
});
export type OptimizeProjectDescriptionInput = z.infer<
  typeof OptimizeProjectDescriptionInputSchema
>;

const OptimizeProjectDescriptionOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe(
      'A list of specific suggestions for improving the project description.'
    ),
  optimizedDescription: z
    .string()
    .describe('An improved version of the project description.'),
});
export type OptimizeProjectDescriptionOutput = z.infer<
  typeof OptimizeProjectDescriptionOutputSchema
>;

export async function optimizeProjectDescription(
  input: OptimizeProjectDescriptionInput
): Promise<OptimizeProjectDescriptionOutput> {
  return optimizeProjectDescriptionFlow(input);
}

const optimizeProjectDescriptionPrompt = ai.definePrompt({
  name: 'optimizeProjectDescriptionPrompt',
  input: {schema: OptimizeProjectDescriptionInputSchema},
  output: {schema: OptimizeProjectDescriptionOutputSchema},
  prompt: `You are an expert career consultant specializing in crafting compelling portfolio content.

Your task is to analyze the provided project description and suggest improvements to make it more clear, impactful, and relevant for potential consultants and collaborators. Focus on highlighting key achievements, responsibilities, and the skills utilized.

Provide specific, actionable suggestions and then an overall optimized version of the description.

Project Description: {{{projectDescription}}}`,
});

const optimizeProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'optimizeProjectDescriptionFlow',
    inputSchema: OptimizeProjectDescriptionInputSchema,
    outputSchema: OptimizeProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await optimizeProjectDescriptionPrompt(input);
    return output!;
  }
);
