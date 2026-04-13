"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => {
      if (d.logged_in) router.push("/library");
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/library");
      } else {
        if (data.field) setErrors({ [data.field]: data.error });
        else setErrors({ general: data.error || "Registration failed" });
      }
    } catch {
      setErrors({ general: "Something went wrong. Please try again." });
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
          <div className="auth-title">Create your account</div>
          <div className="auth-sub">Join CWORLD and start building your collection</div>
        </div>
        <form className="auth-body" onSubmit={handleSubmit}>
          {errors.general && <div className="err-msg">{errors.general}</div>}

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className={`input${errors.username ? " input-err" : ""}`}
              type="text"
              placeholder="Choose a username"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              required
            />
            {errors.username && <span className="err-msg">{errors.username}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              className={`input${errors.email ? " input-err" : ""}`}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              autoComplete="email"
              required
            />
            {errors.email && <span className="err-msg">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className={`input${errors.password ? " input-err" : ""}`}
              type="password"
              placeholder="Min 6 characters"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              autoComplete="new-password"
              required
            />
            {errors.password && <span className="err-msg">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }} disabled={loading}>
            {loading ? <><div className="spinner" />Creating account...</> : "Create Account →"}
          </button>

          <div className="auth-divider">or</div>
          <Link href="/login" className="btn btn-ghost" style={{ width: "100%", textAlign: "center", display: "flex", justifyContent: "center" }}>
            Sign in instead
          </Link>
        </form>
        <div className="auth-footer">
          <Link href="/">← Back to store</Link>
        </div>
      </div>
    </div>
  );
}
