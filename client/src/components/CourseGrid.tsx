import CourseCard from "./CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import webDevImage from "@assets/generated_images/Web_development_course_thumbnail_3d99f3d9.png";
import dataScience from "@assets/generated_images/Data_science_course_thumbnail_0b2ca3e5.png";
import mobileImage from "@assets/generated_images/Mobile_development_course_thumbnail_d5ccdfa9.png";

//todo: remove mock functionality
const mockCourses = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    instructor: "Sarah Johnson",
    description: "Learn HTML, CSS, JavaScript, React, and Node.js from scratch. Build real projects and deploy them live.",
    thumbnail: webDevImage,
    duration: "42 hours",
    level: "Beginner" as const,
    rating: 4.8,
    studentsCount: 12500,
    price: "$89",
  },
  {
    id: "2", 
    title: "Data Science with Python",
    instructor: "Dr. Michael Chen",
    description: "Master data analysis, machine learning, and visualization with Python. Work with real datasets.",
    thumbnail: dataScience,
    duration: "38 hours",
    level: "Intermediate" as const,
    rating: 4.9,
    studentsCount: 8300,
    price: "$129",
  },
  {
    id: "3",
    title: "Mobile App Development",
    instructor: "Emma Rodriguez", 
    description: "Build iOS and Android apps with React Native. Deploy to app stores and monetize your apps.",
    thumbnail: mobileImage,
    duration: "35 hours",
    level: "Intermediate" as const,
    rating: 4.7,
    studentsCount: 9100,
    price: "$109",
  },
  {
    id: "4",
    title: "Advanced JavaScript Concepts",
    instructor: "Alex Thompson",
    description: "Deep dive into closures, prototypes, async programming, and modern ES6+ features.",
    thumbnail: webDevImage,
    duration: "28 hours", 
    level: "Advanced" as const,
    rating: 4.6,
    studentsCount: 5200,
    price: "$149",
  },
  {
    id: "5",
    title: "UI/UX Design Fundamentals", 
    instructor: "Jessica Park",
    description: "Learn design principles, user research, wireframing, and prototyping with industry tools.",
    thumbnail: dataScience,
    duration: "32 hours",
    level: "Beginner" as const, 
    rating: 4.8,
    studentsCount: 11800,
    price: "$79",
  },
  {
    id: "6",
    title: "Machine Learning Mastery",
    instructor: "Dr. Robert Kim",
    description: "Advanced ML algorithms, neural networks, and AI implementation with TensorFlow and PyTorch.", 
    thumbnail: mobileImage,
    duration: "45 hours",
    level: "Advanced" as const,
    rating: 4.9,
    studentsCount: 3400,
    price: "$199",
  },
];

interface CourseGridProps {
  showEnrolled?: boolean;
}

export default function CourseGrid({ showEnrolled = false }: CourseGridProps) {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search courses..." 
              className="pl-10"
              data-testid="input-course-search"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Select data-testid="select-level">
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="All Levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          
          <Select data-testid="select-category">
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="development">Development</SelectItem>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="data-science">Data Science</SelectItem>
              <SelectItem value="mobile">Mobile</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <CourseCard
            key={course.id}
            {...course}
            progress={showEnrolled ? Math.floor(Math.random() * 100) : undefined}
            isEnrolled={showEnrolled}
          />
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-8">
        <Button variant="outline" size="lg" data-testid="button-load-more">
          Load More Courses
        </Button>
      </div>
    </div>
  );
}