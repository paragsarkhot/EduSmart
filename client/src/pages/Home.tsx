import Hero from "@/components/Hero";
import CourseGrid from "@/components/CourseGrid";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Trophy, ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Featured Courses Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Courses</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular courses, handpicked by experts to help you achieve your learning goals
            </p>
          </div>
          
          <CourseGrid />
        </div>
      </section>

      {/* Why Choose EduSmart */}
      <section className="py-16">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose EduSmart?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience learning like never before with our comprehensive platform designed for modern learners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center p-6 hover-elevate">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Interactive Learning</h3>
                <p className="text-muted-foreground">
                  Engage with hands-on projects, quizzes, and interactive content that makes learning effective and fun
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover-elevate">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert Instructors</h3>
                <p className="text-muted-foreground">
                  Learn from industry professionals and experienced educators who bring real-world knowledge to every lesson
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover-elevate">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Certificates & Recognition</h3>
                <p className="text-muted-foreground">
                  Earn industry-recognized certificates upon completion to showcase your new skills to employers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how our students transformed their careers and achieved their goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-sm mb-4">
                  "EduSmart's web development course helped me land my dream job as a frontend developer. The hands-on projects were incredibly valuable!"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">JD</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Jessica Davis</p>
                    <p className="text-xs text-muted-foreground">Frontend Developer at Google</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-sm mb-4">
                  "The data science program exceeded my expectations. Within 6 months, I transitioned from marketing to data analytics!"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">MS</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Michael Smith</p>
                    <p className="text-xs text-muted-foreground">Data Analyst at Netflix</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-sm mb-4">
                  "The mobile development course gave me the confidence to launch my own app. It now has over 100k downloads!"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">AR</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Ana Rodriguez</p>
                    <p className="text-xs text-muted-foreground">App Developer & Entrepreneur</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container px-4">
          <Card className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
              <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Join thousands of students who are already transforming their careers with EduSmart. 
                Your journey to success starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/courses">
                  <Button 
                    size="lg" 
                    variant="secondary"
                    className="bg-white/10 border border-white/20 backdrop-blur-sm hover:bg-white/20"
                    data-testid="button-browse-courses"
                  >
                    Browse Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="bg-white/5 border border-white/30 backdrop-blur-sm hover:bg-white/10"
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