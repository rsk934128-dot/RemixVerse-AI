'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { automaticallyEditVideos } from '@/ai/flows/automatically-edit-videos';

const editorFormSchema = z.object({
  videoFile: z.any().refine((file) => file?.size > 0, 'A video file is required.'),
  audioFile: z.any().refine((file) => file?.size > 0, 'An audio file is required.'),
  userPreferences: z.string().min(10, 'Please describe your preferences (at least 10 characters).'),
});

type EditorFormValues = z.infer<typeof editorFormSchema>;

const fileToDataUri = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export function EditorClient() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedVideo, setEditedVideo] = useState<{ video: string; summary: string } | null>(null);

  const form = useForm<EditorFormValues>({
    resolver: zodResolver(editorFormSchema),
    defaultValues: {
      userPreferences: '',
    },
  });

  async function onSubmit(data: EditorFormValues) {
    setIsEditing(true);
    setEditedVideo(null);
    try {
      const videoDataUri = await fileToDataUri(data.videoFile);
      const audioDataUri = await fileToDataUri(data.audioFile);

      const result = await automaticallyEditVideos({
        videoDataUri,
        audioDataUri,
        userPreferences: data.userPreferences,
      });
      setEditedVideo({ video: result.editedVideoDataUri, summary: result.summary });
      toast({
        title: 'Video Edited!',
        description: 'Your new video is ready.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Editing Video',
        description: 'Something went wrong. Please check your files and try again.',
      });
    } finally {
      setIsEditing(false);
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Automated Video Editor</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Let AI edit your video to the beat of your music, based on your style.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Media & Preferences</CardTitle>
          <CardDescription>Provide a video, a soundtrack, and tell the AI how to edit it.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="videoFile"
                  render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                      <FormLabel>Video File</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="video/*"
                          onChange={(e) => onChange(e.target.files?.[0])}
                          {...rest}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
              </div>

              <FormField
                control={form.control}
                name="userPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Editing Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Make it fast-paced during the chorus. Use slow-motion for the intro. Focus on close-up shots.'"
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isEditing}>
                  {isEditing ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-5 w-5" />
                  )}
                  Edit Video
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {editedVideo && (
        <Card>
          <CardHeader>
            <CardTitle>Your Edited Video</CardTitle>
            <CardDescription>{editedVideo.summary}</CardDescription>
          </CardHeader>
          <CardContent>
            <video controls src={editedVideo.video} className="w-full rounded-lg" />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
