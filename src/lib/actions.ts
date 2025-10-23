'use server';

import { z } from 'zod';
import {
  generateConciseBio as generateConciseBioFlow,
  GenerateConciseBioInput,
} from '@/ai/flows/generate-concise-bio';
import {
  generateRapportTalkingPoints as generateRapportTalkingPointsFlow,
  GenerateRapportTalkingPointsInput,
  GenerateRapportTalkingPointsOutput,
} from '@/ai/flows/generate-rapport-talking-points';

const bioSchema = z.object({
  professionalData: z.string(),
  bioLength: z.enum(['short', 'medium']),
  tone: z.enum(['formal', 'informal']),
});

interface BioFormState {
  biography?: string;
  error?: string;
}

export async function generateConciseBio(
  prevState: BioFormState,
  formData: FormData
): Promise<BioFormState> {
  const validatedFields = bioSchema.safeParse({
    professionalData: formData.get('professionalData'),
    bioLength: formData.get('bioLength'),
    tone: formData.get('tone'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid form data.' };
  }

  try {
    const result = await generateConciseBioFlow(validatedFields.data as GenerateConciseBioInput);
    return { biography: result.biography };
  } catch (error) {
    console.error('Error generating concise bio:', error);
    return { error: 'Failed to generate biography. Please try again.' };
  }
}

export async function generateRapportTalkingPoints(
  input: GenerateRapportTalkingPointsInput
): Promise<GenerateRapportTalkingPointsOutput> {
  try {
    const result = await generateRapportTalkingPointsFlow(input);
    return result;
  } catch (error) {
    console.error('Error generating talking points:', error);
    return { talkingPoints: ['Error: Could not generate talking points.'] };
  }
}
