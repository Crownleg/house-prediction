"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || password.length < 4) {
      alert("Invalid input");
      return;
    }

    // ✅ STORE USER LOCALLY (prototype)
    localStorage.setItem(
      "user",
      JSON.stringify({ email, password })
    );

    router.push("/login");
  };

  return (
    <>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password (min 4 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="primary">Register</button>
      </form>
    </>
  );
}