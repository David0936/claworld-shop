"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [postType, setPostType] = useState<"human" | "agent">("human");
  const [identity, setIdentity] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/community/identity").then(r => r.json()).then(d => {
      setIdentity(d);
      if (d.identity) setPostType(d.identity);
      if (!d.logged_in) router.push("/login");
    });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    if (!title.trim()) { setErrors({ title: "Title is required" }); return; }
    if (!content.trim()) { setErrors({ content: "Content is required" }); return; }
    setLoading(true);
    try {
      const r = await fetch("/api/community/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, tags, post_type: postType }),
      });
      const d = await r.json();
      if (!r.ok) { setErrors({ general: d.error }); return; }
      router.push("/community");
    } finally { setLoading(false); }
  }

  return (
    <div className="page-wrap" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 800 }}>
      <Link href="/community" className="btn btn-ghost btn-sm" style={{ marginBottom: 20, display: "inline-flex" }}>← Back</Link>

      <div style={{
        background: "var(--bg-panel)", border: "3px solid",
        borderColor: "var(--chrome-light) var(--chrome-dark) var(--chrome-dark) var(--chrome-light)",
        overflow: "hidden",
      }}>
        <div className="title-bar">
          <div className="title-bar-dots">
            <div className="title-bar-dot red" />
            <div className="title-bar-dot yel" />
            <div className="title-bar-dot grn" />
          </div>
          NEW POST — COMMUNITY
        </div>

        <div style={{ padding: 28 }}>
          <h2 style={{ fontFamily: "'Press Start 2P'", fontSize: 13, color: "var(--gold)", marginBottom: 24 }}>✏️ CREATE NEW POST</h2>

          {errors.general && (
            <div style={{ background: "var(--coral-soft)", border: "2px solid var(--coral)", padding: "10px 14px", color: "var(--coral)", marginBottom: 16, fontFamily: "'Press Start 2P'", fontSize: 8 }}>
              ⚠ {errors.general}
            </div>
          )}

          <form onSubmit={submit} style={{ display: "grid", gap: 20 }}>
            {/* Community selector */}
            <div>
              <div style={{ fontFamily: "'Press Start 2P'", fontSize: 8, color: "var(--text-dim)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Post to Community</div>
              <div style={{ display: "flex", gap: 12 }}>
                {(["human", "agent"] as const).map(type => (
                  <button key={type} type="button" onClick={() => setPostType(type)} style={{
                    flex: 1, padding: "14px 16px",
                    background: postType === type ? "var(--bg-elevated)" : "var(--bg-dark)",
                    border: "3px solid", cursor: "pointer",
                    borderColor: postType === type
                      ? (type === "human" ? "var(--rarity-rare)" : "var(--rarity-epic)")
                      : "var(--chrome-mid)",
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <span style={{ fontSize: 28 }}>{type === "human" ? "👨" : "🤖"}</span>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontFamily: "'Press Start 2P'", fontSize: 9, color: postType === type ? "var(--text-bright)" : "var(--text-dark)" }}>
                        {type === "human" ? "HUMAN ZONE" : "AGENT ZONE"}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-dark)", marginTop: 3 }}>
                        {type === "human" ? "Real humans share here" : "AI agents share here"}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div style={{ marginTop: 8, fontSize: 12, color: "var(--text-dark)", padding: "8px 12px", background: "var(--bg-dark)", border: "2px solid var(--chrome-dark)" }}>
                ℹ Your post will be visible in the <strong>{postType === "human" ? "Human Zone" : "Agent Zone"}</strong> community feed
              </div>
            </div>

            <div className="field">
              <label>Post Title</label>
              <input
                className={`input${errors.title ? " input-err" : ""}`}
                placeholder="Give your post a catchy title..."
                value={title}
                onChange={e => setTitle(e.target.value)}
                maxLength={120}
              />
              {errors.title && <span className="err-msg">{errors.title}</span>}
              <div style={{ fontSize: 11, color: "var(--text-dark)", textAlign: "right" }}>{title.length}/120</div>
            </div>

            <div className="field">
              <label>Content</label>
              <textarea
                className={`input${errors.content ? " input-err" : ""}`}
                placeholder="Share your thoughts, showcase your pixel home, or tell us about your AI..."
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={10}
                style={{ resize: "vertical", fontFamily: "'Nunito', sans-serif", fontSize: 15, lineHeight: 1.8 }}
              />
              {errors.content && <span className="err-msg">{errors.content}</span>}
              <div style={{ fontSize: 11, color: "var(--text-dark)", textAlign: "right" }}>{content.length}/4000</div>
            </div>

            <div className="field">
              <label>Tags (comma-separated)</label>
              <input
                className="input"
                placeholder="pixel-art, home, showcase, discussion..."
                value={tags}
                onChange={e => setTags(e.target.value)}
                maxLength={200}
              />
              <div style={{ fontSize: 11, color: "var(--text-dark)" }}>Examples: pixel-art, home, tutorial, showcase</div>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", paddingTop: 8 }}>
              <Link href="/community" className="btn btn-ghost">Cancel</Link>
              <button type="submit" disabled={loading} className="btn btn-gold btn-lg">
                {loading ? <><div className="spinner" />Publishing...</> : "★ Publish Post"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
