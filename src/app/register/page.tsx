"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => { if (d.user) router.push("/library"); });
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const d = await r.json();
      if (!r.ok) {
        if (d.field) setErrors({ [d.field]: d.error });
        else setErrors({ general: d.error });
      } else {
        router.push("/library");
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div className="modal" style={{ maxWidth: 400 }}>
        <div className="modal-body">
          <div className="auth-header">
            <div style={{ fontSize: 40, marginBottom: 12 }}>🚀</div>
            <h2>Create Account</h2>
            <p>Join Claworld Shop — it&apos;s free</p>
          </div>
          <form onSubmit={submit} className="form-grid">
            {errors.general && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid var(--negative)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "var(--negative)" }}>
                {errors.general}
              </div>
            )}
            <div className="field">
              <label>Username</label>
              <input className={`input${errors.username ? " input-error" : ""}`} type="text" placeholder="YourDisplayName" value={username} onChange={(e) => setUsername(e.target.value)} />
              {errors.username && <span className="error-msg">{errors.username}</span>}
            </div>
            <div className="field">
              <label>Email</label>
              <input className={`input${errors.email ? " input-error" : ""}`} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
            <div className="field">
              <label>Password</label>
              <input className={`input${errors.password ? " input-error" : ""}`} type="password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
              {errors.password && <span className="error-msg">{errors.password}</span>}
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: "100%" }}>
              {loading ? <><span className="spinner" /> Creating account...</> : "Create Account"}
            </button>
          </form>
          <div className="auth-footer">
            Already have an account? <Link href="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
