"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Skin { id: string; name: string; description: string; rarity: string; price: number; images: string; category: string; tags: string; creator: string; created_at: string; }
interface Identity { logged_in: boolean; user_id: string | null; username: string | null; }

const CAT_MAP: Record<string, string> = { character: "Character", space: "Space", pet: "Desktop Pet" };
const CAT_LABEL: Record<string, string> = { character: "Characters", space: "Spaces", pet: "Desktop Pets" };

const USAGE_NOTES: Record<string, string[]> = {
  character: ["Download the character package as a ZIP file", "Includes PNG sprites in multiple sizes (32px, 64px, 128px)", "Compatible with Claworld Agent dashboard and pixel art tools", "For personal use only. Redistribution prohibited."],
  space: ["Download the space package as a ZIP file", "Includes full room renders and tileable textures", "Use as agent world background or desktop wallpaper", "For personal use only."],
  pet: ["Download the pet package as a ZIP file", "Includes animated sprite sheets (idle, walk, happy)", "Place in your desktop companion folder or use standalone", "For personal use only."],
};

const FAQ_DATA: Record<string, { q: string; a: string }[]> = {
  character: [
    { q: "How do I use a character skin?", a: "Download the character ZIP, extract it, and upload the sprites to your Claworld Agent settings or compatible pixel art dashboard." },
    { q: "Can I use it on multiple agents?", a: "Yes — once purchased, you can apply the character to any agent you manage." },
    { q: "Is it animated?", a: "Character packages include static sprites in multiple sizes. Animation support depends on your agent dashboard." },
  ],
  space: [
    { q: "How do I apply a space theme?", a: "Download the space ZIP and apply the files as your agent's background or world environment in the Claworld dashboard." },
    { q: "What's included in a space package?", a: "Full room renders, background textures, tileable patterns, and optional ambient sound files." },
    { q: "Can I use a space on mobile?", a: "Space packages are optimized for desktop and web dashboards. Mobile compatibility varies by platform." },
  ],
  pet: [
    { q: "How do I set up a desktop pet?", a: "Download the pet package, extract it, and place the sprite files in your desktop companion app's assets folder." },
    { q: "Is the pet animated?", a: "Yes — packages include sprite sheets with idle, walk, and happy animations in multiple sizes." },
    { q: "Does it run in the background?", a: "Desktop pet functionality depends on your companion app. The ZIP package provides the assets; the app must support pet display." },
  ],
};

export default function SkinDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [skin, setSkin] = useState<Skin | null>(null);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [owned, setOwned] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [related, setRelated] = useState<Skin[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => {
      setIdentity(d);
      if (d.logged_in) {
        fetch("/api/purchases").then(r => r.json()).then(p => {
          const ids = (p.purchases || []).map((pu: any) => pu.skin_id);
          setOwned(ids.includes(id));
        }).catch(() => {});
      }
    }).catch(() => {});
  }, [id]);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      fetch(`/api/products/${id}`).then(r => r.json()),
      fetch("/api/products").then(r => r.json()),
    ]).then(([detail, allData]) => {
      setSkin(detail.skin || null);
      const rel = (allData.skins || []).filter((s: Skin) => s.id !== id && s.category === (detail.skin?.category || "")).slice(0, 4);
      setRelated(rel);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handlePurchase = async () => {
    if (!identity?.logged_in) { window.location.href = "/login"; return; }
    setPurchasing(true);
    try {
      const res = await fetch(`/api/purchases/${id}`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setOwned(true);
        setToast({ msg: "✓ Added to your collection! Browse Library to download.", ok: true });
      } else {
        setToast({ msg: data.error || "Something went wrong", ok: false });
      }
    } catch {
      setToast({ msg: "Connection error, please try again", ok: false });
    }
    setPurchasing(false);
    setTimeout(() => setToast(null), 5000);
  };

  if (loading) return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 80px)", minHeight: "60vh" }}>
      <div className="loading-row"><div className="spinner" /> Loading...</div>
    </div>
  );

  if (!skin) return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 80px)", minHeight: "60vh" }}>
      <div className="empty">
        <span className="empty-icon">🔍</span>
        <h3>Item not found</h3>
        <p>This item may no longer be available.</p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 20, display: "inline-flex" }}>Browse Marketplace →</Link>
      </div>
    </div>
  );

  const imgs: string[] = JSON.parse(product.images || "[]");
  const tags: string[] = product.tags ? product.tags.split(",").filter(Boolean) : [];
  const usageNotes = USAGE_NOTES[product.category] || USAGE_NOTES.character;
  const faqs = FAQ_DATA[product.category] || FAQ_DATA.character;
  const typeClass = product.category === "character" ? "type-character" : product.category === "space" ? "type-space" : "type-pet";

  return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 40px)", paddingBottom: 80, background: "var(--bg-page)" }}>
      <div className="page-wrap">
        {/* Breadcrumb */}
        <div style={{ fontSize: 13, color: "var(--text-light)", marginBottom: 28, fontFamily: "'Quicksand', sans-serif" }}>
          <Link href="/" style={{ color: "var(--text-dim)" }}>Shop</Link>
          <span style={{ margin: "0 8px", color: "var(--border-dark)" }}>›</span>
          <Link href={`/?category=${product.category}`} style={{ color: "var(--text-dim)" }}>{CAT_LABEL[product.category]}</Link>
          <span style={{ margin: "0 8px", color: "var(--border-dark)" }}>›</span>
          <span style={{ color: "var(--text-main)" }}>{product.name}</span>
        </div>

        <div className="product-detail-grid" style={{ gridTemplateColumns: "1fr 380px" }}>
          {/* Left: Preview + Details */}
          <div>
            {/* Main image */}
            <div className="product-detail-preview">
              <img src={imgs[0] || `https://picsum.photos/seed/${product.id}/800/600`} alt={product.name}
                style={{ width: "100%", height: 400, objectFit: "cover" }} />
            </div>

            {/* Gallery thumbnails */}
            {imgs.length > 1 && (
              <div style={{ display: "flex", gap: 10, marginBottom: 32 }}>
                {imgs.slice(1, 4).map((img, i) => (
                  <div key={i} style={{ flex: 1, background: "#FFFFFF", borderRadius: 10, border: "1px solid var(--border)", overflow: "hidden" }}>
                    <img src={img} alt="" style={{ width: "100%", height: 100, objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            )}

            {/* About this item */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-main)", marginBottom: 16 }}>About This {CAT_MAP[product.category]}</h2>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-dim)", marginBottom: 20 }}>{product.description}</p>
              {tags.length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {tags.map(t => (
                    <span key={t} className="tag">#{t.trim()}</span>
                  ))}
                </div>
              )}
            </div>

            {/* How to use */}
            <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid var(--border)", padding: 24, marginBottom: 32, boxShadow: "var(--sh-card)" }}>
              <h3 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 15, fontWeight: 700, color: "var(--text-main)", marginBottom: 14 }}>How to Use</h3>
              <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 10 }}>
                {usageNotes.map((note, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "var(--text-dim)", lineHeight: 1.6 }}>
                    <span style={{ color: "var(--brand-red)", fontWeight: 700, flexShrink: 0 }}>·</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ — clean white Airbnb accordion */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-main)", marginBottom: 16 }}>FAQ</h2>
              <div style={{ display: "grid", gap: 8 }}>
                {faqs.map((item, i) => (
                  <div key={i} style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", boxShadow: "var(--sh-card)" }}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                      width: "100%", padding: "14px 18px", background: "none", border: "none", cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                      fontFamily: "'Quicksand', sans-serif", fontSize: 14, fontWeight: 700, color: "var(--text-main)", textAlign: "left",
                    }}>
                      <span>{item.q}</span>
                      <span style={{ color: "var(--brand-red)", fontSize: 18, transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "none", display: "inline-block", width: 20, textAlign: "center" }}>+</span>
                    </button>
                    {openFaq === i && (
                      <div style={{ padding: "0 18px 16px", fontSize: 13, color: "var(--text-dim)", lineHeight: 1.7, borderTop: "1px solid var(--border)" }}>
                        <p style={{ paddingTop: 12 }}>{item.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div>
                <h2 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-main)", marginBottom: 16 }}>More {CAT_LABEL[product.category]}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
                  {related.map(r => {
                    const ri: string[] = JSON.parse(r.images || "[]");
                    return (
                      <Link key={r.id} href={`/skin/${r.id}`} style={{ textDecoration: "none" }}>
                        <div className="product-card" style={{ borderRadius: 12 }}>
                          <img src={ri[0] || `https://picsum.photos/seed/${r.id}/300/200`} alt={r.name} className="product-card-img" style={{ height: 110 }} />
                          <div style={{ padding: "10px 12px" }}>
                            <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 12, fontWeight: 700, color: "var(--text-main)", marginBottom: 4, display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{r.name}</div>
                            <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 14, fontWeight: 700, color: "var(--text-main)" }}>${r.price.toFixed(2)}</div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Purchase Panel */}
          <div>
            <div style={{ position: "sticky", top: "calc(var(--nav-h) + 24px)", display: "grid", gap: 16 }}>
              {/* Main info card */}
              <div style={{ background: "#FFFFFF", borderRadius: 20, border: "1px solid var(--border)", padding: 24, boxShadow: "var(--sh-card)" }}>
                {/* Category + rarity */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <span className={`product-card-type ${typeClass}`}>{CAT_MAP[product.category]}</span>
                  <span style={{ background: "var(--bg-cream)", color: "var(--text-dim)", padding: "3px 10px", borderRadius: 14, fontSize: 11, fontWeight: 700, fontFamily: "'Quicksand', sans-serif", textTransform: "capitalize" }}>{product.rarity}</span>
                </div>

                <h1 className="product-info-title" style={{ fontSize: 22 }}>{product.name}</h1>

                <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 32, fontWeight: 700, color: "var(--text-main)", marginBottom: 20, letterSpacing: "-0.3px" }}>
                  {owned
                    ? <span style={{ color: "#5A8040", fontSize: 18 }}>✓ Collected</span>
                    : `$${product.price.toFixed(2)}`
                  }
                </div>

                {/* Meta */}
                <div style={{ display: "grid", gap: 10, marginBottom: 20, padding: "16px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
                  {[
                    { label: "Type", val: CAT_MAP[product.category] },
                    { label: "Rarity", val: product.rarity.charAt(0).toUpperCase() + product.rarity.slice(1) },
                    { label: "Creator", val: product.creator || "Claworld Team" },
                    { label: "Added", val: new Date(product.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" }) },
                  ].map(row => (
                    <div key={row.label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                      <span style={{ color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}>{row.label}</span>
                      <span style={{ color: "var(--text-main)", fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}>{row.val}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                {owned ? (
                  <div style={{ display: "grid", gap: 10 }}>
                    <div style={{ background: "var(--sage-light)", border: "1px solid var(--sage)", borderRadius: 12, padding: "12px 16px", textAlign: "center", fontSize: 13, fontWeight: 600, color: "#5A8040", fontFamily: "'Quicksand', sans-serif" }}>
                      ✓ This item is in your collection
                    </div>
                    <Link href="/library" className="btn btn-ghost" style={{ width: "100%", justifyContent: "center" }}>View in Library →</Link>
                    <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>Download Again</button>
                  </div>
                ) : (
                  <button
                    className="btn btn-primary btn-lg"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={handlePurchase}
                    disabled={purchasing}>
                    {purchasing
                      ? <><div className="spinner" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "#fff" }} /> Adding...</>
                      : "Add to Collection"
                    }
                  </button>
                )}

                {!identity?.logged_in && !owned && (
                  <p style={{ fontSize: 12, color: "var(--text-light)", textAlign: "center", marginTop: 10, fontFamily: "'Quicksand', sans-serif" }}>
                    <Link href="/login" style={{ color: "var(--brand-red)", fontWeight: 700 }}>Sign in</Link> to add to your collection
                  </p>
                )}
              </div>

              {/* What you get */}
              <div style={{ background: "#FFFFFF", borderRadius: 20, border: "1px solid var(--border)", padding: 20, boxShadow: "var(--sh-card)" }}>
                <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 13, fontWeight: 700, color: "var(--text-main)", marginBottom: 12 }}>What&apos;s included</div>
                {[
                  "High-resolution PNG files",
                  "Multiple size variants",
                  "Commercial use license",
                  "Instant digital download",
                ].map(item => (
                  <div key={item} style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--text-dim)", marginBottom: 8, fontFamily: "'Quicksand', sans-serif" }}>
                    <span style={{ color: "var(--sage)", fontWeight: 700 }}>✓</span> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-box">
          <div className={`toast ${toast.ok ? "toast-ok" : "toast-err"}`}>{toast.msg}</div>
        </div>
      )}
    </div>
  );
}
