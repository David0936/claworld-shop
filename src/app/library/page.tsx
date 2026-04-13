"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Download, Package } from "lucide-react";

interface Purchase {
  id: string;
  skin_id: string;
  price_paid: number;
  purchased_at: string;
  name: string;
  image_url: string;
  rarity: string;
  category: string;
  download_url: string;
  file_size: number;
}

function formatSize(bytes: number): string {
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1048576).toFixed(1) + " MB";
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function LibraryPage() {
  const router = useRouter();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => { if (!d.user) router.push("/login"); })
      .catch(() => router.push("/login"));
    fetch("/api/purchases")
      .then((r) => r.json())
      .then((d) => setPurchases(d.purchases || []))
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); }
  }, [toast]);

  async function syncToLocal(purchase: Purchase) {
    try {
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: "local-sync",
          skin_id: purchase.skin_id,
          name: purchase.name,
          image_url: purchase.image_url,
          rarity: purchase.rarity,
          download_url: purchase.download_url,
        }),
      });
      const d = await res.json();
      setToast({ msg: d.message || "Skin synced!", type: "success" });
    } catch {
      setToast({ msg: "Sync failed", type: "error" });
    }
  }

  if (loading) return <div className="loading-overlay" style={{ minHeight: "50vh" }}><div className="spinner" /> Loading...</div>;

  return (
    <div className="page-container" style={{ paddingTop: 40, paddingBottom: 80 }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">📦 My Library</h2>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
            {purchases.length} skin{purchases.length !== 1 ? "s" : ""} owned
          </p>
        </div>
      </div>

      {purchases.length === 0 ? (
        <div className="empty">
          <div className="empty-icon"><Package size={64} style={{ opacity: 0.3 }} /></div>
          <p>No skins yet. Go to the store to buy some!</p>
          <Link href="/" className="btn btn-primary" style={{ marginTop: 20 }}>Browse Store →</Link>
        </div>
      ) : (
        <div className="owned-grid">
          {purchases.map((p) => (
            <div key={p.id} className="owned-card">
              <img src={p.image_url} alt={p.name} className="owned-thumb" />
              <div className="owned-info">
                <div className="owned-name">{p.name}</div>
                <div className="owned-meta">
                  <span className={`badge rarity-${p.rarity}`} style={{ marginRight: 6 }}>{p.rarity}</span>
                  {p.category} · {formatDate(p.purchased_at)} · {formatSize(p.file_size)}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <a href={p.download_url} download className="btn btn-outline btn-sm">
                    <Download size={13} /> Download
                  </a>
                  <button onClick={() => syncToLocal(p)} className="btn btn-ghost btn-sm">
                    🔄 Sync to Claworld
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>{toast.msg}</div>
        </div>
      )}
    </div>
  );
}
