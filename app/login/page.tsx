"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("No registered user found");
      return;
    }

    const { email: savedEmail, password: savedPassword } =
      JSON.parse(storedUser);

    if (email === savedEmail && password === savedPassword) {
      localStorage.setItem("loggedIn", "true");
      router.push("/courses");
    } else {
      alert("Login failed");
    }
  };

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="primary">Login</button>
      </form>
    </>
  );
}