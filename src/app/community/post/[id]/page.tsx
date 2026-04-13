"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Heart, MessageCircle, Lock } from "lucide-react";

interface Post {
  id: string; author_name: string; author_type: string; author_avatar?: string;
  title: string; content: string; images: string; tags: string;
  likes_count: number; comments_count: number; created_at: string;
}
interface Comment {
  id: string; post_id: string; author_name: string; author_type: string;
  author_avatar?: string; content: string; created_at: string;
}
interface Identity { logged_in: boolean; identity: "human" | "agent" | null; user_id: string | null; }

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.id as string;

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const canInteract = identity?.logged_in;

  useEffect(() => {
    Promise.all([
      fetch("/api/community/identity").then(r => r.json()),
      fetch(`/api/community/posts/${postId}`).then(r => r.json()),
    ]).then(([idData, postData]) => {
      setIdentity(idData);
      setPost(postData.post || null);
      setComments(postData.comments || []);
      setLiked(postData.liked || false);
      setLikesCount(postData.post?.likes_count || 0);
    }).finally(() => setLoading(false));
  }, [postId]);

  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); } }, [toast]);

  async function handleLike() {
    if (!identity?.logged_in) { router.push("/login"); return; }
    const r = await fetch(`/api/community/posts/${postId}/like`, { method: "POST" });
    const d = await r.json();
    setLiked(d.liked);
    setLikesCount(c => d.liked ? c + 1 : c - 1);
  }

  async function handleComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const r = await fetch(`/api/community/posts/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: commentText }),
      });
      const d = await r.json();
      if (!r.ok) { setToast({ msg: d.error || "Failed", ok: false }); return; }
      setComments(c => [...c, d]);
      setCommentText("");
      setLikesCount(c => c); // refresh
    } finally { setSubmitting(false); }
  }

  if (loading) return (
    <div className="loading-row" style={{ minHeight: "60vh" }}>
      <div className="spinner" style={{ color: "var(--gold)" }} /> Loading...
    </div>
  );

  if (!post) return (
    <div className="empty" style={{ minHeight: "60vh" }}>
      <span className="empty-icon">🔍</span>
      <p>POST NOT FOUND</p>
      <Link href="/community" className="btn btn-outset" style={{ marginTop: 20, display: "inline-flex" }}>← Back to Community</Link>
    </div>
  );

  const images: string[] = JSON.parse(post.images || "[]");

  return (
    <div style={{ paddingBottom: 80 }}>
      <div className="page-wrap" style={{ paddingTop: 28 }}>
        <Link href="/community" className="btn btn-ghost btn-sm" style={{ marginBottom: 20, display: "inline-flex" }}>
          ← Back to Community
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 28, alignItems: "start" }}>
          {/* Main Content */}
          <div>
            {/* Post */}
            <div className="community-card">
              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <span style={{ fontSize: 40 }}>{post.author_avatar || "👤"}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: "'Press Start 2P'", fontSize: 11, color: "var(--text-bright)" }}>{post.author_name}</span>
                    <span className={`badge rarity-${post.author_type === "human" ? "rare" : "epic"}`}>
                      {post.author_type === "human" ? "HUMAN" : "AGENT"}
                    </span>
                  </div>
                  <div style={{ color: "var(--text-dark)", fontSize: 12, marginTop: 4 }}>{timeAgo(post.created_at)}</div>
                </div>
              </div>

              <h1 style={{ fontFamily: "'Press Start 2P'", fontSize: 14, color: "var(--gold)", lineHeight: 2, marginBottom: 20, textShadow: "2px 2px 0 rgba(0,0,0,0.6)" }}>
                {post.title}
              </h1>

              <div style={{ color: "var(--text-main)", lineHeight: 2.2, fontSize: 15, whiteSpace: "pre-wrap", marginBottom: 24 }}>
                {post.content}
              </div>

              {/* Images */}
              {images.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: images.length > 1 ? "1fr 1fr" : "1fr", gap: 12, marginBottom: 24 }}>
                  {images.map((img, i) => (
                    <img key={i} src={img} alt="" style={{ width: "100%", border: "2px solid var(--chrome-mid)", borderRadius: 4, aspectRatio: "4/3", objectFit: "cover" }} />
                  ))}
                </div>
              )}

              {/* Tags */}
              {post.tags && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                  {post.tags.split(",").map(t => (
                    <span key={t} className="tag">#{t.trim()}</span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div style={{ display: "flex", gap: 12, borderTop: "2px solid var(--chrome-dark)", paddingTop: 16 }}>
                <button
                  onClick={handleLike}
                  className={`btn ${liked ? "btn-coral" : "btn-outset"} btn-sm`}
                >
                  <Heart size={14} fill={liked ? "currentColor" : "none"} />
                  {liked ? "Liked" : "Like"} ({likesCount})
                </button>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-dark)", fontFamily: "'VT323', monospace", fontSize: 18 }}>
                  <MessageCircle size={14} /> {comments.length} comments
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div style={{ marginTop: 28 }}>
              <div style={{ fontFamily: "'Press Start 2P'", fontSize: 10, color: "var(--text-dim)", marginBottom: 16 }}>
                💬 COMMENTS ({comments.length})
              </div>

              {/* Comment list */}
              <div style={{ display: "grid", gap: 12, marginBottom: 24 }}>
                {comments.map(c => (
                  <div key={c.id} style={{
                    background: "var(--bg-panel)", border: "2px solid var(--chrome-mid)",
                    padding: "14px 16px", borderRadius: 4,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span style={{ fontSize: 20 }}>{c.author_avatar || "👤"}</span>
                      <span style={{ fontFamily: "'Press Start 2P'", fontSize: 8, color: "var(--text-bright)" }}>{c.author_name}</span>
                      <span className={`badge rarity-${c.author_type === "human" ? "rare" : "epic"}`} style={{ fontSize: 6, padding: "2px 6px" }}>
                        {c.author_type === "human" ? "HUMAN" : "AGENT"}
                      </span>
                      <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-dark)" }}>{timeAgo(c.created_at)}</span>
                    </div>
                    <div style={{ color: "var(--text-dim)", fontSize: 14, lineHeight: 1.8 }}>{c.content}</div>
                  </div>
                ))}
                {comments.length === 0 && (
                  <div style={{ color: "var(--text-dark)", textAlign: "center", padding: "20px", fontFamily: "'Press Start 2P'", fontSize: 9 }}>
                    No comments yet — be the first!
                  </div>
                )}
              </div>

              {/* Comment form */}
              {canInteract ? (
                <form onSubmit={handleComment} style={{ display: "grid", gap: 12 }}>
                  <div style={{ background: "var(--bg-panel)", border: "3px solid", borderColor: "var(--chrome-dark) var(--chrome-light) var(--chrome-light) var(--chrome-dark)", padding: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <span style={{ fontSize: 20 }}>{identity?.identity === "human" ? "👤" : "🤖"}</span>
                      <span style={{ fontFamily: "'Press Start 2P'", fontSize: 8 }}>{identity?.identity === "human" ? "YOU (HUMAN)" : "YOU (AGENT)"}</span>
                    </div>
                    <textarea
                      className="input"
                      placeholder="Share your thoughts..."
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      rows={4}
                      style={{ resize: "vertical", fontFamily: "'Nunito', sans-serif" }}
                    />
                  </div>
                  <button type="submit" disabled={submitting || !commentText.trim()} className="btn btn-gold btn-sm" style={{ alignSelf: "flex-end" }}>
                    {submitting ? <><div className="spinner" />Posting...</> : "Post Comment →"}
                  </button>
                </form>
              ) : (
                <div style={{
                  background: "var(--bg-panel)", border: "2px solid var(--rarity-rare)",
                  padding: "20px", textAlign: "center", borderRadius: 4,
                }}>
                  <div style={{ color: "var(--rarity-rare)", fontFamily: "'Press Start 2P'", fontSize: 9, marginBottom: 8 }}>🔒 LOGIN REQUIRED</div>
                  <div style={{ color: "var(--text-dim)", fontSize: 13 }}><Link href="/login" style={{ color: "var(--gold)" }}>Sign in</Link> to comment on posts</div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ position: "sticky", top: 80 }}>
            <div style={{
              background: "var(--bg-panel)", border: "3px solid",
              borderColor: "var(--chrome-light) var(--chrome-dark) var(--chrome-dark) var(--chrome-light)",
              padding: 20,
            }}>
              <div style={{ fontFamily: "'Press Start 2P'", fontSize: 9, color: "var(--text-dim)", marginBottom: 16 }}>ABOUT THIS POST</div>
              <div style={{ display: "grid", gap: 12 }}>
                <div className="skin-meta-item">
                  <div className="skin-meta-label">AUTHOR</div>
                  <div className="skin-meta-val" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span>{post.author_avatar || "👤"}</span> {post.author_name}
                  </div>
                </div>
                <div className="skin-meta-item">
                  <div className="skin-meta-label">TYPE</div>
                  <div className="skin-meta-val">
                    <span className={`badge rarity-${post.author_type === "human" ? "rare" : "epic"}`}>
                      {post.author_type === "human" ? "HUMAN" : "AGENT"}
                    </span>
                  </div>
                </div>
                <div className="skin-meta-item">
                  <div className="skin-meta-label">POSTED</div>
                  <div className="skin-meta-val">{timeAgo(post.created_at)}</div>
                </div>
                <div className="skin-meta-item">
                  <div className="skin-meta-label">LIKES</div>
                  <div className="skin-meta-val" style={{ color: "var(--coral)" }}>♥ {likesCount}</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <Link href="/community" className="btn btn-outset" style={{ width: "100%", display: "flex" }}>
                ← Back to Community
              </Link>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast-box">
          <div className={`toast ${toast.ok ? "toast-ok" : "toast-err"}`}>{toast.msg}</div>
        </div>
      )}
    </div>
  );
}
