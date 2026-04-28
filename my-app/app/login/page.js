"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../../lib/firebase";

import "./login.css";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  // Login
  const handleLogin = async () => {
    setError("");
    setMsg("");

    if (!email || !password) {
      setError("Email and password required");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!email) {
      setError("Enter email to reset password");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMsg("Password reset email sent!");
    } catch (err) {
      setError("Error sending reset email");
    }
  };

  return (
    <div className="auth-container">

      <h2>🔐 Login</h2>

      {/* EMAIL */}
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* PASSWORD */}
      <div className="password-box">

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="eye-btn"
          onClick={() => setShowPassword(!showPassword)}
          type="button"
        >
          {showPassword ? "🙈" : "👁"}
        </button>

      </div>

      {/* ERROR / SUCCESS */}
      {error && <p className="error">{error}</p>}
      {msg && <p className="success">{msg}</p>}

      {/* BUTTONS */}
      <button onClick={handleLogin}>Login</button>

      <button
        className="link-btn"
        onClick={handleForgotPassword}
      >
        Forgot Password?
      </button>

      {/* SIGNUP LINK */}
      <p className="text">
        Don’t have an account?{" "}
        <span onClick={() => router.push("/signup")}>
          Sign up
        </span>
      </p>

    </div>
  );
}