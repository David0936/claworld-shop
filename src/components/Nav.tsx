"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  id: string;
  email: string;
  username: string;
}

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user || null))
      .catch(() => {});
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  const links = [
    { href: "/", label: "Store" },
    { href: "/library", label: "My Library" },
  ];

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <span>🛒</span>
          <span>Claworld Shop</span>
        </Link>

        <div className="nav-links">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link${pathname === l.href ? " active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          {user ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="btn btn-outline btn-sm"
                style={{ gap: 8 }}
              >
                <span>👤</span>
                {user.username}
              </button>
              {menuOpen && (
                <>
                  <div
                    style={{ position: "fixed", inset: 0, zIndex: 99 }}
                    onClick={() => setMenuOpen(false)}
                  />
                  <div
                    style={{
                      position: "absolute", top: "calc(100% + 8px)", right: 0,
                      background: "var(--surface-elevated)", border: "1px solid var(--border)",
                      borderRadius: 12, padding: 8, minWidth: 160, zIndex: 100,
                      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    }}
                  >
                    <div style={{ padding: "8px 12px", borderBottom: "1px solid var(--border)", marginBottom: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{user.username}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{user.email}</div>
                    </div>
                    <Link href="/library" className="btn btn-ghost btn-sm" style={{ width: "100%", justifyContent: "flex-start" }} onClick={() => setMenuOpen(false)}>
                      📦 My Library
                    </Link>
                    <button onClick={logout} className="btn btn-ghost btn-sm" style={{ width: "100%", justifyContent: "flex-start", color: "var(--negative)" }}>
                      🚪 Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
