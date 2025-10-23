'use server';

/**
 * @fileOverview Generates rapport-based talking points between a diplomat and a contact.
 *
 * - generateRapportTalkingPoints - A function that generates personalized talking points.
 * - GenerateRapportTalkingPointsInput - The input type for the generateRapportTalkingPoints function.
 * - GenerateRapportTalkingPointsOutput - The return type for the generateRapportTalkingPoints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRapportTalkingPointsInputSchema = z.object({
  diplomatProfile: z.string().describe('The diplomat profile information.'),
  contactProfile: z.string().describe('The contact profile information.'),
  tone: z.enum(['formal', 'informal']).default('informal').describe('The preferred tone of the talking points.'),
});
export type GenerateRapportTalkingPointsInput = z.infer<typeof GenerateRapportTalkingPointsInputSchema>;

const GenerateRapportTalkingPointsOutputSchema = z.object({
  talkingPoints: z.array(z.string()).describe('A list of personalized talking points.'),
});
export type GenerateRapportTalkingPointsOutput = z.infer<typeof GenerateRapportTalkingPointsOutputSchema>;

export async function generateRapportTalkingPoints(
  input: GenerateRapportTalkingPointsInput
): Promise<GenerateRapportTalkingPointsOutput> {
  return generateRapportTalkingPointsFlow(input);
}

const rapportPrompt = ai.definePrompt({
  name: 'rapportPrompt',
  input: {schema: GenerateRapportTalkingPointsInputSchema},
  output: {schema: GenerateRapportTalkingPointsOutputSchema},
  prompt: `You are an AI assistant helping diplomats to connect with new people. Based on the diplomat's profile and the contact's profile, generate a list of talking points that can help the diplomat to build rapport with the contact. The talking points should be tailored to the diplomat's preferred tone.

You MUST return a JSON object with a "talkingPoints" property containing an array of strings.

Diplomat Profile:
{{{diplomatProfile}}}

Contact Profile:
{{{contactProfile}}}

Tone: {{{tone}}}
`,
});

const generateRapportTalkingPointsFlow = ai.defineFlow(
  {
    name: 'generateRapportTalkingPointsFlow',
    inputSchema: GenerateRapportTalkingPointsInputSchema,
    outputSchema: GenerateRapportTalkingPointsOutputSchema,
  },
  async input => {
    const {output} = await rapportPrompt(input);
    return output!;
  }
);
