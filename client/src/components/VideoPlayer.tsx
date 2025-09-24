import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  SkipBack, 
  SkipForward,
  Settings,
  Bookmark,
  FileText,
  MessageSquare
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface VideoPlayerProps {
  videoUrl?: string;
  title?: string;
  description?: string;
  duration?: number;
  currentTime?: number;
  isLive?: boolean;
}

export default function VideoPlayer({
  videoUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Demo video
  title = "Introduction to React Hooks",
  description = "Learn the fundamentals of React Hooks and how to use them effectively in your applications.",
  duration = 1800, // 30 minutes
  currentTime = 450, // 7.5 minutes
  isLive = false,
}: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  
  const progress = (currentTime / duration) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Video Player */}
      <Card>
        <CardContent className="p-0">
          <div className="relative aspect-video bg-black rounded-t-md overflow-hidden">
            {/* Placeholder Video Player - In production, replace with actual video player */}
            <div 
              className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center"
              data-testid="video-player"
            >
              <div className="text-center text-white">
                <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                  {playing ? (
                    <Pause className="h-12 w-12" />
                  ) : (
                    <Play className="h-12 w-12" />
                  )}
                </div>
                <p className="text-lg font-semibold mb-2">{title}</p>
                <p className="text-sm opacity-80">{description}</p>
              </div>
            </div>
            
            {/* Custom Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-200">
              <div className="absolute bottom-0 left-0 right-0 p-3 lg:p-4 text-white">
                {/* Progress Bar */}
                <div className="mb-3 lg:mb-4">
                  <Progress value={progress} className="h-1 lg:h-1 bg-white/30" />
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
                
                {/* Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 lg:gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setPlaying(!playing)}
                      className="text-white hover:bg-white/20 h-8 w-8 lg:h-10 lg:w-10"
                      data-testid="button-play-pause"
                    >
                      {playing ? <Pause className="h-4 w-4 lg:h-5 lg:w-5" /> : <Play className="h-4 w-4 lg:h-5 lg:w-5" />}
                    </Button>
                    
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-white hover:bg-white/20 h-8 w-8 lg:h-10 lg:w-10"
                      data-testid="button-skip-back"
                    >
                      <SkipBack className="h-3 w-3 lg:h-4 lg:w-4" />
                    </Button>
                    
                    <Button
                      size="icon"
                      variant="ghost" 
                      className="text-white hover:bg-white/20 h-8 w-8 lg:h-10 lg:w-10"
                      data-testid="button-skip-forward"
                    >
                      <SkipForward className="h-3 w-3 lg:h-4 lg:w-4" />
                    </Button>
                    
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setMuted(!muted)}
                      className="text-white hover:bg-white/20 h-8 w-8 lg:h-10 lg:w-10"
                      data-testid="button-mute"
                    >
                      {muted ? <VolumeX className="h-3 w-3 lg:h-4 lg:w-4" /> : <Volume2 className="h-3 w-3 lg:h-4 lg:w-4" />}
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-1 lg:gap-2">
                    {isLive && (
                      <Badge className="bg-red-600 text-white text-xs px-2 py-0.5">
                        LIVE
                      </Badge>
                    )}
                    
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-white hover:bg-white/20 h-8 w-8 lg:h-10 lg:w-10"
                      data-testid="button-settings"
                    >
                      <Settings className="h-3 w-3 lg:h-4 lg:w-4" />
                    </Button>
                    
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-white hover:bg-white/20 h-8 w-8 lg:h-10 lg:w-10"
                      data-testid="button-fullscreen"
                    >
                      <Maximize className="h-3 w-3 lg:h-4 lg:w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Video Info & Content */}
      <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-6">
        <div className="lg:col-span-2 space-y-4 lg:space-y-6">
          {/* Video Details */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg lg:text-xl truncate" data-testid="text-video-title">{title}</CardTitle>
                  <p className="text-muted-foreground mt-1 text-sm lg:text-base line-clamp-2 lg:line-clamp-none" data-testid="text-video-description">
                    {description}
                  </p>
                </div>
                <Button size="icon" variant="ghost" className="flex-shrink-0" data-testid="button-bookmark">
                  <Bookmark className="h-4 w-4 lg:h-5 lg:w-5" />
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Content Tabs */}
          <Tabs defaultValue="notes" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto">
              <TabsTrigger value="notes" className="flex-col gap-1 p-2 lg:flex-row lg:gap-2 lg:p-3" data-testid="tab-notes">
                <FileText className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="text-xs lg:text-sm">Notes</span>
              </TabsTrigger>
              <TabsTrigger value="transcript" className="flex-col gap-1 p-2 lg:flex-row lg:gap-2 lg:p-3" data-testid="tab-transcript">
                <MessageSquare className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="text-xs lg:text-sm">Transcript</span>
              </TabsTrigger>
              <TabsTrigger value="resources" className="flex-col gap-1 p-2 lg:flex-row lg:gap-2 lg:p-3" data-testid="tab-resources">
                <FileText className="h-3 w-3 lg:h-4 lg:w-4" />
                <span className="text-xs lg:text-sm">Resources</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="notes" className="mt-4">
              <Card>
                <CardContent className="p-4 lg:p-6">
                  <p className="text-muted-foreground text-center py-6 lg:py-8 text-sm lg:text-base">
                    Take notes while watching the video. Your notes will be saved automatically.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="transcript" className="mt-4">
              <Card>
                <CardContent className="p-4 lg:p-6">
                  <div className="space-y-3 lg:space-y-4">
                    <div className="flex items-start gap-2 lg:gap-3">
                      <Badge variant="outline" className="mt-0.5 text-xs">02:30</Badge>
                      <p className="text-xs lg:text-sm">Welcome to this comprehensive tutorial on React Hooks...</p>
                    </div>
                    <div className="flex items-start gap-2 lg:gap-3">
                      <Badge variant="outline" className="mt-0.5 text-xs">03:45</Badge>
                      <p className="text-xs lg:text-sm">Let's start with the useState hook, which is the most commonly used...</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="resources" className="mt-4">
              <Card>
                <CardContent className="p-4 lg:p-6">
                  <div className="space-y-3 lg:space-y-4">
                    <div className="flex items-center justify-between p-2 lg:p-3 border rounded-md">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm lg:text-base truncate">React Hooks Cheat Sheet</p>
                        <p className="text-xs lg:text-sm text-muted-foreground">PDF • 2.3 MB</p>
                      </div>
                      <Button size="sm" className="flex-shrink-0">Download</Button>
                    </div>
                    <div className="flex items-center justify-between p-2 lg:p-3 border rounded-md">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm lg:text-base truncate">Code Examples</p>
                        <p className="text-xs lg:text-sm text-muted-foreground">ZIP • 1.8 MB</p>
                      </div>
                      <Button size="sm" className="flex-shrink-0">Download</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Desktop Sidebar - Hidden on mobile/tablet */}
        <div className="hidden lg:block space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Course Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={65} className="mb-2" />
              <p className="text-sm text-muted-foreground">8 of 12 lessons completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next Up</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 border rounded-md hover:bg-muted/50 cursor-pointer transition-colors">
                <p className="font-medium text-sm">Understanding useEffect</p>
                <p className="text-xs text-muted-foreground">15 minutes</p>
              </div>
              <div className="p-3 border rounded-md hover:bg-muted/50 cursor-pointer transition-colors">
                <p className="font-medium text-sm">Custom Hooks</p>
                <p className="text-xs text-muted-foreground">22 minutes</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}