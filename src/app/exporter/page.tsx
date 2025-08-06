'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Download, Film, Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { finalizeVideo } from '@/ai/flows/finalize-video';
import { Input } from '@/components/ui/input';

const fileToDataUri = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  
export default function ExporterPage() {
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('1080p');
  const [filter, setFilter] = useState('none');
  const [pitch, setPitch] = useState([0]);
  const [speed, setSpeed] = useState([1]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportedVideo, setExportedVideo] = useState<{ video: string; summary: string } | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  async function handleExport() {
    if (!videoFile) {
      toast({
        variant: 'destructive',
        title: 'No Video Selected',
        description: 'Please upload a video file to export.',
      });
      return;
    }

    setIsExporting(true);
    setExportedVideo(null);
    try {
      const videoDataUri = await fileToDataUri(videoFile);
      const result = await finalizeVideo({
        videoDataUri,
        aspectRatio,
        resolution,
        filter,
        pitch: pitch[0],
        speed: speed[0],
      });
      setExportedVideo({ video: result.finalVideoDataUri, summary: result.exportSummary });
      toast({
        title: 'Video Exported!',
        description: 'Your finalized video is ready for download.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Exporting Video',
        description: 'Something went wrong during the export process.',
      });
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Finalize & Export</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Apply the finishing touches and export your creation.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <Card>
             <CardHeader>
                <CardTitle>Upload Video</CardTitle>
                <CardDescription>Select the video you want to finalize and export.</CardDescription>
            </CardHeader>
            <CardContent>
                <Input type="file" accept="video/*" onChange={handleFileChange} />
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <CardHeader>
                <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
             <div className="bg-muted flex items-center justify-center aspect-video">
                 {videoPreview ? (
                    <video controls src={videoPreview} className={cn(
                        'transition-all duration-300 ease-in-out',
                        {
                            'w-full h-full object-contain': aspectRatio === '16:9',
                            'w-auto h-full object-contain': aspectRatio === '9:16',
                            'w-auto h-full aspect-square object-contain': aspectRatio === '1:1',
                            'w-auto h-full aspect-[4/5] object-contain': aspectRatio === '4:5',
                        }
                    )} />
                 ) : (
                    <div className="w-full h-full bg-background/50 flex flex-col gap-4 items-center justify-center text-muted-foreground">
                        <Film className="size-16"/>
                        <p>Upload a video to see the preview</p>
                    </div>
                 )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Export Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Aspect Ratio</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {['16:9', '9:16', '1:1', '4:5'].map((ratio) => (
                    <Button
                      key={ratio}
                      variant={aspectRatio === ratio ? 'default' : 'outline'}
                      onClick={() => setAspectRatio(ratio)}
                      className="aspect-square p-0"
                      disabled={isExporting}
                    >
                      {ratio}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="resolution">Resolution</Label>
                <Select value={resolution} onValueChange={setResolution} disabled={isExporting}>
                  <SelectTrigger id="resolution" className="mt-2">
                    <SelectValue placeholder="Select resolution" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4k">4K (UHD)</SelectItem>
                    <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                    <SelectItem value="720p">720p (HD)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="filters">Filters & Effects</Label>
                 <Select value={filter} onValueChange={setFilter} disabled={isExporting}>
                  <SelectTrigger id="filters" className="mt-2">
                    <SelectValue placeholder="Select an effect" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="vintage">Vintage</SelectItem>
                    <SelectItem value="noir">Noir</SelectItem>
                    <SelectItem value="cyberpunk">Cyberpunk Glow</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audio Adjustments</CardTitle>
              <CardDescription>Shift pitch or speed to help avoid copyright issues.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
              <div>
                <div className="flex justify-between items-center">
                    <Label>Pitch Shift</Label>
                    <span className="text-sm text-muted-foreground">{pitch[0] > 0 ? '+' : ''}{pitch[0]} st</span>
                </div>
                <Slider
                  value={pitch}
                  onValueChange={setPitch}
                  min={-12}
                  max={12}
                  step={1}
                  className="mt-2"
                  disabled={isExporting}
                />
              </div>
              <div>
                 <div className="flex justify-between items-center">
                    <Label>Speed</Label>
                    <span className="text-sm text-muted-foreground">{speed[0].toFixed(2)}x</span>
                </div>
                <Slider
                  value={speed}
                  onValueChange={setSpeed}
                  min={0.5}
                  max={2}
                  step={0.05}
                  className="mt-2"
                  disabled={isExporting}
                />
              </div>
            </CardContent>
          </Card>

           <Button size="lg" className="w-full" onClick={handleExport} disabled={isExporting || !videoFile}>
            {isExporting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Wand2 className="mr-2 h-5 w-5" />}
            Export Video
          </Button>
        </div>
      </div>
      
      {exportedVideo && (
        <Card>
          <CardHeader>
            <CardTitle>Export Complete</CardTitle>
            <CardDescription>{exportedVideo.summary}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <video controls src={exportedVideo.video} className="w-full rounded-lg" />
             <Button asChild size="lg" className="w-full">
                <a href={exportedVideo.video} download="exported-video.mp4">
                    <Download className="mr-2 h-5 w-5" />
                    Download Video
                </a>
             </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
