"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Marketplace" },
    { href: "/marketplace", label: "All Products" },
    { href: "/diy", label: "DIY Lab" },
    { href: "/updates", label: "Updates" },
    { href: "/my-assets", label: "My Assets" },
    { href: "/faq", label: "FAQ" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="2" y="2" width="8" height="8" rx="2" fill="#FF385C"/>
            <rect x="12" y="2" width="8" height="8" rx="2" fill="#A8C4A0"/>
            <rect x="2" y="12" width="8" height="8" rx="2" fill="#9BB5C8"/>
            <rect x="12" y="12" width="8" height="8" rx="2" fill="#C4A882"/>
          </svg>
          <span className="nav-logo-text">CWORLD</span>
        </Link>

        <div className="nav-links">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`nav-link${isActive(l.href) ? " active" : ""}`}>
              {l.label}
            </Link>
          ))}
          <a
            href="https://feishu.cn"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link nav-link-external"
          >
            Join Community ↗
          </a>
        </div>

        <div className="nav-actions">
          <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Get Started</Link>
        </div>
      </div>
    </nav>
  );
}
