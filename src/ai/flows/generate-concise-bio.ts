'use server';

/**
 * @fileOverview A flow for generating concise biographies of contacts.
 *
 * - generateConciseBio - A function that generates a concise biography.
 * - GenerateConciseBioInput - The input type for the generateConciseBio function.
 * - GenerateConciseBioOutput - The return type for the generateConciseBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConciseBioInputSchema = z.object({
  professionalData: z.string().describe('Professional data of the contact.'),
  bioLength: z.enum(['short', 'medium']).default('short').describe('Desired length of the biography.'),
  tone: z.enum(['formal', 'informal']).default('formal').describe('Desired tone of the biography.'),
});
export type GenerateConciseBioInput = z.infer<typeof GenerateConciseBioInputSchema>;

const GenerateConciseBioOutputSchema = z.object({
  biography: z.string().describe('The generated biography.'),
});
export type GenerateConciseBioOutput = z.infer<typeof GenerateConciseBioOutputSchema>;

export async function generateConciseBio(input: GenerateConciseBioInput): Promise<GenerateConciseBioOutput> {
  return generateConciseBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConciseBioPrompt',
  input: {schema: GenerateConciseBioInputSchema},
  output: {schema: GenerateConciseBioOutputSchema},
  prompt: `You are an expert biography writer specializing in creating concise and engaging biographies for diplomats.

  Based on the professional data provided, generate a biography of the contact.
  The biography should be {{bioLength}} in length and have a {{tone}} tone.

  Professional Data: {{{professionalData}}}
  `,
});

const generateConciseBioFlow = ai.defineFlow(
  {
    name: 'generateConciseBioFlow',
    inputSchema: GenerateConciseBioInputSchema,
    outputSchema: GenerateConciseBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
