"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Skin { id: string; name: string; description: string; rarity: string; price: number; images: string; category: string; }
interface Identity { logged_in: boolean; }
interface Update { id: string; slug: string; title: string; summary: string; cover_image: string; category: string; reading_time: number; }

const CAT_LABELS: Record<string, string> = { character: "Character", space: "Space", pet: "Desktop Pet" };
const CATEGORIES = [
  { key: "character", label: "Characters", icon: "🤖", desc: "Pixel avatars that define your agent's visual identity", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80" },
  { key: "space", label: "Spaces", icon: "🏠", desc: "Full room environments for your agent's world", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80" },
  { key: "pet", label: "Desktop Pets", icon: "🐾", desc: "Animated companions for your desktop screen", img: "https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=600&q=80" },
];
const STYLES = [
  { key: "Cozy", color: "#E8B84A", bg: "rgba(232,184,74,0.1)", icon: "🏡" },
  { key: "Minimal", color: "#222222", bg: "rgba(0,0,0,0.05)", icon: "⬜" },
  { key: "Fantasy", color: "#A890D8", bg: "rgba(168,144,216,0.12)", icon: "✨" },
  { key: "Cyber", color: "#9BB5C8", bg: "rgba(155,181,200,0.12)", icon: "🌐" },
  { key: "Nature", color: "#A8C4A0", bg: "rgba(168,196,160,0.12)", icon: "🌿" },
  { key: "Studio", color: "#FF385C", bg: "rgba(255,56,92,0.08)", icon: "🎨" },
];

export default function HomePage() {
  const [skins, setSkins] = useState<Skin[]>([]);
  const [updates, setUpdates] = useState<Update[]>([]);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [activeStyle, setActiveStyle] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/skins?sort=newest").then(r => r.json()),
      fetch("/api/updates?limit=3").then(r => r.json()),
      fetch("/api/auth/me").then(r => r.json()),
    ]).then(([skinData, updateData, idData]) => {
      setSkins(skinData.skins || []);
      setUpdates(updateData.posts || []);
      setIdentity(idData);
    }).finally(() => setLoading(false));
  }, []);

  const filtered = skins.filter(s => {
    const styleMatch = activeStyle === "All" || s.description.toLowerCase().includes(activeStyle.toLowerCase());
    const searchMatch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
    return styleMatch && searchMatch;
  });

  return (
    <div>
      {/* ── HERO — clean white Airbnb style ── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-badge">
            <span>🏠</span> A cozy home for your AI companion
          </div>
          <h1>
            Build a world your<br /><em>AI companion</em> will love
          </h1>
          <p className="hero-sub">
            Characters, spaces, and desktop pets to personalize your digital companion — plus a DIY Studio to generate your own pixel creations.
          </p>
          <div className="hero-actions">
            <a href="#shop" className="btn btn-primary btn-lg">Explore Collection</a>
            <Link href="/diy" className="btn btn-ghost btn-lg">Try DIY Studio</Link>
          </div>
        </div>
      </section>

      {/* ── THREE CATEGORY CARDS — Airbnb white cards ── */}
      <section style={{ padding: "0 0 64px" }}>
        <div className="page-wrap">
          <div className="category-grid">
            {CATEGORIES.map(cat => (
              <Link key={cat.key} href={`/?category=${cat.key}`} style={{ textDecoration: "none" }}>
                <div className="category-card">
                  <img src={cat.img} alt={cat.label} className="category-card-img" />
                  <div className="category-card-body">
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 20 }}>{cat.icon}</span>
                      <span className="category-card-title">{cat.label}</span>
                    </div>
                    <p className="category-card-desc">{cat.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── STYLE FILTER — clean white Airbnb bar ── */}
      <section style={{ background: "#FFFFFF", padding: "48px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="page-wrap">
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 11, fontWeight: 700, color: "var(--brand-red)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Browse by Style</div>
            <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 26, fontWeight: 700, color: "var(--text-main)" }}>Find your aesthetic</h2>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {STYLES.map(s => (
              <button key={s.key} onClick={() => setActiveStyle(activeStyle === s.key ? "All" : s.key)} style={{
                padding: "12px 24px", borderRadius: 24, fontFamily: "'Quicksand', sans-serif", fontSize: 14, fontWeight: 700,
                border: `1.5px solid ${activeStyle === s.key ? s.color : "var(--border)"}`,
                background: activeStyle === s.key ? s.bg : "#FFFFFF",
                color: activeStyle === s.key ? s.color : "var(--text-dim)",
                cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6,
              }}>
                <span>{s.icon}</span>{s.key}
              </button>
            ))}
            {activeStyle !== "All" && (
              <button onClick={() => setActiveStyle("All")} style={{
                padding: "12px 20px", borderRadius: 24, fontFamily: "'Quicksand', sans-serif", fontSize: 14, fontWeight: 600,
                border: "1.5px solid var(--border)", background: "transparent", color: "var(--text-light)", cursor: "pointer",
              }}>Clear ✕</button>
            )}
          </div>
        </div>
      </section>

      {/* ── SHOP / COLLECTION ── */}
      <section id="shop" style={{ padding: "56px 0 0" }}>
        <div className="page-wrap">
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 22, fontWeight: 700, color: "var(--text-main)" }}>
                {activeStyle === "All" ? "Shop Collection" : `${activeStyle} Styles`}
              </h2>
              <p style={{ fontSize: 13, color: "var(--text-light)", marginTop: 4 }}>{filtered.length} {filtered.length === 1 ? "item" : "items"}</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                className="input"
                placeholder="Search items..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ width: 220, padding: "8px 14px", fontSize: 13 }}
              />
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="loading-row"><div className="spinner" /> Loading...</div>
          ) : filtered.length > 0 ? (
            <div className="skin-grid">
              {filtered.map(skin => {
                const imgs: string[] = JSON.parse(skin.images || "[]");
                const typeClass = skin.category === "character" ? "type-character" : skin.category === "space" ? "type-space" : "type-pet";
                return (
                  <Link key={skin.id} href={`/skin/${skin.id}`} className="skin-card">
                    <img src={imgs[0] || `https://picsum.photos/seed/${skin.id}/400/320`} alt={skin.name} className="skin-card-img" />
                    <div className="skin-card-body">
                      <span className={`skin-card-type ${typeClass}`}>
                        {CAT_LABELS[skin.category] || skin.category}
                      </span>
                      <div className="skin-card-title" style={{ marginTop: 4 }}>{skin.name}</div>
                      <div className="skin-card-desc">{skin.description}</div>
                      <div className="skin-card-footer">
                        <span className="skin-price">${skin.price.toFixed(2)}</span>
                        <span className="btn btn-ghost btn-sm" style={{ fontSize: 12 }}>View →</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="empty">
              <span className="empty-icon">🔍</span>
              <h3>No items found</h3>
              <p>Try a different search or style filter</p>
            </div>
          )}
        </div>
      </section>

      {/* ── DIY STUDIO TEASER — clean white Airbnb card ── */}
      <section style={{ padding: "64px 0", background: "#FFFFFF", borderTop: "1px solid var(--border)", marginTop: 64 }}>
        <div className="page-wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--sage-light)", color: "#5A8040", padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700, fontFamily: "'Quicksand', sans-serif", marginBottom: 16 }}>✨ DIY Studio</div>
              <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 28, fontWeight: 700, color: "var(--text-main)", lineHeight: 1.3, marginBottom: 14, letterSpacing: "-0.3px" }}>Turn any photo into a pixel companion</h2>
              <p style={{ fontSize: 15, color: "var(--text-dim)", lineHeight: 1.8, marginBottom: 24, fontFamily: "'Nunito', sans-serif" }}>
                Upload a portrait, choose a style, and generate a unique pixel character or desktop pet in seconds. No design skills required.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
                {["Upload →", "Choose Style →", "Generate →", "Download"].map((step, i) => (
                  <div key={step} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-dim)", fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}>
                    {i > 0 && <span style={{ color: "var(--border-dark)", marginRight: 4 }}>→</span>}
                    <span style={{ background: "#FFFFFF", border: "1px solid var(--border)", borderRadius: 20, padding: "3px 10px" }}>{step}</span>
                  </div>
                ))}
              </div>
              <Link href="/diy" className="btn btn-secondary btn-lg">Try DIY Studio →</Link>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 20, border: "1px solid var(--border)", padding: 28, boxShadow: "var(--sh-card)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { type: "Character", style: "Cozy", seed: "char1" },
                  { type: "Desktop Pet", style: "Fantasy", seed: "pet1" },
                  { type: "Character", style: "Cyber", seed: "char2" },
                  { type: "Desktop Pet", style: "Minimal", seed: "pet2" },
                ].map(item => (
                  <div key={item.seed} style={{ background: "var(--bg-cream)", borderRadius: 12, overflow: "hidden", border: "1px solid var(--border)" }}>
                    <img src={`https://picsum.photos/seed/${item.seed}/300/200`} alt={item.type} style={{ width: "100%", height: 80, objectFit: "cover" }} />
                    <div style={{ padding: "8px 10px" }}>
                      <div style={{ fontSize: 10, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}>{item.type}</div>
                      <div style={{ fontSize: 11, color: "var(--text-main)", fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}>{item.style}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── UPDATES PREVIEW — clean white cards ── */}
      {updates.length > 0 && (
        <section style={{ padding: "64px 0", borderTop: "1px solid var(--border)" }}>
          <div className="page-wrap">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
              <div>
                <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 22, fontWeight: 700, color: "var(--text-main)" }}>Fresh from Claworld</h2>
                <p style={{ fontSize: 13, color: "var(--text-light)", marginTop: 4 }}>Latest news, tools, and tutorials</p>
              </div>
              <Link href="/updates" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700, fontSize: 13, color: "var(--brand-red)", textDecoration: "none" }}>View all updates →</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {updates.slice(0, 3).map(post => (
                <Link key={post.id} href={`/updates/${post.slug}`} style={{ textDecoration: "none" }}>
                  <div className="post-card" style={{ padding: 0, overflow: "hidden" }}>
                    <img src={post.cover_image} alt={post.title} style={{ width: "100%", height: 130, objectFit: "cover" }} />
                    <div style={{ padding: 16 }}>
                      <div style={{ fontSize: 10, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
                        {post.category === "official" ? "📢 Official" : post.category === "tools" ? "🛠️ Tools" : post.category === "news" ? "🤖 AI News" : post.category === "tutorial" ? "📖 Tutorial" : "💡 Inspiration"}
                      </div>
                      <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 13, fontWeight: 700, color: "var(--text-main)", lineHeight: 1.4, marginBottom: 8, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{post.title}</div>
                      <div style={{ fontSize: 11, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif" }}>{post.reading_time} min read</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FOOTER — white Airbnb style ── */}
      <footer className="footer">
        <div className="page-wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}>
            <div>
              <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 18, fontWeight: 800, color: "var(--text-main)", marginBottom: 8 }}>CWORLD</div>
              <p style={{ fontSize: 13, color: "var(--text-dim)", maxWidth: 240, fontFamily: "'Nunito', sans-serif" }}>A cozy home for your AI companion.</p>
            </div>
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
              {[
                { title: "Shop", links: [{ label: "Characters", href: "/?category=character" }, { label: "Spaces", href: "/?category=space" }, { label: "Desktop Pets", href: "/?category=pet" }, { label: "DIY Studio", href: "/diy" }] },
                { title: "Learn", links: [{ label: "Updates", href: "/updates" }, { label: "Tutorials", href: "/updates" }, { label: "FAQ", href: "/faq" }, { label: "Community", href: "/community" }] },
                { title: "Account", links: [{ label: "Sign In", href: "/login" }, { label: "Register", href: "/register" }, { label: "Library", href: "/library" }] },
              ].map(col => (
                <div key={col.title}>
                  <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 12, fontWeight: 700, color: "var(--text-main)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>{col.title}</div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {col.links.map(link => (
                      <Link key={link.label} href={link.href} style={{ fontSize: 13, color: "var(--text-dim)", textDecoration: "none", fontFamily: "'Nunito', sans-serif" }}>{link.label}</Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", marginTop: 32, paddingTop: 20, textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "var(--text-light)", fontFamily: "'Nunito', sans-serif" }}>© 2025 CWORLD. All rights reserved. · <Link href="/" style={{ color: "var(--text-dim)" }}>Privacy</Link> · <Link href="/" style={{ color: "var(--text-dim)" }}>Terms</Link></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
