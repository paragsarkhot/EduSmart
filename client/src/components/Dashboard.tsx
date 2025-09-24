import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Trophy, TrendingUp, Play, Calendar } from "lucide-react";
import CourseCard from "./CourseCard";
import webDevImage from "@assets/generated_images/Web_development_course_thumbnail_3d99f3d9.png";
import dataScience from "@assets/generated_images/Data_science_course_thumbnail_0b2ca3e5.png";
import mobileImage from "@assets/generated_images/Mobile_development_course_thumbnail_d5ccdfa9.png";

//todo: remove mock functionality
const enrolledCourses = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp", 
    instructor: "Sarah Johnson",
    description: "Learn HTML, CSS, JavaScript, React, and Node.js from scratch.",
    thumbnail: webDevImage,
    duration: "42 hours",
    level: "Beginner" as const,
    rating: 4.8,
    studentsCount: 12500,
    price: "$89",
    progress: 65,
    isEnrolled: true,
  },
  {
    id: "2",
    title: "Data Science with Python",
    instructor: "Dr. Michael Chen", 
    description: "Master data analysis, machine learning, and visualization with Python.",
    thumbnail: dataScience,
    duration: "38 hours",
    level: "Intermediate" as const,
    rating: 4.9,
    studentsCount: 8300,
    price: "$129",
    progress: 32,
    isEnrolled: true,
  },
  {
    id: "3",
    title: "Mobile App Development",
    instructor: "Emma Rodriguez",
    description: "Build iOS and Android apps with React Native.",
    thumbnail: mobileImage, 
    duration: "35 hours",
    level: "Intermediate" as const,
    rating: 4.7,
    studentsCount: 9100,
    price: "$109",
    progress: 89,
    isEnrolled: true,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
            Welcome back, John! 👋
          </h1>
          <p className="text-muted-foreground">
            Continue your learning journey and track your progress
          </p>
        </div>
        <Button data-testid="button-browse-courses">
          <BookOpen className="mr-2 h-4 w-4" />
          Browse Courses
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses Enrolled</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-enrolled">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-completed">8</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hours Learned</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-hours">156</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12</span> this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-progress">74%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> from last week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Continue Learning */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Continue Learning</h2>
          <Button variant="ghost" data-testid="button-view-all">View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Recent Activity</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Learning Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold text-primary">7</div>
                <div>
                  <p className="text-sm font-medium">Days in a row!</p>
                  <p className="text-xs text-muted-foreground">Keep it up to reach your 30-day goal</p>
                </div>
              </div>
              <Progress value={23} className="mt-4" />
              <p className="text-xs text-muted-foreground mt-2">7/30 days completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Web Dev Assignment</p>
                  <p className="text-xs text-muted-foreground">Due in 2 days</p>
                </div>
                <Badge variant="destructive">Urgent</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Data Analysis Quiz</p>
                  <p className="text-xs text-muted-foreground">Due in 5 days</p>
                </div>
                <Badge variant="secondary">Medium</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Mobile Project</p>
                  <p className="text-xs text-muted-foreground">Due next week</p>
                </div>
                <Badge variant="outline">Low</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}