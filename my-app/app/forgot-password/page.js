"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async () => {
    setMessage("");
    setError("");

    if (!email.includes("@")) {
      setError("Enter a valid email");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);

      setMessage("Password reset link sent to your email ✅");

      setTimeout(() => {
        router.push("/login");
      }, 2000);

    } catch (err) {
      setError("Email not found or error occurred");
    }
  };

  return (
    <div>
      <h2>Forgot Password</h2>

      <input
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleReset}>
        Send Reset Link
      </button>

      <p onClick={() => router.push("/login")} style={{ cursor: "pointer" }}>
        Back to Login
      </p>
    </div>
  );
}