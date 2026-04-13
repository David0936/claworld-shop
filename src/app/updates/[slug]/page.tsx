"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Update { id: string; slug: string; title: string; summary: string; content: string; cover_image: string; category: string; source: string; reading_time: number; tags: string; featured: number; published_at: string; generated_by_ai: number; reviewed_by_human: number; }

const CAT_LABELS: Record<string, string> = { official: "📢 Official", tools: "🛠️ Tools", news: "🤖 AI Design News", tutorial: "📖 Tutorial", inspiration: "💡 Inspiration" };

function timeAgo(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function UpdateDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [data, setData] = useState<{ post: Update; related: Update[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/updates/${slug}`)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loading-row" style={{ paddingTop: 120 }}><div className="spinner" style={{ color: "var(--terracotta)" }} /> Loading...</div>;

  if (!data?.post) return (
    <div className="empty" style={{ paddingTop: 120 }}>
      <span className="empty-icon">🔍</span>
      <h3>Article not found</h3>
      <Link href="/updates" className="btn btn-primary" style={{ marginTop: 20, display: "inline-flex" }}>← Back to Updates</Link>
    </div>
  );

  const { post, related } = data;
  const tags: string[] = post.tags ? post.tags.split(",").filter(Boolean) : [];

  return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 48px)", paddingBottom: 80 }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 24px" }}>
        {/* Back */}
        <Link href="/updates" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--muted-brown)", fontSize: 13, fontFamily: "'Quicksand', sans-serif", fontWeight: 600, marginBottom: 32, textDecoration: "none" }}>
          ← Back to Updates
        </Link>

        {/* Cover */}
        <img src={post.cover_image} alt={post.title} style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 16, marginBottom: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }} />

        {/* Meta */}
        <div style={{ marginBottom: 20 }}>
          <span style={{ background: "rgba(192,120,80,0.1)", color: "#C07850", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700, fontFamily: "'Quicksand', sans-serif" }}>
            {CAT_LABELS[post.category] || post.category}
          </span>
        </div>

        <h1 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 32, fontWeight: 800, color: "var(--charcoal)", lineHeight: 1.3, marginBottom: 16 }}>{post.title}</h1>

        <div style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 24, borderBottom: "1.5px solid var(--border)", marginBottom: 32, flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, color: "var(--muted-brown)", fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}>{post.source}</span>
          <span style={{ color: "var(--border)", fontSize: 13 }}>·</span>
          <span style={{ fontSize: 13, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif" }}>{timeAgo(post.published_at)}</span>
          <span style={{ color: "var(--border)", fontSize: 13 }}>·</span>
          <span style={{ fontSize: 13, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif" }}>{post.reading_time} min read</span>
          {post.generated_by_ai === 1 && (
            <>
              <span style={{ color: "var(--border)", fontSize: 13 }}>·</span>
              <span style={{ fontSize: 11, color: "#9BB5C8", fontFamily: "'Quicksand', sans-serif", fontWeight: 700, background: "rgba(155,181,200,0.15)", padding: "2px 8px", borderRadius: 20 }}>🤖 AI Generated</span>
            </>
          )}
          {post.reviewed_by_human === 1 && (
            <span style={{ fontSize: 11, color: "#A8C4A0", fontFamily: "'Quicksand', sans-serif", fontWeight: 700, background: "rgba(168,196,160,0.15)", padding: "2px 8px", borderRadius: 20 }}>✓ Human Reviewed</span>
          )}
        </div>

        {/* Body */}
        <div style={{ fontSize: 15, lineHeight: 1.85, color: "var(--charcoal)", fontFamily: "'Nunito', sans-serif" }}
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br>").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/^## (.+)$/gm, "<h2 style='font-family:Quicksand,sans-serif;font-size:20px;font-weight:800;color:var(--charcoal);margin:32px 0 12px'>$1</h2>").replace(/^---$/gm, "<hr style='border:none;border-top:1.5px solid var(--border);margin:32px 0' />").replace(/^\| (.+) \|$/gm, (m) => `<div style='font-size:13px;font-family:Quicksand,sans-serif;color:var(--muted-brown);padding:4px 0'>${m}</div>`) }}
        />

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 40, paddingTop: 24, borderTop: "1.5px solid var(--border)" }}>
            {tags.map(t => (
              <span key={t} style={{ background: "var(--bg-warm)", border: "1px solid var(--border)", color: "var(--muted-brown)", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}>#{t.trim()}</span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{ background: "linear-gradient(135deg, var(--bg-cream) 0%, var(--bg-warm) 100%)", borderRadius: 16, border: "1.5px solid var(--border)", padding: "28px 32px", marginTop: 48, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16, fontWeight: 700, color: "var(--charcoal)", marginBottom: 4 }}>Ready to personalize your agent?</div>
            <div style={{ fontSize: 13, color: "var(--muted-brown)" }}>Explore characters, spaces, and desktop pets in the shop.</div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/" className="btn btn-primary">Explore Shop</Link>
            <Link href="/diy" className="btn btn-ghost">Try DIY Studio</Link>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--charcoal)", marginBottom: 20 }}>More from Updates</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {related.map(r => (
                <Link key={r.id} href={`/updates/${r.slug}`} style={{ textDecoration: "none" }}>
                  <div style={{ background: "var(--bg-card)", borderRadius: 12, border: "1.5px solid var(--border)", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", transition: "all 0.2s", cursor: "pointer" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; }}>
                    <img src={r.cover_image} alt={r.title} style={{ width: "100%", height: 130, objectFit: "cover" }} />
                    <div style={{ padding: 14 }}>
                      <div style={{ fontSize: 11, color: "var(--text-light)", fontFamily: "'Quicksand', sans-serif", marginBottom: 6 }}>{timeAgo(r.published_at)} · {r.reading_time} min</div>
                      <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 13, fontWeight: 700, color: "var(--charcoal)", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{r.title}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
