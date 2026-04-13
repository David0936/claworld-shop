"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => {
      if (d.logged_in) router.push("/library");
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/library");
      } else {
        setError(data.error || "Login failed. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-head">
          <span className="auth-icon">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
              <rect x="4" y="4" width="16" height="16" rx="4" fill="#C07850"/>
              <rect x="24" y="4" width="16" height="16" rx="4" fill="#A8C4A0"/>
              <rect x="4" y="24" width="16" height="16" rx="4" fill="#9BB5C8"/>
              <rect x="24" y="24" width="16" height="16" rx="4" fill="#C4A882"/>
            </svg>
          </span>
          <div className="auth-title">Welcome back</div>
          <div className="auth-sub">Sign in to your CWORLD account</div>
        </div>
        <form className="auth-body" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              className={`input${error ? " input-err" : ""}`}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className={`input${error ? " input-err" : ""}`}
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
          </div>
          {error && <div className="err-msg">{error}</div>}
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }} disabled={loading}>
            {loading ? <><div className="spinner" />Signing in...</> : "Sign In"}
          </button>
          <div className="auth-divider">or</div>
          <Link href="/register" className="btn btn-ghost" style={{ width: "100%", textAlign: "center", display: "flex", justifyContent: "center" }}>
            Create an account
          </Link>
        </form>
        <div className="auth-footer">
          <Link href="/">← Back to store</Link>
        </div>
      </div>
    </div>
  );
}
