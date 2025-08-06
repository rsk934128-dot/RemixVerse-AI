'use server';

/**
 * @fileOverview AI-powered tool to separate audio tracks (vocals, music, beats) from given song sources.
 *
 * - separateAudioTracks - A function that handles the audio separation process.
 * - SeparateAudioTracksInput - The input type for the separateAudioTracks function.
 * - SeparateAudioTracksOutput - The return type for the separateAudioTracks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SeparateAudioTracksInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "A song file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SeparateAudioTracksInput = z.infer<typeof SeparateAudioTracksInputSchema>;

const SeparateAudioTracksOutputSchema = z.object({
  vocals: z.string().describe('The vocals track as a data URI.'),
  music: z.string().describe('The music track as a data URI.'),
  beats: z.string().describe('The beats track as a data URI.'),
});
export type SeparateAudioTracksOutput = z.infer<typeof SeparateAudioTracksOutputSchema>;

export async function separateAudioTracks(input: SeparateAudioTracksInput): Promise<SeparateAudioTracksOutput> {
  return separateAudioTracksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'separateAudioTracksPrompt',
  input: {schema: SeparateAudioTracksInputSchema},
  output: {schema: SeparateAudioTracksOutputSchema},
  prompt: `You are an AI audio engineer. Your job is to separate an input audio file into vocals, music, and beat tracks.

  The audio file is provided below:
  {{media url=audioDataUri}}

  Return each track as a data URI.
  If you cannot separate the tracks, return an error message in each field.
  `,
});

const separateAudioTracksFlow = ai.defineFlow(
  {
    name: 'separateAudioTracksFlow',
    inputSchema: SeparateAudioTracksInputSchema,
    outputSchema: SeparateAudioTracksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
