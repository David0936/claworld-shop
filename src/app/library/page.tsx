"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";

interface Purchase { id: number; skin_id: string; created_at: string; }
interface Skin { id: string; name: string; description: string; rarity: string; price: number; images: string; category: string; }
interface Identity { logged_in: boolean; username: string | null; }

const TABS = [
  { key: "character", label: "My Characters" },
  { key: "space", label: "My Spaces" },
  { key: "pet", label: "My Pets" },
  { key: "diy", label: "My DIY Creations" },
];

function TypeBadge({ category }: { category: string }) {
  const map: Record<string, string> = { character: "Character", space: "Space", pet: "Pet" };
  return <span className={`skin-card-type type-${category}`}>{map[category] || category}</span>;
}

export default function LibraryPage() {
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [skins, setSkins] = useState<Skin[]>([]);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => {
      setIdentity(d);
      if (d.logged_in) {
        Promise.all([
          fetch("/api/purchases").then(r => r.json()),
          fetch("/api/products").then(r => r.json()),
        ]).then(([p, s]) => {
          setPurchases(p.purchases || []);
          setSkins(s.skins || []);
          setLoading(false);
        }).catch(() => setLoading(false));
      } else {
        setLoading(false);
      }
    }).catch(() => setLoading(false));
  }, []);

  const ownedIds = purchases.map(p => p.skin_id);
  const tabKey = TABS[activeTab].key;

  const filtered = skins.filter(s => {
    if (tabKey === "diy") return false; // DIY is a separate concept
    return ownedIds.includes(s.id) && (tabKey === "all" || s.category === tabKey);
  });

  if (!loading && !identity?.logged_in) {
    return (
      <div>
        <Nav />
        <div style={{ paddingTop: "var(--nav-h)" }}>
          <div className="empty" style={{ paddingTop: 120 }}>
            <span className="empty-icon">🔐</span>
            <h3>Sign in to view your library</h3>
            <p>Your collected items will appear here</p>
            <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center" }}>
              <Link href="/login" className="btn btn-ghost">Sign In</Link>
              <Link href="/register" className="btn btn-primary">Get Started</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Nav />
      <div className="page-bg" style={{ paddingTop: "var(--nav-h)" }}>
        <div className="page-wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 28, fontWeight: 800, color: "var(--charcoal)", marginBottom: 6 }}>
              My Library
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-soft)" }}>
              {identity?.logged_in ? `Welcome back, ${identity.username}!` : "Your collected items"}
            </p>
          </div>

          {/* Tabs */}
          <div className="lib-tabs">
            {TABS.map((tab, i) => (
              <button key={tab.key} className={`lib-tab${activeTab === i ? " active" : ""}`} onClick={() => setActiveTab(i)}>
                {tab.label}
                {i < 3 && (
                  <span style={{ marginLeft: 8, background: "var(--bg-cream)", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 700, color: "var(--text-soft)" }}>
                    {skins.filter(s => ownedIds.includes(s.id) && s.category === tab.key).length}
                  </span>
                )}
                {i === 3 && (
                  <span style={{ marginLeft: 8, background: "var(--bg-cream)", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 700, color: "var(--text-soft)" }}>0</span>
                )}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-row"><div className="spinner" /><span>Loading...</span></div>
          ) : tabKey === "diy" ? (
            <div className="empty">
              <span className="empty-icon">🎨</span>
              <h3>No DIY creations yet</h3>
              <p>Head to DIY Studio to generate your first pixel companion</p>
              <div style={{ marginTop: 20 }}>
                <Link href="/diy" className="btn btn-primary">Go to DIY Studio →</Link>
              </div>
            </div>
          ) : filtered.length > 0 ? (
            <div className="skin-grid">
              {filtered.map(skin => {
                const imgs: string[] = JSON.parse(skin.images || "[]");
                return (
                  <Link key={skin.id} href={`/skin/${skin.id}`} className="skin-card owned-card">
                    <img src={imgs[0] || `https://picsum.photos/seed/${skin.id}/400/320`} alt={skin.name} className="skin-card-img" />
                    <div className="skin-card-body">
                      <TypeBadge category={skin.category} />
                      <div className="skin-card-title" style={{ marginTop: 6 }}>{skin.name}</div>
                      <div className="skin-card-desc">{skin.description}</div>
                      <div className="skin-card-footer">
                        <span className="skin-price owned">✓ Collected</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="empty">
              <span className="empty-icon">📦</span>
              <h3>No items in this category</h3>
              <p>Explore the store to find {TABS[activeTab].label.toLowerCase().replace("my ", "")}</p>
              <div style={{ marginTop: 20 }}>
                <Link href="/" className="btn btn-primary">Browse Store →</Link>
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
