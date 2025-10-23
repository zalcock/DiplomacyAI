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
import { contacts } from './data';
import { revalidatePath } from 'next/cache';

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
    // Returning a more structured error.
    return {
      talkingPoints: [],
      error: 'Error: Could not generate talking points.',
    };
  }
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  title: z.string().min(2, 'Title is required.'),
  linkedinProfileUrl: z.string().url('Invalid LinkedIn URL.'),
  currentPosition: z.string(),
  education: z.string(),
  pastRoles: z.string(),
  memberships: z.string(),
  languages: z.string(),
  interests: z.string(),
});

interface AddContactState {
  message?: string;
  errors?: {
    [key: string]: string[] | undefined;
  };
}

export async function addContact(
  prevState: AddContactState,
  formData: FormData,
): Promise<AddContactState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    title: formData.get('title'),
    linkedinProfileUrl: formData.get('linkedinProfileUrl'),
    currentPosition: formData.get('currentPosition'),
    education: formData.get('education'),
    pastRoles: formData.get('pastRoles'),
    memberships: formData.get('memberships'),
    languages: formData.get('languages'),
    interests: formData.get('interests'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid form data.',
    };
  }

  try {
    const data = validatedFields.data;
    const newContact = {
      id: (contacts.length + 1).toString(),
      avatarUrl: `https://picsum.photos/seed/${Math.random()}/100/100`,
      ...data,
      education: data.education.split(',').map(s => s.trim()).filter(Boolean),
      pastRoles: data.pastRoles.split(',').map(s => s.trim()).filter(Boolean),
      memberships: data.memberships.split(',').map(s => s.trim()).filter(Boolean),
      languages: data.languages.split(',').map(s => s.trim()).filter(Boolean),
      interests: data.interests.split(',').map(s => s.trim()).filter(Boolean),
    };

    // This is where you would typically save to a database.
    // For this demo, we'll just push to the in-memory array.
    contacts.push(newContact);
    
    revalidatePath('/dashboard');
    return { message: 'Contact added successfully!' };
  } catch (error) {
    console.error('Error adding contact:', error);
    return { message: 'Failed to add contact. Please try again.' };
  }
}
