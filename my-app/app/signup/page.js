"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";

import "./signup.css";

export default function Signup() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Validation
  const validate = () => {
    if (!email) return "Email is required";
    if (!email.includes("@")) return "Enter valid email";

    if (!password) return "Password is required";
    if (password.length < 6)
      return "Password must be at least 6 characters";

    return null;
  };

  const handleSignup = async () => {
    setError("");

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">

      <h2>📚 Signup</h2>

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
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="eye-btn"
        >
          {showPassword ? "🙈" : "👁"}
        </button>

      </div>

      {/* ERROR MESSAGE */}
      {error && <p className="error">{error}</p>}

      {/* BUTTON */}
      <button onClick={handleSignup}>
        Signup
      </button>

    </div>
  );
}