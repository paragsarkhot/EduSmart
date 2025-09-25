import CourseGrid from "@/components/CourseGrid";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star } from "lucide-react";

export default function Courses() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      {/* Header */}
      <section className="bg-gray-800 py-12">
        <div className="container px-6 mx-auto max-w-5xl">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Browse Courses</h1>
            <p className="text-lg text-gray-400 mb-6">
              Discover our comprehensive collection of courses designed to help
              you master new skills and advance your career
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary-400" />
                <span className="font-medium">Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary-400" />
                <span className="font-medium">50K Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="font-medium">4.8 Average Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary-400" />
                <span className="font-medium">Self-Paced Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-gray-700">
        <div className="container px-6 mx-auto max-w-5xl flex flex-wrap gap-3">
          <Badge
            variant="default"
            className="cursor-pointer text-gray-300 bg-gray-700"
            data-testid="category-all"
          >
            All Categories
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-web"
          >
            Web Development
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-mobile"
          >
            Mobile Development
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-data"
          >
            Data Science
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-ai"
          >
            AI & Machine Learning
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-design"
          >
            UI/UX Design
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-devops"
          >
            DevOps
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-700 hover:text-white"
            data-testid="category-cyber"
          >
            Cybersecurity
          </Badge>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-12">
        <div className="container px-6 mx-auto max-w-7xl">
          <CourseGrid />
        </div>
      </section>

      {/* Suggested Learning Paths */}
      <section className="py-16 bg-gray-800">
        <div className="container px-6 mx-auto max-w-5xl text-center mb-8">
          <h2 className="text-3xl font-bold mb-4 text-white">
            Suggested Learning Paths
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Follow curated learning paths designed by industry experts to master
            specific skills
          </p>
        </div>
        <div className="container px-6 mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Full Stack Developer",
              description:
                "Complete journey from frontend to backend development with modern technologies",
              courses: 6,
              duration: "120 hours",
              badge: "Popular",
              badgeVariant: "secondary",
              iconColor: "blue",
            },
            {
              title: "Data Scientist",
              description:
                "Master data analysis, machine learning, and statistical modeling",
              courses: 5,
              duration: "95 hours",
              badge: "Trending",
              badgeVariant: "secondary",
              iconColor: "green",
            },
            {
              title: "UX Designer",
              description:
                "Learn user research, design thinking, and prototyping skills",
              courses: 4,
              duration: "80 hours",
              badge: "New",
              badgeVariant: "secondary",
              iconColor: "purple",
            },
          ].map(
            ({
              title,
              description,
              courses,
              duration,
              badge,
              badgeVariant,
              iconColor,
            }) => (
              <Card
                key={title}
                className="hover:shadow-xl cursor-pointer bg-gray-700 shadow-md rounded-lg transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 bg-${iconColor}-900/20 rounded-md flex items-center justify-center mb-4`}
                  >
                    <BookOpen className={`h-6 w-6 text-${iconColor}-400`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-white">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-300 mb-4">{description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                    <span>{courses} Courses</span>
                    <span>{duration}</span>
                  </div>
                  <Badge variant={badgeVariant}>{badge}</Badge>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </section>
    </div>
  );
}
