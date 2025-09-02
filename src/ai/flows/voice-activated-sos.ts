'use server';

/**
 * @fileOverview This file defines a Genkit flow for triggering the SOS feature using a voice command.
 *
 * The flow takes a voice command as input and determines if it matches the activation phrase, then triggers the SOS.
 * - voiceActivatedSos - A function that handles the voice activated SOS process.
 * - VoiceActivatedSosInput - The input type for the voiceActivatedSos function.
 * - VoiceActivatedSosOutput - The return type for the voiceActivatedSos function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceActivatedSosInputSchema = z.object({
  voiceCommand: z
    .string()
    .describe('The voice command uttered by the user.'),
  activationPhrase: z
    .string()
    .describe('The customizable phrase to activate SOS, e.g., \'Help Me\'.'),
});
export type VoiceActivatedSosInput = z.infer<typeof VoiceActivatedSosInputSchema>;

const VoiceActivatedSosOutputSchema = z.object({
  sosTriggered: z
    .boolean()
    .describe('Whether the SOS was triggered based on the voice command.'),
});
export type VoiceActivatedSosOutput = z.infer<typeof VoiceActivatedSosOutputSchema>;

export async function voiceActivatedSos(input: VoiceActivatedSosInput): Promise<VoiceActivatedSosOutput> {
  return voiceActivatedSosFlow(input);
}

const voiceActivatedSosPrompt = ai.definePrompt({
  name: 'voiceActivatedSosPrompt',
  input: {schema: VoiceActivatedSosInputSchema},
  output: {schema: VoiceActivatedSosOutputSchema},
  prompt: `You are an assistant that determines whether an SOS should be triggered based on a voice command.

The user has configured the phrase "{{activationPhrase}}" to trigger the SOS.

Determine if the following voice command should trigger the SOS. Only trigger the SOS if the voice command matches the activation phrase exactly.

Voice Command: {{{voiceCommand}}} `,
});

const voiceActivatedSosFlow = ai.defineFlow(
  {
    name: 'voiceActivatedSosFlow',
    inputSchema: VoiceActivatedSosInputSchema,
    outputSchema: VoiceActivatedSosOutputSchema,
  },
  async input => {
    const {output} = await voiceActivatedSosPrompt(input);
    return output!;
  }
);
