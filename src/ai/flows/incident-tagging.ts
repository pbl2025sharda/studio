'use server';

/**
 * @fileOverview Incident Tagging with AI.
 *
 * This file defines a Genkit flow that suggests relevant tags for unsafe experiences or locations using AI.
 * It exports:
 * - `suggestIncidentTags` - A function to trigger the tag suggestion flow.
 * - `IncidentTaggingInput` - The input type for the suggestIncidentTags function.
 * - `IncidentTaggingOutput` - The return type for the suggestIncidentTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncidentTaggingInputSchema = z.object({
  description: z.string().describe('The description of the unsafe experience or location.'),
});

export type IncidentTaggingInput = z.infer<typeof IncidentTaggingInputSchema>;

const IncidentTaggingOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of suggested tags for the incident.'),
});

export type IncidentTaggingOutput = z.infer<typeof IncidentTaggingOutputSchema>;

export async function suggestIncidentTags(input: IncidentTaggingInput): Promise<IncidentTaggingOutput> {
  return incidentTaggingFlow(input);
}

const incidentTaggingPrompt = ai.definePrompt({
  name: 'incidentTaggingPrompt',
  input: {schema: IncidentTaggingInputSchema},
  output: {schema: IncidentTaggingOutputSchema},
  prompt: `You are an AI assistant designed to suggest relevant tags for incidents reported by users.
  Based on the description provided, suggest an array of tags that best categorize the incident.
  The tags should be relevant to the incident and help in categorizing it for reporting and community awareness.
  Possible tags include: harassment, theft, stalking, vandalism, assault, discrimination, public disturbance, safety hazard, etc.
  Return only an array of strings.

  Description: {{{description}}}
  `,
});

const incidentTaggingFlow = ai.defineFlow(
  {
    name: 'incidentTaggingFlow',
    inputSchema: IncidentTaggingInputSchema,
    outputSchema: IncidentTaggingOutputSchema,
  },
  async input => {
    const {output} = await incidentTaggingPrompt(input);
    return output!;
  }
);
