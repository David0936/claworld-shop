"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Update { id: string; slug: string; title: string; summary: string; cover_image: string; category: string; source: string; reading_time: number; tags: string; featured: number; published_at: string; }

const CATEGORIES = [
  { key: "all", label: "All", icon: "📖" },
  { key: "official", label: "Official", icon: "📢" },
  { key: "tools", label: "Tools", icon: "🛠️" },
  { key: "news", label: "AI Design News", icon: "🤖" },
  { key: "tutorial", label: "Tutorials", icon: "📖" },
  { key: "inspiration", label: "Inspiration", icon: "💡" },
];

const CAT_COLORS: Record<string, string> = {
  official: "#C07850", tools: "#A8C4A0", news: "#9BB5C8", tutorial: "#A890D8", inspiration: "#E8B84A",
};
const CAT_BG: Record<string, string> = {
  official: "rgba(192,120,80,0.1)", tools: "rgba(168,196,160,0.15)", news: "rgba(155,181,200,0.15)", tutorial: "rgba(168,144,216,0.12)", inspiration: "rgba(232,184,74,0.12)",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function UpdatesPage() {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [searchTimer, setSearchTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  function fetchData(cat: string, q: string) {
    setLoading(true);
    const params = new URLSearchParams();
    if (cat !== "all") params.set("category", cat);
    if (q) params.set("search", q);
    params.set("limit", "20");
    fetch(`/api/updates?${params}`)
      .then(r => r.json())
      .then(d => { setUpdates(d.posts || []); setLoading(false); })
      .catch(() => setLoading(false));
  }

  useEffect(() => { fetchData(category, search); }, []);

  function handleSearch(val: string) {
    setSearch(val);
    if (searchTimer) clearTimeout(searchTimer);
    const t = setTimeout(() => fetchData(category, val), 350);
    setSearchTimer(t);
  }

  function handleCategory(cat: string) {
    setCategory(cat);
    fetchData(cat, search);
  }

  const featured = updates.find(u => u.featured === 1);
  const rest = updates.filter(u => u.featured !== 1);

  return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 48px)", paddingBottom: 80 }}>
      <div className="page-wrap">
        {/* Page Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 36, fontWeight: 800, color: "var(--charcoal)", marginBottom: 8 }}>Updates</h1>
          <p style={{ color: "var(--muted-brown)", fontSize: 15 }}>Official news, design tools, tutorials, and AI inspiration from Claworld.</p>
        </div>

        {/* Category Tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          {CATEGORIES.map(cat => (
            <button key={cat.key} onClick={() => handleCategory(cat.key)} style={{
              padding: "8px 18px", borderRadius: 24, fontFamily: "'Quicksand', sans-serif", fontSize: 13, fontWeight: 700,
              border: "1.5px solid", cursor: "pointer", transition: "all 0.2s",
              background: category === cat.key ? CAT_BG[cat.key] || "rgba(0,0,0,0.05)" : "transparent",
              borderColor: category === cat.key ? (CAT_COLORS[cat.key] || "var(--border)") : "var(--border)",
              color: category === cat.key ? (CAT_COLORS[cat.key] || "var(--text-main)") : "var(--muted-brown)",
            }}>
              <span style={{ marginRight: 6 }}>{cat.icon}</span>{cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ marginBottom: 36 }}>
          <input
            className="input"
            placeholder="Search articles..."
            value={search}
            onChange={e => handleSearch(e.target.value)}
            style={{ maxWidth: 400 }}
          />
        </div>

        {loading ? (
          <div className="loading-row"><div className="spinner" style={{ color: "var(--terracotta)" }} /> Loading...</div>
        ) : updates.length === 0 ? (
          <div className="empty">
            <span className="empty-icon">📝</span>
            <h3>No updates yet</h3>
            <p>New stories and tutorials will appear here soon.</p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {featured && (
              <Link href={`/updates/${featured.slug}`} style={{ display: "block", marginBottom: 40, textDecoration: "none" }}>
                <div style={{
                  background: "var(--bg-card)", borderRadius: 16, border: "1.5px solid var(--border)",
                  overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                  transition: "all 0.2s", cursor: "pointer",
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.10)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.06)"; }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                    <img src={featured.cover_image} alt={featured.title} style={{ width: "100%", height: 280, objectFit: "cover" }} />
                    <div style={{ padding: 28, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <span style={{ background: CAT_BG[featured.category] || "rgba(0,0,0,0.05)", color: CAT_COLORS[featured.category] || "var(--text-main)", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, fontFamily: "'Quicksand', sans-serif" }}>
                          {CATEGORIES.find(c => c.key === featured.category)?.icon} {CATEGORIES.find(c => c.key === featured.category)?.label}
                        </span>
                        <span style={{ fontSize: 11, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif" }}>★ Featured</span>
                      </div>
                      <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 20, fontWeight: 800, color: "var(--charcoal)", lineHeight: 1.4, marginBottom: 12 }}>{featured.title}</h2>
                      <p style={{ fontSize: 13, color: "var(--muted-brown)", lineHeight: 1.7, marginBottom: 16, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{featured.summary}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12, color: "var(--text-light)" }}>
                        <span>{featured.source}</span>
                        <span>·</span>
                        <span>{timeAgo(featured.published_at)}</span>
                        <span>·</span>
                        <span>{featured.reading_time} min read</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Post Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
              {rest.map(post => (
                <Link key={post.id} href={`/updates/${post.slug}`} style={{ textDecoration: "none" }}>
                  <div style={{
                    background: "var(--bg-card)", borderRadius: 16, border: "1.5px solid var(--border)",
                    overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                    transition: "all 0.2s", height: "100%", display: "flex", flexDirection: "column",
                    cursor: "pointer",
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 28px rgba(0,0,0,0.09)"; (e.currentTarget as HTMLDivElement).style.borderColor = "var(--light-wood)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; }}>
                    <img src={post.cover_image} alt={post.title} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                    <div style={{ padding: 18, flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ marginBottom: 8 }}>
                        <span style={{ background: CAT_BG[post.category] || "rgba(0,0,0,0.05)", color: CAT_COLORS[post.category] || "var(--text-main)", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700, fontFamily: "'Quicksand', sans-serif" }}>
                          {CATEGORIES.find(c => c.key === post.category)?.icon} {CATEGORIES.find(c => c.key === post.category)?.label}
                        </span>
                      </div>
                      <h3 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 15, fontWeight: 700, color: "var(--charcoal)", lineHeight: 1.4, marginBottom: 8, flex: 1 }}>{post.title}</h3>
                      <p style={{ fontSize: 12, color: "var(--muted-brown)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", marginBottom: 12 }}>{post.summary}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "var(--text-light)" }}>
                        <span>{post.source}</span>
                        <span>·</span>
                        <span>{timeAgo(post.published_at)}</span>
                        <span>·</span>
                        <span>{post.reading_time} min</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
