import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Star, Users, Play } from "lucide-react";
import { useLocation } from "wouter";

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
  progress,
  isEnrolled = false,
  onEnroll, // new prop for enroll button click handler
}) {
  const [, navigate] = useLocation();
  const levelColors = {
    Beginner:
      "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    Intermediate:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
  };

  function handleEnrollClick() {
    if (isEnrolled) {
      navigate(`/course/${id}`);
    } else {
      if (typeof onEnroll === "function") {
        onEnroll(id);
      }
    }
  }

  return (
    <Card className="bg-gray-800 hover:bg-gray-700 transition-shadow rounded-lg shadow-md flex flex-col">
      {/* Thumbnail */}
      {thumbnail && (
        <img
          src={thumbnail}
          alt={`${title} thumbnail`}
          className="rounded-t-lg h-40 w-full object-cover"
        />
      )}

      <CardContent className="flex-1 flex flex-col px-6 py-4">
        <Badge className={`${levelColors[level] || ""} w-max mb-2`}>
          {level}
        </Badge>
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        <p className="text-gray-400 mb-2 text-sm">by {instructor}</p>
        <p className="text-gray-300 text-sm mb-4 flex-1">{description}</p>
        {isEnrolled && progress !== undefined && (
          <div className="mb-3">
            <p className="text-xs text-gray-400 mb-1">Progress</p>
            <Progress value={progress} className="h-2 rounded" />
            <p className="text-xs text-gray-400 mt-1">{progress}% completed</p>
          </div>
        )}
        <div className="flex gap-4 text-gray-400 text-xs mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{studentsCount}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-6">
        <Button
          variant={isEnrolled ? "outline" : "default"}
          className="w-full"
          onClick={handleEnrollClick}
        >
          {isEnrolled ? "Continue" : "Enroll Now"}
          {isEnrolled && <Play className="ml-2 h-4 w-4" />}
        </Button>
      </CardFooter>
    </Card>
  );
}
