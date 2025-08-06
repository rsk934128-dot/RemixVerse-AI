'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Scissors } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { separateAudioTracks } from '@/ai/flows/separate-audio-tracks';

const separatorFormSchema = z.object({
  audioFile: z.any().refine((file) => file?.size > 0, 'An audio file is required.'),
});

type SeparatorFormValues = z.infer<typeof separatorFormSchema>;

const fileToDataUri = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export function SeparatorClient() {
  const { toast } = useToast();
  const [isSeparating, setIsSeparating] = useState(false);
  const [separatedTracks, setSeparatedTracks] = useState<{ vocals: string; music: string; beats: string } | null>(null);

  const form = useForm<SeparatorFormValues>({
    resolver: zodResolver(separatorFormSchema),
  });

  async function onSubmit(data: SeparatorFormValues) {
    setIsSeparating(true);
    setSeparatedTracks(null);
    try {
      const audioDataUri = await fileToDataUri(data.audioFile);
      const result = await separateAudioTracks({ audioDataUri });
      setSeparatedTracks(result);
      toast({
        title: 'Tracks Separated!',
        description: 'Your audio tracks are ready.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Separating Tracks',
        description: 'Could not separate tracks. Please try another file.',
      });
    } finally {
      setIsSeparating(false);
    }
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">AI Audio Separator</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Isolate vocals, music, and beats from any song.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Audio</CardTitle>
          <CardDescription>Select an audio file to start the separation process.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="audioFile"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Audio File</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        accept="audio/*"
                        onChange={(e) => onChange(e.target.files?.[0])}
                        {...rest}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSeparating}>
                  {isSeparating ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Scissors className="mr-2 h-5 w-5" />
                  )}
                  Separate Tracks
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {separatedTracks && (
        <Card>
          <CardHeader>
            <CardTitle>Separated Tracks</CardTitle>
            <CardDescription>Listen to the isolated components of your audio file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Vocals</h3>
              <audio controls src={separatedTracks.vocals} className="w-full" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Music</h3>
              <audio controls src={separatedTracks.music} className="w-full" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Beats</h3>
              <audio controls src={separatedTracks.beats} className="w-full" />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
