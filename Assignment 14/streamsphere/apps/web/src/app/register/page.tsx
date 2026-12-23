
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";

interface RegisterResponse {
  success: boolean;
  message?: string;
  accessToken?: string;
  token?: string;
  user?: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await apiRequest<RegisterResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      const token = result.accessToken || result.token;

      if (token) {
        localStorage.setItem("streamsphere_token", token);
      }

      if (result.user) {
        localStorage.setItem("streamsphere_user", JSON.stringify(result.user));
      }

      router.push(token ? "/profile" : "/login");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <div className="form-card">
        <span className="eyebrow">JOIN STREAMSPHERE</span>
        <h1>Create account</h1>
        <p className="muted">Start discovering your next favourite story.</p>

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Full name</label>
            <input
              className="form-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input
              className="form-input"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              className="form-input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              minLength={8}
              required
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="muted" style={{ marginTop: 25 }}>
          Already registered?{" "}
          <Link href="/login" style={{ color: "#a78bfa" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
