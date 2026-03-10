"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setLoggedIn(localStorage.getItem("loggedIn") === "true");
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
    router.push("/");
  };

  return (
    <nav>
      <strong>Student Portal</strong>
      <div>
        {!loggedIn ? (
          <>
            <Link href="/">Home</Link>
            <Link href="/register">Register</Link>
            <Link href="/login">Login</Link>
          </>
        ) : (
          <>
            <Link href="/courses">Courses</Link>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}