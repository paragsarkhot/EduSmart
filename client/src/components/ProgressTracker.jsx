import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Trophy, 
  Clock, 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  PlayCircle,
  Calendar,
  Target
} from "lucide-react";
import webDevImage from "@assets/generated_images/Web_development_course_thumbnail_3d99f3d9.png";
import dataScience from "@assets/generated_images/Data_science_course_thumbnail_0b2ca3e5.png";
import mobileImage from "@assets/generated_images/Mobile_development_course_thumbnail_d5ccdfa9.png";

//todo: remove mock functionality
const courseProgress = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    instructor: "Sarah Johnson", 
    thumbnail: webDevImage,
    progress: 65,
    totalLessons: 42,
    completedLessons: 27,
    estimatedHours: 8,
    lastAccessed: "2 hours ago",
    status: "In Progress",
    nextLesson: "JavaScript Functions and Scope",
  },
  {
    id: "2", 
    title: "Data Science with Python",
    instructor: "Dr. Michael Chen",
    thumbnail: dataScience,
    progress: 32,
    totalLessons: 38,
    completedLessons: 12,
    estimatedHours: 25,
    lastAccessed: "1 day ago", 
    status: "In Progress",
    nextLesson: "Pandas Data Manipulation",
  },
  {
    id: "3",
    title: "Mobile App Development",
    instructor: "Emma Rodriguez",
    thumbnail: mobileImage,
    progress: 89,
    totalLessons: 35,
    completedLessons: 31,
    estimatedHours: 4,
    lastAccessed: "3 hours ago",
    status: "Almost Complete",
    nextLesson: "App Store Deployment",
  },
];

export default function ProgressTracker() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-progress-title">
            Your Learning Progress
          </h1>
          <p className="text-muted-foreground">
            Track your journey and see how far you've come
          </p>
        </div>
        <Button data-testid="button-view-certificates">
          <Trophy className="mr-2 h-4 w-4" />
          View Certificates
        </Button>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="font-semibold">Overall Progress</span>
            </div>
            <div className="text-2xl font-bold mb-2">62%</div>
            <Progress value={62} className="mb-2" />
            <p className="text-xs text-muted-foreground">3 courses in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="h-5 w-5 text-blue-500" />
              <span className="font-semibold">Lessons Completed</span>
            </div>
            <div className="text-2xl font-bold">70/115</div>
            <p className="text-xs text-muted-foreground">45 lessons remaining</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-5 w-5 text-green-500" />
              <span className="font-semibold">Time Invested</span>
            </div>
            <div className="text-2xl font-bold">78h</div>
            <p className="text-xs text-muted-foreground">37h remaining</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span className="font-semibold">Certificates</span>
            </div>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">1 pending completion</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Progress Cards */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Course Progress</h2>
        
        {courseProgress.map((course) => (
          <Card key={course.id} className="hover-elevate">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Course Info */}
                <div className="flex gap-4 flex-1">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-20 h-20 rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1" data-testid={`text-course-title-${course.id}`}>
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      by {course.instructor}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                      <span>{course.estimatedHours}h remaining</span>
                      <span>Last accessed {course.lastAccessed}</span>
                    </div>
                  </div>
                </div>

                {/* Progress Section */}
                <div className="lg:w-80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Progress</span>
                    <Badge 
                      variant={course.status === "Almost Complete" ? "default" : "secondary"}
                      data-testid={`badge-status-${course.id}`}
                    >
                      {course.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{course.progress}% Complete</span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} data-testid={`progress-${course.id}`} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Next Lesson</p>
                      <p className="text-xs text-muted-foreground">{course.nextLesson}</p>
                    </div>
                    <Button size="sm" data-testid={`button-continue-${course.id}`}>
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Continue
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Learning Goals */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Learning Goals</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                This Month's Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Complete 2 Courses</span>
                    <span className="text-sm text-muted-foreground">1/2</span>
                  </div>
                  <Progress value={50} />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Study 40 Hours</span>
                    <span className="text-sm text-muted-foreground">28/40h</span>
                  </div>
                  <Progress value={70} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium text-sm">First Course Completed</p>
                    <p className="text-xs text-muted-foreground">Finished UI/UX Design Basics</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium text-sm">Study Streak: 7 Days</p>
                    <p className="text-xs text-muted-foreground">Keep it up!</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Circle className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-sm text-muted-foreground">Speed Learner</p>
                    <p className="text-xs text-muted-foreground">Complete 3 courses in a month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}