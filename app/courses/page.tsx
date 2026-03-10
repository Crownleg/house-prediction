"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CoursesPage() {
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (!loggedIn) {
      router.push("/login");
    }
  }, [router]);

  return (
    <>
      <h2>Available Courses</h2>
      <p>This page is protected. Only logged-in users can see it.</p>
    </>
  );
}