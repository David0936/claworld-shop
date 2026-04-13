"use client";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";

interface Skin {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  rarity: string;
  tags: string;
}

export default function HomePage() {
  const [skins, setSkins] = useState<Skin[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [rarity, setRarity] = useState("");
  const [sort, setSort] = useState("newest");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const fetchSkins = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category !== "All") params.set("category", category);
    if (rarity) params.set("rarity", rarity);
    params.set("sort", sort);
    fetch(`/api/skins?${params}`)
      .then((r) => r.json())
      .then((d) => setSkins(d.skins || []))
      .catch(() => showToast("Failed to load skins", "error"))
      .finally(() => setLoading(false));
  }, [search, category, rarity, sort]);

  useEffect(() => { fetchSkins(); }, [fetchSkins]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  function showToast(msg: string, type: "success" | "error") {
    setToast({ msg, type });
  }

  const categories = ["All", "Character", "Background", "Bundle"];

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="page-container">
          <h1>Your Agent.<br />Your Style.</h1>
          <p>
            Discover and collect unique pixel art skins for your AI agent.
            <br />Like Steam — but for digital agent assets.
          </p>
          <div className="hero-actions">
            <a href="#store" className="btn btn-primary btn-lg">Browse Store</a>
            <Link href="/register" className="btn btn-outline btn-lg">Create Account</Link>
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <div style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "20px 0", marginBottom: 40 }}>
        <div className="page-container" style={{ display: "flex", gap: 48, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "Skins Available", value: "8+" },
            { label: "Happy Collectors", value: "100+" },
            { label: "Categories", value: "4" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "var(--accent)" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Store */}
      <div id="store" className="page-container" style={{ paddingBottom: 80 }}>
        <div className="section-header">
          <h2 className="section-title">🎨 Skin Store</h2>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              className="input search-input"
              placeholder="Search skins..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select className="filter-select" value={rarity} onChange={(e) => setRarity(e.target.value)}>
            <option value="">All Rarities</option>
            <option value="common">Common</option>
            <option value="uncommon">Uncommon</option>
            <option value="rare">Rare</option>
            <option value="epic">Epic</option>
            <option value="legendary">Legendary</option>
          </select>
          <select className="filter-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="loading-overlay"><div className="spinner" /> Loading skins...</div>
        ) : skins.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <p>No skins found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="skin-grid">
            {skins.map((skin) => (
              <Link key={skin.id} href={`/skin/${skin.id}`}>
                <div className="skin-card">
                  <img
                    src={skin.image_url}
                    alt={skin.name}
                    className="skin-image"
                    style={{ background: "var(--surface-elevated)" }}
                  />
                  <div className="skin-body">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div className="skin-name">{skin.name}</div>
                      <span className={`badge rarity-${skin.rarity}`}>{skin.rarity}</span>
                    </div>
                    <p className="skin-desc">{skin.description}</p>
                    <div className="skin-footer">
                      <div>
                        <div className="skin-price">${skin.price.toFixed(2)}</div>
                        <div className="skin-category">{skin.category}</div>
                      </div>
                      <button className="btn btn-primary btn-sm">View →</button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>{toast.msg}</div>
        </div>
      )}
    </div>
  );
}
