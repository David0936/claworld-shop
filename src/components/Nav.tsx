"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Shop" },
    { href: "/diy", label: "DIY Studio" },
    { href: "/community", label: "Community" },
    { href: "/updates", label: "Updates" },
    { href: "/faq", label: "FAQ" },
    { href: "/library", label: "Library" },
  ];

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <span className="nav-logo-icon">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <rect x="2" y="2" width="8" height="8" rx="2" fill="#FF385C"/>
              <rect x="12" y="2" width="8" height="8" rx="2" fill="#A8C4A0"/>
              <rect x="2" y="12" width="8" height="8" rx="2" fill="#A8C4A0"/>
              <rect x="12" y="12" width="8" height="8" rx="2" fill="#FF385C"/>
            </svg>
          </span>
          <span className="nav-logo-text">CWORLD</span>
        </Link>
        <div className="nav-links">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`nav-link${pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href + "/")) ? " active" : ""}`}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Get Started</Link>
        </div>
      </div>
    </nav>
  );
}
