import { Course } from "@/models/Course";

interface Props {
  params: { id: string };
}

export default async function CourseDetails({ params }: Props) {
  const res = await fetch("http://localhost:3000/api/courses");
  const courses: Course[] = await res.json();

  const course = courses.find(c => c.id === params.id);

  if (!course) return <p>Course not found</p>;

  return (
    <main>
      <h2>{course.title}</h2>
      <p>Instructor: {course.instructor}</p>
      <p>Duration: {course.duration}</p>
      <p>Level: {course.level}</p>
      <p>Requirements: {course.requirements}</p>
    </main>
  );
}