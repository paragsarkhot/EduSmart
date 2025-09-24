import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Star, Users, Play } from "lucide-react";
import { useLocation } from "wouter";

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  studentsCount: number;
  price: string;
  progress?: number;
  isEnrolled?: boolean;
}

export default function CourseCard({
  id,
  title,
  instructor,
  description,
  thumbnail,
  duration,
  level,
  rating,
  studentsCount,
  price,
  progress,
  isEnrolled = false,
}: CourseCardProps) {
  const [, navigate] = useLocation();
  const levelColors = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
  };

  return (
    <Card className="group hover-elevate cursor-pointer transition-all duration-200" data-testid={`card-course-${id}`}>
      <div className="relative aspect-video rounded-t-md overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
        <div className="absolute top-2 left-2">
          <Badge className={levelColors[level]} data-testid={`badge-level-${id}`}>
            {level}
          </Badge>
        </div>
        {isEnrolled && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
              <Play className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2" data-testid={`text-title-${id}`}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-2" data-testid={`text-instructor-${id}`}>
          by {instructor}
        </p>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2" data-testid={`text-description-${id}`}>
          {description}
        </p>

        {isEnrolled && progress !== undefined && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span>Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" data-testid={`progress-${id}`} />
          </div>
        )}

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{studentsCount}+</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="font-bold text-lg text-primary" data-testid={`text-price-${id}`}>
          {price}
        </div>
        <Button 
          size="sm"
          variant={isEnrolled ? "secondary" : "default"}
          data-testid={`button-action-${id}`}
          onClick={() => {
            if (isEnrolled) {
              navigate(`/course/${id}`);
            } else {
              // Handle enrollment logic here
              console.log(`Enroll clicked for course ${id}`);
            }
          }}
        >
          {isEnrolled ? "Continue" : "Enroll Now"}
        </Button>
      </CardFooter>
    </Card>
  );
}