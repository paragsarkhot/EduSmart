import { useState } from "react";
import VideoPlayer from "@/components/VideoPlayer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { 
  ChevronLeft, 
  Download, 
  FileText, 
  Video, 
  CheckCircle2, 
  Circle,
  Clock,
  BookOpen,
  Menu,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Link } from "wouter";

export default function CourseViewer() {
  const [showMaterials, setShowMaterials] = useState(false);
  
  //todo: remove mock functionality
  const lessons = [
    { id: "1", title: "Introduction to React", duration: "15:30", completed: true, type: "video" },
    { id: "2", title: "Understanding JSX", duration: "12:45", completed: true, type: "video" },
    { id: "3", title: "Components and Props", duration: "18:20", completed: true, type: "video" },
    { id: "4", title: "State and Lifecycle", duration: "22:15", completed: false, type: "video", current: true },
    { id: "5", title: "Handling Events", duration: "16:40", completed: false, type: "video" },
    { id: "6", title: "React Hooks Assignment", duration: "30:00", completed: false, type: "assignment" },
  ];

  const materials = [
    { id: "1", title: "React Fundamentals Slides", type: "PDF", size: "2.3 MB" },
    { id: "2", title: "Code Examples", type: "ZIP", size: "1.8 MB" },
    { id: "3", title: "Practice Exercises", type: "PDF", size: "1.2 MB" },
    { id: "4", title: "Cheat Sheet", type: "PDF", size: "0.8 MB" },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ChevronLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl font-semibold truncate" data-testid="text-course-title">
                  Complete Web Development Bootcamp
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">by Sarah Johnson</p>
              </div>
            </div>
            
            {/* Mobile Course Menu */}
            <div className="flex items-center gap-2 lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" data-testid="button-course-menu">
                    <Menu className="h-4 w-4" />
                    <span className="hidden sm:inline ml-2">Content</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-96">
                  <SheetHeader>
                    <SheetTitle>Course Content</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    {/* Course Content - Mobile */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <BookOpen className="h-5 w-5" />
                        <span className="font-semibold">Lessons</span>
                      </div>
                      <div className="space-y-1">
                        {lessons.map((lesson, index) => (
                          <div
                            key={lesson.id}
                            className={`flex items-center gap-3 p-3 rounded-md cursor-pointer hover:bg-muted/50 transition-colors ${
                              lesson.current ? 'bg-primary/10 border-l-2 border-l-primary' : ''
                            }`}
                            data-testid={`lesson-${lesson.id}`}
                          >
                            <div className="flex-shrink-0">
                              {lesson.completed ? (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              ) : lesson.current ? (
                                <div className="h-4 w-4 bg-primary rounded-full" />
                              ) : (
                                <Circle className="h-4 w-4 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-medium truncate ${
                                lesson.current ? 'text-primary' : ''
                              }`}>
                                {index + 1}. {lesson.title}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                {lesson.type === 'video' ? (
                                  <Video className="h-3 w-3" />
                                ) : (
                                  <FileText className="h-3 w-3" />
                                )}
                                <span>{lesson.duration}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Materials - Mobile */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Download className="h-5 w-5" />
                        <span className="font-semibold">Materials</span>
                      </div>
                      <div className="space-y-3">
                        {materials.map((material) => (
                          <div
                            key={material.id}
                            className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 cursor-pointer"
                            data-testid={`material-${material.id}`}
                          >
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                              <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-sm font-medium truncate">{material.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  {material.type} • {material.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="ghost">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            
            {/* Desktop Progress */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium">65% Complete</p>
                <Progress value={65} className="w-32 h-2" />
              </div>
            </div>
          </div>
          
          {/* Mobile Progress */}
          <div className="mt-3 lg:hidden">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-xs text-muted-foreground">Course Progress</span>
              <span className="font-medium">65% Complete</span>
            </div>
            <Progress value={65} className="h-2" />
          </div>
        </div>
      </header>

      <div className="container px-4 py-4 lg:py-6">
        <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-4">
            <VideoPlayer
              title="State and Lifecycle in React"
              description="Learn how to manage component state and understand the React component lifecycle methods."
              duration={1335} // 22:15 in seconds
              currentTime={450}
            />
            
            {/* Mobile Materials Toggle */}
            <div className="lg:hidden">
              <Button
                variant="outline"
                onClick={() => setShowMaterials(!showMaterials)}
                className="w-full justify-between"
                data-testid="button-toggle-materials"
              >
                <span className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Course Materials & Stats
                </span>
                {showMaterials ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
              
              {showMaterials && (
                <div className="mt-4 space-y-4">
                  {/* Materials - Mobile Expanded */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Download className="h-4 w-4" />
                        Course Materials
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {materials.map((material) => (
                        <div
                          key={material.id}
                          className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 cursor-pointer"
                          data-testid={`material-${material.id}`}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">{material.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {material.type} • {material.size}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Quick Stats - Mobile */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Progress Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-muted/30 rounded-md">
                          <p className="text-2xl font-bold text-primary">4/6</p>
                          <p className="text-xs text-muted-foreground">Lessons</p>
                        </div>
                        <div className="text-center p-3 bg-muted/30 rounded-md">
                          <p className="text-2xl font-bold text-primary">12.5h</p>
                          <p className="text-xs text-muted-foreground">Time spent</p>
                        </div>
                      </div>
                      <div className="text-center p-3 bg-muted/30 rounded-md">
                        <p className="text-lg font-medium text-primary">3 days to completion</p>
                        <p className="text-xs text-muted-foreground">Estimated remaining</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Sidebar - Hidden on mobile */}
          <div className="hidden lg:block space-y-6">
            {/* Course Content */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Course Content
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1 max-h-96 overflow-y-auto">
                  {lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-muted/50 transition-colors ${
                        lesson.current ? 'bg-primary/10 border-l-2 border-l-primary' : ''
                      }`}
                      data-testid={`lesson-${lesson.id}`}
                    >
                      <div className="flex-shrink-0">
                        {lesson.completed ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : lesson.current ? (
                          <div className="h-4 w-4 bg-primary rounded-full" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          lesson.current ? 'text-primary' : ''
                        }`}>
                          {index + 1}. {lesson.title}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          {lesson.type === 'video' ? (
                            <Video className="h-3 w-3" />
                          ) : (
                            <FileText className="h-3 w-3" />
                          )}
                          <span>{lesson.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Materials */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Course Materials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {materials.map((material) => (
                  <div
                    key={material.id}
                    className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 cursor-pointer"
                    data-testid={`material-${material.id}`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{material.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {material.type} • {material.size}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Lessons</span>
                    <span className="text-sm font-medium">4/6 completed</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Time spent</span>
                    <span className="text-sm font-medium">12.5 hours</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Estimated completion</span>
                    <span className="text-sm font-medium">3 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}