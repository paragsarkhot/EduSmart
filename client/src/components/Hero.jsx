import { Button } from "@/components/ui/button";
import { Play, ArrowRight, BookOpen, Users, Award } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Education_platform_hero_image_e4544aa0.png";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage}
          alt="Students learning with technology"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Transform Your Learning
            <span className="block text-primary-foreground/90">Journey Today</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto">
            Discover thousands of courses, track your progress, and achieve your goals with our comprehensive learning platform
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white/10 border border-white/20 backdrop-blur-sm hover:bg-white/20"
              data-testid="button-get-started"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-white/5 border border-white/30 backdrop-blur-sm hover:bg-white/10"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <BookOpen className="h-8 w-8 text-primary-foreground/80" />
              </div>
              <div className="text-2xl font-bold" data-testid="stat-courses">500+</div>
              <div className="text-sm text-primary-foreground/80">Courses Available</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="h-8 w-8 text-primary-foreground/80" />
              </div>
              <div className="text-2xl font-bold" data-testid="stat-students">50K+</div>
              <div className="text-sm text-primary-foreground/80">Active Students</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Award className="h-8 w-8 text-primary-foreground/80" />
              </div>
              <div className="text-2xl font-bold" data-testid="stat-completion">95%</div>
              <div className="text-sm text-primary-foreground/80">Completion Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}