import CourseGrid from "@/components/CourseGrid";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star } from "lucide-react";

export default function Courses() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-muted/30 py-12">
        <div className="container px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">
              Browse Courses
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Discover our comprehensive collection of courses designed to help you master new skills and advance your career
            </p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="font-medium">500+ Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <span className="font-medium">50K+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" />
                <span className="font-medium">4.8 Average Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-medium">Self-Paced Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b">
        <div className="container px-4">
          <div className="flex flex-wrap gap-3">
            <Badge variant="default" className="cursor-pointer" data-testid="category-all">
              All Categories
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-web">
              Web Development
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-mobile">
              Mobile Development
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-data">
              Data Science
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-ai">
              AI & Machine Learning
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-design">
              UI/UX Design
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-devops">
              DevOps
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover-elevate" data-testid="category-cyber">
              Cybersecurity
            </Badge>
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-12">
        <div className="container px-4">
          <CourseGrid />
        </div>
      </section>

      {/* Learning Path Suggestion */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Suggested Learning Paths</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Follow curated learning paths designed by industry experts to master specific skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="hover-elevate cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-md flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Full Stack Developer</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete journey from frontend to backend development with modern technologies
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>6 Courses • 120 hours</span>
                  <Badge variant="secondary">Popular</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-md flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Data Scientist</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Master data analysis, machine learning, and statistical modeling
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>5 Courses • 95 hours</span>
                  <Badge variant="secondary">Trending</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-md flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-lg mb-2">UX Designer</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Learn user research, design thinking, and prototyping skills
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>4 Courses • 80 hours</span>
                  <Badge variant="secondary">New</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}