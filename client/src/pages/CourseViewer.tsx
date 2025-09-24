import VideoPlayer from "@/components/VideoPlayer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ChevronLeft, 
  Download, 
  FileText, 
  Video, 
  CheckCircle2, 
  Circle,
  Clock,
  BookOpen
} from "lucide-react";
import { Link } from "wouter";

export default function CourseViewer() {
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
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ChevronLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-semibold" data-testid="text-course-title">
                  Complete Web Development Bootcamp
                </h1>
                <p className="text-sm text-muted-foreground">by Sarah Johnson</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium">65% Complete</p>
                <Progress value={65} className="w-32 h-2" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <VideoPlayer
              title="State and Lifecycle in React"
              description="Learn how to manage component state and understand the React component lifecycle methods."
              duration={1335} // 22:15 in seconds
              currentTime={450}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Content */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Course Content
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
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
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{material.title}</p>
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