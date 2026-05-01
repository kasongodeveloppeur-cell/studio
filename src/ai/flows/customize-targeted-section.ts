'use server';
/**
 * @fileOverview An AI tool for optimizing portfolio content based on a target opportunity.
 *
 * - customizeTargetedSection - A function that handles the portfolio optimization process.
 * - CustomizeTargetedSectionInput - The input type for the customizeTargetedSection function.
 * - CustomizeTargetedSectionOutput - The return type for the customizeTargetedSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectInputSchema = z.object({
  name: z.string().describe('The name of the project.'),
  description: z.string().describe('A detailed description of the project.'),
});

const CustomizeTargetedSectionInputSchema = z.object({
  targetOpportunityDescription: z
    .string()
    .describe('Detailed description of the target opportunity (e.g., a job description or client brief).'),
  projects: z
    .array(ProjectInputSchema)
    .describe('A list of the portfolio owner\'s existing projects, including their names and descriptions.'),
  skills: z
    .array(z.string())
    .describe('A list of the portfolio owner\'s existing skills.'),
});
export type CustomizeTargetedSectionInput = z.infer<typeof CustomizeTargetedSectionInputSchema>;

const SuggestedProjectOptimizationSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  originalDescription: z.string().describe('The original description of the project.'),
  optimizedSuggestion: z.string().describe('A suggestion for rephrasing or highlighting this project\'s description to match the target opportunity.'),
});

const SuggestedSkillOptimizationSchema = z.object({
  skill: z.string().describe('The original skill.'),
  optimizedSuggestion: z.string().describe('A suggestion for rephrasing or highlighting this skill to match the target opportunity.'),
});

const CustomizeTargetedSectionOutputSchema = z.object({
  overallSummarySuggestion: z
    .string()
    .describe('An overall professional summary or "about me" suggestion tailored to the target opportunity.'),
  suggestedProjectOptimizations: z
    .array(SuggestedProjectOptimizationSchema)
    .describe('An array of suggestions for optimizing each existing project description.'),
  suggestedSkillOptimizations: z
    .array(SuggestedSkillOptimizationSchema)
    .describe('An array of suggestions for optimizing how each existing skill is presented.'),
});
export type CustomizeTargetedSectionOutput = z.infer<typeof CustomizeTargetedSectionOutputSchema>;

export async function customizeTargetedSection(input: CustomizeTargetedSectionInput): Promise<CustomizeTargetedSectionOutput> {
  return customizeTargetedSectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeTargetedSectionPrompt',
  input: {schema: CustomizeTargetedSectionInputSchema},
  output: {schema: CustomizeTargetedSectionOutputSchema},
  prompt: `You are an expert portfolio optimization AI. Your task is to help a portfolio owner tailor their existing projects and skills to a specific target opportunity.

Analyze the provided target opportunity description carefully. Then, for each of the user's existing projects and skills, suggest how they could be rephrased, emphasized, or highlighted to be most relevant to this specific opportunity. Additionally, provide an overall professional summary suggestion for the portfolio.

Target Opportunity Description:
\`\`\`
{{{targetOpportunityDescription}}}
\`\`\`

Existing Projects:
{{#if projects}}
{{#each projects}}
Project Name: {{{this.name}}}
Original Description:
\`\`\`
{{{this.description}}}
\`\`\`
---
{{/each}}
{{else}}
No projects provided.
{{/if}}

Existing Skills:
{{#if skills}}
{{#each skills}}
- {{{this}}}
{{/each}}
{{else}}
No skills provided.
{{/if}}

Please provide your suggestions in a JSON format matching the following structure:
\`\`\`json
{{jsonSchema CustomizeTargetedSectionOutputSchema}}
\`\`\`

Make sure your suggestions are concise, impactful, and directly align with the requirements and expectations implied by the target opportunity description.
`,
});

const customizeTargetedSectionFlow = ai.defineFlow(
  {
    name: 'customizeTargetedSectionFlow',
    inputSchema: CustomizeTargetedSectionInputSchema,
    outputSchema: CustomizeTargetedSectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No output received from the AI model.');
    }
    return output;
  }
);
