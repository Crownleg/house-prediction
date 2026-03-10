import { NextResponse } from "next/server";

const courses = [
  {
    id: "1",
    title: "Web Development",
    instructor: "John Doe",
    duration: "6 weeks",
    level: "Beginner",
  },
  {
    id: "2",
    title: "Advanced React",
    instructor: "Jane Smith",
    duration: "4 weeks",
    level: "Advanced",
  },
];

export async function GET() {
  return NextResponse.json(courses);
}