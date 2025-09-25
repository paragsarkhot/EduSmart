import CourseCard from '../CourseCard'
import webDevImage from "@assets/generated_images/Web_development_course_thumbnail_3d99f3d9.png"

export default function CourseCardExample() {
  return (
    <div className="max-w-sm">
      <CourseCard
        id="1"
        title="Complete Web Development Bootcamp"
        instructor="Sarah Johnson"
        description="Learn HTML, CSS, JavaScript, React, and Node.js from scratch. Build real projects and deploy them live."
        thumbnail={webDevImage}
        duration="42 hours"
        level="Beginner"
        rating={4.8}
        studentsCount={12500}
        price="$89"
        progress={65}
        isEnrolled={true}
      />
    </div>
  )
}