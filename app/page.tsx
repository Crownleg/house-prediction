"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Course {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  level: string;
}

export default function CoursesPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔐 Route protection
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {
      router.push("/login");
      return;
    }

    // 📡 Fetch courses from API
    fetch("/api/courses")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch courses");
        }
        return res.json();
      })
      .then((data: Course[]) => {
        setCourses(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [router]);

  if (loading) {
    return <p>Loading courses...</p>;
  }

  return (
    <>
      <h2>Available Courses</h2>

      {courses.length === 0 ? (
        <p>No courses available.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id} style={{ marginBottom: "15px" }}>
              <strong>{course.title}</strong>
              <p>Instructor: {course.instructor}</p>
              <p>Duration: {course.duration}</p>
              <p>Level: {course.level}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}