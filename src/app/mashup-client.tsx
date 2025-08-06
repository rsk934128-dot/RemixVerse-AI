'use client';

import { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateMusicMashup, GenerateMusicMashupInput } from '@/ai/flows/generate-music-mashup';

const songSchema = z.object({
  file: z.any().refine((file) => file?.size > 0, 'Audio file is required.'),
  title: z.string().min(1, 'Title is required.'),
  artist: z.string().min(1, 'Artist is required.'),
});

const mashupFormSchema = z.object({
  songs: z.array(songSchema).min(2, 'At least two songs are required for a mashup.'),
  mashupTitle: z.string().min(1, 'Mashup title is required.'),
});

type MashupFormValues = z.infer<typeof mashupFormSchema>;

const fileToDataUri = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export function MashupClient() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [mashupResult, setMashupResult] = useState<{ audio: string; message: string } | null>(null);

  const form = useForm<MashupFormValues>({
    resolver: zodResolver(mashupFormSchema),
    defaultValues: {
      songs: [
        { title: '', artist: '' },
        { title: '', artist: '' },
      ],
      mashupTitle: '',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'songs',
  });

  async function onSubmit(data: MashupFormValues) {
    setIsGenerating(true);
    setMashupResult(null);
    try {
      const songDataPromises = data.songs.map(async (song) => ({
        audioDataUri: await fileToDataUri(song.file),
        title: song.title,
        artist: song.artist,
      }));

      const songs = await Promise.all(songDataPromises);

      const input: GenerateMusicMashupInput = {
        songs,
        mashupTitle: data.mashupTitle,
      };

      const result = await generateMusicMashup(input);
      setMashupResult({ audio: result.mashupDataUri, message: result.message });
      toast({
        title: 'Mashup Generated!',
        description: 'Your new track is ready to play.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Mashup',
        description: 'Something went wrong. Please check your files and try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">AI Music Mashup</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Blend multiple tracks into a unique creation with the power of AI.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Source Tracks</CardTitle>
              <CardDescription>Add at least two songs to start mixing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-1 md:grid-cols-1 gap-4 items-start p-4 border rounded-lg relative">
                   <Controller
                    control={form.control}
                    name={`songs.${index}.file`}
                    render={({ field: { onChange }, fieldState }) => (
                      <FormItem>
                        <FormLabel>Audio File {index + 1}</FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept="audio/*"
                            onChange={(e) => onChange(e.target.files?.[0])}
                            className="bg-background"
                          />
                        </FormControl>
                        <FormMessage>{fieldState.error?.message}</FormMessage>
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name={`songs.${index}.title`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Song Title</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Bohemian Rhapsody" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`songs.${index}.artist`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Artist</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Queen" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {fields.length > 2 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={() => append({ title: '', artist: '', file: null })}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Another Song
              </Button>
              <FormMessage>{form.formState.errors.songs?.message}</FormMessage>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mashup Details</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="mashupTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Mashup Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., My Awesome Remix" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isGenerating}>
              {isGenerating ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-5 w-5" />
              )}
              Generate Mashup
            </Button>
          </div>
        </form>
      </Form>

      {mashupResult && (
        <Card>
          <CardHeader>
            <CardTitle>Your New Mashup</CardTitle>
            <CardDescription>{mashupResult.message}</CardDescription>
          </CardHeader>
          <CardContent>
            <audio controls src={mashupResult.audio} className="w-full">
              Your browser does not support the audio element.
            </audio>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
