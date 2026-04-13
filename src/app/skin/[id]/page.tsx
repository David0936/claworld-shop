"use client";
import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, Download, ArrowLeft, Check } from "lucide-react";

interface Skin {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  rarity: string;
  creator: string;
  tags: string;
  download_url: string;
  file_size: number;
}

interface User { id: string; email: string; username: string; }

export default function SkinDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [skin, setSkin] = useState<Skin | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [owned, setOwned] = useState(false);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const skinId = params.id as string;

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [skinRes, meRes, purchasesRes] = await Promise.all([
      fetch(`/api/skins/${skinId}`),
      fetch("/api/auth/me"),
      fetch("/api/purchases"),
    ]);
    const skinData = await skinRes.json();
    const meData = await meRes.json();
    const purchasesData = await purchasesRes.json();
    setSkin(skinData.skin || null);
    setUser(meData.user || null);
    if (purchasesData.purchases) {
      setOwned(purchasesData.purchases.some((p: { skin_id: string }) => p.skin_id === skinId));
    }
    setLoading(false);
  }, [skinId]);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 3500); return () => clearTimeout(t); }
  }, [toast]);

  async function purchase() {
    if (!user) { router.push("/login"); return; }
    setPurchasing(true);
    try {
      const r = await fetch(`/api/purchases/${skinId}`, { method: "POST" });
      const d = await r.json();
      if (!r.ok) {
        setToast({ msg: d.error || "Purchase failed", type: "error" });
      } else {
        setOwned(true);
        setToast({ msg: "✅ " + d.message, type: "success" });
      }
    } finally {
      setPurchasing(false);
    }
  }

  function formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  if (loading) return <div className="loading-overlay" style={{ minHeight: "50vh" }}><div className="spinner" /> Loading...</div>;
  if (!skin) return <div className="empty" style={{ minHeight: "50vh" }}><div className="empty-icon">😕</div><p>Skin not found</p></div>;

  return (
    <div style={{ paddingBottom: 80 }}>
      <div className="page-container" style={{ paddingTop: 32 }}>
        <Link href="/" className="btn btn-ghost btn-sm" style={{ marginBottom: 20 }}>
          <ArrowLeft size={16} /> Back to Store
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 32, alignItems: "start" }}>
          {/* Left — Image */}
          <div>
            <div className="card" style={{ overflow: "hidden" }}>
              <img src={skin.image_url} alt={skin.name} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} />
            </div>
            {/* Tags */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
              {skin.tags.split(",").map((tag) => (
                <span key={tag} style={{ padding: "4px 12px", background: "var(--surface-elevated)", border: "1px solid var(--border)", borderRadius: 20, fontSize: 12, color: "var(--text-secondary)" }}>
                  #{tag.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Info & Purchase */}
          <div>
            <div className="card">
              <div className="card-body">
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <span className={`badge rarity-${skin.rarity}`}>{skin.rarity}</span>
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{skin.category}</span>
                </div>
                <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>{skin.name}</h1>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 24 }}>{skin.description}</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24, padding: "16px", background: "var(--surface-elevated)", borderRadius: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Creator</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{skin.creator}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>File Size</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{formatSize(skin.file_size)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Category</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{skin.category}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Rarity</div>
                    <div style={{ fontSize: 13, fontWeight: 600, textTransform: "capitalize" }}>{skin.rarity}</div>
                  </div>
                </div>

                {/* Price */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                    <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>Price</span>
                    <span style={{ fontSize: 36, fontWeight: 800, color: "var(--accent)" }}>${skin.price.toFixed(2)}</span>
                  </div>

                  {owned ? (
                    <a href={skin.download_url} className="btn btn-outline btn-lg" style={{ width: "100%" }} download>
                      <Download size={18} /> Download Skin
                    </a>
                  ) : (
                    <button
                      onClick={purchase}
                      disabled={purchasing}
                      className="btn btn-primary btn-lg"
                      style={{ width: "100%" }}
                    >
                      {purchasing ? (
                        <><span className="spinner" /> Processing...</>
                      ) : (
                        <><ShoppingCart size={18} /> Purchase for ${skin.price.toFixed(2)}</>
                      )}
                    </button>
                  )}

                  {owned && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center", marginTop: 12, color: "var(--positive)", fontSize: 13, fontWeight: 600 }}>
                      <Check size={16} /> Owned — Download available
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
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
