import { useState } from "react";
import VideoPlayer from "@/components/VideoPlayer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
  ChevronUp,
} from "lucide-react";
import { Link } from "wouter";

export default function CourseViewer() {
  const [showMaterials, setShowMaterials] = useState(false);

  const lessons = [
    {
      id: 1,
      title: "Introduction to React",
      duration: 1530,
      completed: true,
      type: "video",
    },
    {
      id: 2,
      title: "Understanding JSX",
      duration: 1245,
      completed: true,
      type: "video",
    },
    {
      id: 3,
      title: "Components and Props",
      duration: 1820,
      completed: true,
      type: "video",
    },
    {
      id: 4,
      title: "State and Lifecycle",
      duration: 2215,
      completed: false,
      type: "video",
      current: true,
    },
    {
      id: 5,
      title: "Handling Events",
      duration: 1640,
      completed: false,
      type: "video",
    },
    {
      id: 6,
      title: "React Hooks Assignment",
      duration: 3000,
      completed: false,
      type: "assignment",
    },
  ];

  const materials = [
    { id: 1, title: "React Fundamentals Slides", type: "PDF", size: "2.3 MB" },
    { id: 2, title: "Code Examples", type: "ZIP", size: "1.8 MB" },
    { id: 3, title: "Practice Exercises", type: "PDF", size: "1.2 MB" },
    { id: 4, title: "Cheat Sheet", type: "PDF", size: "0.8 MB" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-800 backdrop-blur px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4 truncate min-w-0">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" aria-label="Back to dashboard">
              <ChevronLeft className="h-5 w-5 text-gray-300" />
            </Button>
          </Link>
          <h1
            className="text-lg sm:text-xl md:text-2xl font-semibold truncate"
            title="Complete Web Development Bootcamp"
          >
            Complete Web Development Bootcamp
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">
          by Sarah Johnson
        </p>

        {/* Mobile Course Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden flex items-center gap-1 z-50"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">Contents</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-gray-800 text-gray-200 z-[9999]"
          >
            <SheetHeader>
              <SheetTitle>Course Content</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-6 max-h-[calc(100vh-10rem)] overflow-y-auto">
              {/* Lesson list for mobile inside sheet */}
              {lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className={`flex items-center gap-3 p-3 rounded-md cursor-pointer transition-colors ${
                    lesson.current
                      ? "bg-primary-900 border-l-4 border-primary-500"
                      : "hover:bg-gray-700"
                  }`}
                  aria-current={lesson.current ? "step" : undefined}
                >
                  <div className="flex-shrink-0">
                    {lesson.completed ? (
                      <CheckCircle2
                        className="h-5 w-5 text-green-500"
                        aria-label="Completed"
                      />
                    ) : lesson.current ? (
                      <Circle
                        className="h-5 w-5 text-primary-500"
                        aria-label="Current Lesson"
                      />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium truncate ${
                        lesson.current ? "text-primary-400" : "text-gray-200"
                      }`}
                    >
                      {lesson.title}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      {lesson.type === "video" ? (
                        <Video className="h-4 w-4" aria-label="Video lesson" />
                      ) : (
                        <FileText className="h-4 w-4" aria-label="Assignment" />
                      )}
                      <span>{Math.floor(lesson.duration / 60)} min</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <main className="container px-4 py-6 lg:py-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Side Course Content - Tablet + Desktop */}
        <aside className="hidden md:block md:col-span-1 lg:col-span-1 bg-gray-800 rounded-lg p-4 max-h-screen overflow-y-auto shadow-lg z-50 ">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4 text-gray-300 z-50 ">
            <BookOpen className="h-5 w-5" />
            Course Content
          </h2>
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className={`flex items-center gap-3 p-3 cursor-pointer rounded-md transition-colors ${
                lesson.current
                  ? "bg-primary-900 border-l-4 border-primary-500"
                  : "hover:bg-gray-700"
              }`}
              aria-current={lesson.current ? "step" : undefined}
            >
              <div className="flex-shrink-0">
                {lesson.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : lesson.current ? (
                  <Circle className="h-5 w-5 text-primary-500" />
                ) : (
                  <Circle className="h-5 w-5 text-gray-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium truncate ${
                    lesson.current ? "text-primary-400" : "text-gray-200"
                  }`}
                >
                  {lesson.title}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  {lesson.type === "video" ? (
                    <Video className="h-4 w-4" />
                  ) : (
                    <FileText className="h-4 w-4" />
                  )}
                  <span>{Math.floor(lesson.duration / 60)} min</span>
                </div>
              </div>
            </div>
          ))}
        </aside>

        {/* Main Video and Materials section */}
        <section className="col-span-1 md:col-span-2 lg:col-span-3 space-y-6 ">
          <VideoPlayer
            title="State and Lifecycle in React"
            description="Learn how to manage component state and understand the React component lifecycle methods."
            duration={2215}
            currentTime={450}
          />

          {/* Toggle Materials Button (Mobile only) */}
          <div className="md:hidden">
            <Button
              variant="outline"
              onClick={() => setShowMaterials(!showMaterials)}
              className="w-full justify-between"
              aria-expanded={showMaterials}
              aria-controls="materials-section"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Course Materials
              </span>
              {showMaterials ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </Button>
            {showMaterials && (
              <div
                id="materials-section"
                className="mt-4 space-y-4 bg-gray-800 p-4 rounded-md shadow-lg"
              >
                {materials.map((material) => (
                  <div
                    key={material.id}
                    className="flex items-center justify-between p-3 border border-gray-700 rounded-md cursor-pointer hover:bg-gray-700 transition"
                    role="button"
                    tabIndex={0}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <FileText className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      <p className="text-sm font-medium truncate">
                        {material.title}
                      </p>
                    </div>
                    <div className="text-xs text-gray-500 flex-shrink-0">
                      <p>{material.type}</p>
                      <p>{material.size}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`Download ${material.title}`}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Materials section (Tablet and Desktop) */}
          <div className="hidden md:block bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-6 text-gray-300">
              <Download className="h-5 w-5" />
              Course Materials
            </h3>
            {materials.map((material) => (
              <div
                key={material.id}
                className="flex items-center justify-between p-3 border-b border-gray-700 cursor-pointer hover:bg-gray-700 transition"
                role="button"
                tabIndex={0}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <FileText className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <p className="text-sm font-medium truncate">
                    {material.title}
                  </p>
                </div>
                <div className="text-xs text-gray-500 flex-shrink-0">
                  <p>{material.type}</p>
                  <p>{material.size}</p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Download ${material.title}`}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          {/* Progress Bars and Stats */}
          <Card className="bg-gray-800 shadow-lg rounded-lg p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between text-gray-400 text-sm">
              <span>Lessons Completed</span>
              <span className="font-medium text-white">4 / 6</span>
            </div>
            <Progress value={66} className="h-2 rounded-lg" />

            <div className="flex items-center justify-between text-gray-400 text-sm">
              <span>Time Spent</span>
              <span className="font-medium text-white">12.5 hours</span>
            </div>
            <Progress value={52} className="h-2 rounded-lg" color="emerald" />

            <div className="flex items-center justify-between text-gray-400 text-sm">
              <span>Estimated Completion</span>
              <span className="font-medium text-white">3 days</span>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
