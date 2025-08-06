// A Genkit flow to intelligently mix vocals and beats from different songs to create unique mashups.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MusicSourceSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "A song file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  title: z.string().describe('The title of the song.'),
  artist: z.string().describe('The artist of the song.'),
});

const GenerateMusicMashupInputSchema = z.object({
  songs: z.array(MusicSourceSchema).describe('A list of songs to mashup.'),
  mashupTitle: z.string().describe('The title of the generated mashup.'),
});
export type GenerateMusicMashupInput = z.infer<typeof GenerateMusicMashupInputSchema>;

const GenerateMusicMashupOutputSchema = z.object({
  mashupDataUri: z
    .string()
    .describe(
      'The generated mashup audio file as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  message: z.string().describe('A description of how the mashup was created.'),
});
export type GenerateMusicMashupOutput = z.infer<typeof GenerateMusicMashupOutputSchema>;

export async function generateMusicMashup(input: GenerateMusicMashupInput): Promise<GenerateMusicMashupOutput> {
  return generateMusicMashupFlow(input);
}

const generateMusicMashupPrompt = ai.definePrompt({
  name: 'generateMusicMashupPrompt',
  input: {
    schema: GenerateMusicMashupInputSchema,
  },
  output: {
    schema: GenerateMusicMashupOutputSchema,
  },
  prompt: `You are a world-class AI music remixer.  You take in multiple songs and intelligently mix vocals and beats from different sources to create unique mashups.

You will be provided a list of songs with their titles, artists, and audio data URIs.

You will generate a new mashup that creatively blends these songs together, creating a unique and enjoyable listening experience.  The mashup should intelligently incorporate beats, melodies, and vocals from the source material. Make a reasoned determination if each beat or musical idea should be incorporated.

Songs:
{{#each songs}}
Title: {{{title}}}
Artist: {{{artist}}}
Audio Data URI: {{media url=audioDataUri}}
{{/each}}

Mashup Title: {{{mashupTitle}}}
`,
});

const generateMusicMashupFlow = ai.defineFlow(
  {
    name: 'generateMusicMashupFlow',
    inputSchema: GenerateMusicMashupInputSchema,
    outputSchema: GenerateMusicMashupOutputSchema,
  },
  async input => {
    const {output} = await generateMusicMashupPrompt(input);
    return output!;
  }
);
