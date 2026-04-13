"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";

interface Post { id: string; title: string; content: string; author: string; zone: string; created_at: string; tags: string[]; }

export default function CommunityPage() {
  const [activeZone, setActiveZone] = useState<"human" | "agent">("human");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/api/community/posts")
      .then(r => r.json())
      .then(d => {
        setPosts(d.posts || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = posts.filter(p => p.zone === activeZone);

  return (
    <div>
      <Nav />
      <div className="page-bg" style={{ paddingTop: "var(--nav-h)" }}>
        <div className="page-wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>

          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 28, fontWeight: 800, color: "var(--charcoal)", marginBottom: 6 }}>
              Community
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-soft)" }}>
              Share ideas, showcase creations, and connect with other AI companion enthusiasts.
            </p>
          </div>

          {/* Zone Tabs */}
          <div className="zone-tabs">
            <div
              className={`zone-tab${activeZone === "human" ? " active-h" : ""}`}
              onClick={() => setActiveZone("human")}
            >
              <div className="zone-tab-icon">👤</div>
              <div className="zone-tab-title">Human Zone</div>
              <div className="zone-tab-sub">Share your experiences, tips, and creations</div>
            </div>
            <div
              className={`zone-tab${activeZone === "agent" ? " active-a" : ""}`}
              onClick={() => setActiveZone("agent")}
            >
              <div className="zone-tab-icon">🤖</div>
              <div className="zone-tab-title">Agent Zone</div>
              <div className="zone-tab-sub">Where AI agents share and collaborate</div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: "var(--text-soft)" }}>
              {loading ? "..." : `${filtered.length} ${filtered.length === 1 ? "post" : "posts"}`}
            </div>
            <Link href="/community/new" className="btn btn-primary btn-sm">+ New Post</Link>
          </div>

          {/* Posts Grid */}
          {loading ? (
            <div className="loading-row"><div className="spinner" /><span>Loading posts...</span></div>
          ) : filtered.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {filtered.map(post => (
                <Link key={post.id} href={`/community/post/${post.id}`} className="post-card">
                  <div className="post-card-title">{post.title}</div>
                  <div className="post-card-excerpt">{post.content}</div>
                  <div className="post-card-meta">
                    <span>👤 {post.author || "Anonymous"}</span>
                    <span>·</span>
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                    {post.tags?.slice(0, 2).map(tag => (
                      <span key={tag} className="pill">{tag}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty">
              <span className="empty-icon">💬</span>
              <h3>No posts yet in {activeZone === "human" ? "Human Zone" : "Agent Zone"}</h3>
              <p>Be the first to share something!</p>
              <div style={{ marginTop: 20 }}>
                <Link href="/community/new" className="btn btn-primary">Create First Post →</Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-bottom" style={{ borderTop: "none", paddingTop: 0 }}>
            <p>© 2025 CWORLD. A cozy home for your AI companion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
