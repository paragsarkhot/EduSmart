import Hero from "@/components/Hero";
import CourseGrid from "@/components/CourseGrid";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Trophy, ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-gray-900 text-gray-200">
      <Hero />

      {/* Featured Courses Section */}
      <section className="py-20 bg-gray-800">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold mb-4 text-white">
              Featured Courses
            </h2>
            <p className="text-lg text-gray-400">
              Discover our most popular courses, handpicked by experts to help
              you achieve your learning goals
            </p>
          </div>
          <CourseGrid />
        </div>
      </section>

      {/* Why Choose EduSmart Section */}
      <section className="py-20 bg-gray-900">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold mb-4 text-white">
              Why Choose EduSmart?
            </h2>
            <p className="text-lg text-gray-400">
              Experience learning like never before with our comprehensive
              platform designed for modern learners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: "Interactive Learning",
                description:
                  "Engage with hands-on projects, quizzes, and interactive content that makes learning effective and fun",
              },
              {
                icon: Users,
                title: "Expert Instructors",
                description:
                  "Learn from industry professionals and experienced educators who bring real-world knowledge to every lesson",
              },
              {
                icon: Trophy,
                title: "Certificates Recognition",
                description:
                  "Earn industry-recognized certificates upon completion to showcase your new skills to employers",
              },
            ].map(({ icon: Icon, title, description }) => (
              <Card
                key={title}
                className="text-center p-8 bg-gray-800 shadow-lg rounded-2xl hover:shadow-2xl transition-shadow duration-300"
              >
                <CardContent className="pt-6">
                  <div className="w-20 h-20 bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-10 w-10 text-primary-300" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-white">
                    {title}
                  </h3>
                  <p className="text-gray-400">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 bg-gray-800">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold mb-4 text-white">
              Success Stories
            </h2>
            <p className="text-lg text-gray-400">
              See how our students transformed their careers and achieved their
              goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              {
                stars: 5,
                quote:
                  "EduSmart's web development course helped me land my dream job as a frontend developer. The hands-on projects were incredibly valuable!",
                name: "Jessica Davis",
                role: "Frontend Developer at Google",
                initials: "JD",
              },
              {
                stars: 5,
                quote:
                  "The data science program exceeded my expectations. Within 6 months, I transitioned from marketing to data analytics!",
                name: "Michael Smith",
                role: "Data Analyst at Netflix",
                initials: "MS",
              },
              {
                stars: 5,
                quote:
                  "The mobile development course gave me the confidence to launch my own app. It now has over 100k downloads!",
                name: "Ana Rodriguez",
                role: "App Developer Entrepreneur",
                initials: "AR",
              },
            ].map(({ stars, quote, name, role, initials }) => (
              <Card
                key={name}
                className="bg-gray-800 shadow-md rounded-xl p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4 gap-2">
                    {[...Array(stars)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm mb-6 text-gray-300 italic">
                    {quote}
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-700 rounded-full flex items-center justify-center text-primary-300 font-semibold text-lg">
                      {initials}
                    </div>
                    <div>
                      <p className="font-medium text-white">{name}</p>
                      <p className="text-xs text-gray-500">{role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-800 to-primary-900 text-white">
        <div className="container px-6 mx-auto max-w-4xl">
          <Card className="bg-transparent shadow-none">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-extrabold mb-6">
                Ready to Start Learning?
              </h2>
              <p className="mb-12 text-lg max-w-2xl mx-auto text-primary-300">
                Join thousands of students who are already transforming their
                careers with EduSmart. Your journey to success starts here.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link href="courses">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-primary-700 bg-opacity-80 border border-primary-600 backdrop-blur hover:bg-opacity-100 transition"
                    data-testid="button-browse-courses"
                  >
                    Browse Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border border-primary-600 hover:bg-primary-700 hover:bg-opacity-80 transition"
                    data-testid="button-student-dashboard"
                  >
                    Student Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
