'use server';

/**
 * @fileOverview Automatically edits videos by cutting and syncing scenes based on beat detection.
 *
 * - automaticallyEditVideos - A function that handles the video editing process.
 * - AutomaticallyEditVideosInput - The input type for the automaticallyEditVideos function.
 * - AutomaticallyEditVideosOutput - The return type for the automaticallyEditVideos function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticallyEditVideosInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  audioDataUri: z
    .string()
    .describe(
      "An audio file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  userPreferences: z.string().describe('The user preferences for video editing.'),
});
export type AutomaticallyEditVideosInput = z.infer<typeof AutomaticallyEditVideosInputSchema>;

const AutomaticallyEditVideosOutputSchema = z.object({
  editedVideoDataUri: z
    .string()
    .describe("The edited video, as a data URI."),
  summary: z.string().describe('A summary of the edits made.'),
});
export type AutomaticallyEditVideosOutput = z.infer<typeof AutomaticallyEditVideosOutputSchema>;

export async function automaticallyEditVideos(input: AutomaticallyEditVideosInput): Promise<AutomaticallyEditVideosOutput> {
  return automaticallyEditVideosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automaticallyEditVideosPrompt',
  input: {schema: AutomaticallyEditVideosInputSchema},
  output: {schema: AutomaticallyEditVideosOutputSchema},
  prompt: `You are an expert video editor specializing in creating engaging music videos.

You will use beat detection to automatically cut and sync scenes from the provided video with the provided audio, based on the user's preferences.  Return the complete video as a data URI.

Video: {{media url=videoDataUri}}
Audio: {{media url=audioDataUri}}
User Preferences: {{{userPreferences}}}

Considerations:
* Focus on cutting the video to align with the beats in the provided audio track to create rhythm.
* Prioritize engaging transitions that match the tempo of the song.
* Take into account the user's preferences to ensure that the video aligns with their creative vision.
`,
});

const automaticallyEditVideosFlow = ai.defineFlow(
  {
    name: 'automaticallyEditVideosFlow',
    inputSchema: AutomaticallyEditVideosInputSchema,
    outputSchema: AutomaticallyEditVideosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
