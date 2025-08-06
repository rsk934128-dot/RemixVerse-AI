'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Download, Film } from 'lucide-react';

export default function ExporterPage() {
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('1080p');
  const [pitch, setPitch] = useState([0]);
  const [speed, setSpeed] = useState([1]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Finalize & Export</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Apply the finishing touches and export your creation.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="bg-muted flex items-center justify-center aspect-video">
                 <div
                className={cn(
                  'bg-background/20 flex items-center justify-center transition-all duration-300 ease-in-out',
                  {
                    'w-full h-full': aspectRatio === '16:9',
                    'w-[56.25%] h-full': aspectRatio === '9:16',
                    'w-[75%] h-auto aspect-square': aspectRatio === '1:1',
                    'w-[75%] h-auto aspect-[4/5]': aspectRatio === '4:5',
                  }
                )}
              >
                <div className="w-full h-full bg-background/50 flex flex-col gap-4 items-center justify-center text-muted-foreground">
                    <Film className="size-16"/>
                    <p>Video Preview</p>
                </div>
              </div>
            </div>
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
                    >
                      {ratio}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="resolution">Resolution</Label>
                <Select value={resolution} onValueChange={setResolution}>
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
                 <Select>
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
                />
              </div>
            </CardContent>
          </Card>

           <Button size="lg" className="w-full">
            <Download className="mr-2 h-5 w-5" />
            Export Video
          </Button>
        </div>
      </div>
    </div>
  );
}
