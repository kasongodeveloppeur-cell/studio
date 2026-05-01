'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating a professional summary based on user-provided skills, experience, and project descriptions.
 *
 * - generateProfessionalSummary - A function that generates a professional summary.
 * - GenerateProfessionalSummaryInput - The input type for the generateProfessionalSummary function.
 * - GenerateProfessionalSummaryOutput - The return type for the generateProfessionalSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfessionalSummaryInputSchema = z.object({
  skills: z
    .array(z.string())
    .describe('A list of technical and soft skills.'),
  experience:
    z.array(z.string()).describe('A list of work experiences, including roles, companies, and responsibilities.'),
  projectDescriptions:
    z.array(z.string()).describe('A list of project descriptions and achievements.'),
});
export type GenerateProfessionalSummaryInput = z.infer<typeof GenerateProfessionalSummaryInputSchema>;

const GenerateProfessionalSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise and compelling professional summary.'),
});
export type GenerateProfessionalSummaryOutput = z.infer<typeof GenerateProfessionalSummaryOutputSchema>;

export async function generateProfessionalSummary(
  input: GenerateProfessionalSummaryInput
): Promise<GenerateProfessionalSummaryOutput> {
  return generateProfessionalSummaryFlow(input);
}

const professionalSummaryPrompt = ai.definePrompt({
  name: 'professionalSummaryPrompt',
  input: {schema: GenerateProfessionalSummaryInputSchema},
  output: {schema: GenerateProfessionalSummaryOutputSchema},
  prompt: `You are an AI assistant specialized in writing compelling professional summaries for portfolio owners. Your goal is to create a concise, impactful, and engaging summary that highlights the user's key skills, experiences, and project achievements to impress potential consultants and collaborators.\n\nBased on the following information, generate a professional summary:\n\nSkills:\n{{#each skills}}- {{this}}\n{{/each}}\n\nExperience:\n{{#each experience}}- {{this}}\n{{/each}}\n\nProject Descriptions:\n{{#each projectDescriptions}}- {{this}}\n{{/each}}\n\nYour summary should be about 3-5 sentences long and focus on the most relevant and impressive aspects.`,
});

const generateProfessionalSummaryFlow = ai.defineFlow(
  {
    name: 'generateProfessionalSummaryFlow',
    inputSchema: GenerateProfessionalSummaryInputSchema,
    outputSchema: GenerateProfessionalSummaryOutputSchema,
  },
  async input => {
    const {output} = await professionalSummaryPrompt(input);
    return output!;
  }
);
