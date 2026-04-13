"use client";
import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";

const TYPES = [
  { key: "character", label: "Character", icon: "🤖", desc: "Pixel avatar for your agent" },
  { key: "pet", label: "Desktop Pet", icon: "🐾", desc: "Animated companion on screen" },
];

const STYLES = [
  { key: "cozy", label: "Cozy", icon: "🏡", desc: "Warm, soft, inviting" },
  { key: "minimal", label: "Minimal", icon: "⬜", desc: "Clean, simple, modern" },
  { key: "fantasy", label: "Fantasy", icon: "✨", desc: "Magical and whimsical" },
  { key: "retro", label: "Retro", icon: "📺", desc: "Classic pixel art style" },
  { key: "cyber", label: "Cyber", icon: "🌐", desc: "Futuristic and techy" },
];

export default function DIYPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = e => {
      setPreview(e.target?.result as string);
      setStep(2);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleGenerate = async () => {
    if (!preview || !selectedType || !selectedStyle) return;
    setGenerating(true);
    // Simulate generation (in production, call AI API)
    await new Promise(r => setTimeout(r, 2000));
    setGenerating(false);
    setStep(3);
  };

  const stepsDone = step > 1;
  const canGenerate = preview && selectedType && selectedStyle;

  return (
    <div>
      <Nav />
      <div className="diy-page" style={{ background: "var(--bg-page)" }}>
        <div className="page-wrap">
          {/* Header */}
          <div className="diy-header">
            <h1>DIY Studio</h1>
            <p>Turn your photo into a unique pixel companion in 3 simple steps</p>
          </div>

          {/* Stepper */}
          <div className="diy-stepper">
            {[
              { n: 1, label: "Upload Image" },
              { n: 2, label: "Choose Options" },
              { n: 3, label: "Generate & Download" },
            ].map((s, i) => (
              <div key={s.n} className="diy-step" style={{ display: "flex", alignItems: "center" }}>
                <div className={`diy-step-num-wrap${step === s.n ? " active" : step > s.n ? " done" : ""}`}>
                  {step > s.n ? "✓" : s.n}
                </div>
                <span className={`diy-step-label${step === s.n ? " active" : ""}`}>{s.label}</span>
                {i < 2 && <div className="diy-step-connector" />}
              </div>
            ))}
          </div>

          {/* ── Step 1: Upload ── */}
          {step === 1 && (
            <div style={{ maxWidth: 640, margin: "0 auto" }}>
              <div
                className={`upload-zone${dragging ? " style-dragging" : ""}`}
                onClick={() => fileRef.current?.click()}
                onDragOver={e => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <div className="upload-zone-icon">📷</div>
                <div className="upload-zone-text">Drop your image here</div>
                <div className="upload-zone-sub">or click to browse · JPG, PNG, WEBP supported</div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
                />
              </div>

              <div style={{ textAlign: "center", marginTop: 24, display: "flex", gap: 12, justifyContent: "center" }}>
                <button className="btn btn-ghost" onClick={() => fileRef.current?.click()}>Browse Files</button>
                <button className="btn btn-ghost" onClick={() => { setStep(2); setPreview("demo"); }}>Use Demo Image</button>
              </div>
            </div>
          )}

          {/* ── Step 2: Choose ── */}
          {step === 2 && (
            <div style={{ maxWidth: 720, margin: "0 auto" }}>
              {preview && (
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                  <img src={preview} alt="Preview" style={{ maxHeight: 200, borderRadius: "var(--r-lg)", border: "1px solid var(--border)", boxShadow: "var(--sh-card)" }} />
                  <button onClick={() => { setPreview(null); setStep(1); }} style={{ marginTop: 8, background: "none", border: "none", fontSize: 12, color: "var(--text-light)", cursor: "pointer" }}>
                    ← Change image
                  </button>
                </div>
              )}

              <div style={{ marginBottom: 28 }}>
                <h3 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16, fontWeight: 700, color: "var(--charcoal)", marginBottom: 16, textAlign: "center" }}>
                  What type of companion?
                </h3>
                <div className="chooser-grid">
                  {TYPES.map(t => (
                    <div key={t.key} className={`chooser-card${selectedType === t.key ? " selected" : ""}`} onClick={() => setSelectedType(t.key)}>
                      <div className="chooser-card-icon">{t.icon}</div>
                      <div className="chooser-card-label">{t.label}</div>
                      <div className="chooser-card-sub">{t.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 36 }}>
                <h3 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16, fontWeight: 700, color: "var(--charcoal)", marginBottom: 16, textAlign: "center" }}>
                  Pick a style
                </h3>
                <div className="chooser-grid">
                  {STYLES.map(s => (
                    <div key={s.key} className={`chooser-card${selectedStyle === s.key ? " selected" : ""}`} onClick={() => setSelectedStyle(s.key)}>
                      <div className="chooser-card-icon">{s.icon}</div>
                      <div className="chooser-card-label">{s.label}</div>
                      <div className="chooser-card-sub">{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button
                  className="btn-generate"
                  disabled={!canGenerate}
                  onClick={handleGenerate}
                >
                  {generating ? (
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="spinner" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "#fff" }} />
                      Generating...
                    </span>
                  ) : "Generate My Companion →"}
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Result ── */}
          {step === 3 && (
            <div style={{ maxWidth: 480, margin: "0 auto" }}>
              <div className="diy-result">
                <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
                <h3 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 20, fontWeight: 800, color: "var(--charcoal)", marginBottom: 8 }}>
                  Your companion is ready!
                </h3>
                <p style={{ fontSize: 14, color: "var(--text-soft)", marginBottom: 24 }}>
                  {selectedType === "character" ? "Your pixel character" : "Your desktop pet"} in {STYLES.find(s => s.key === selectedStyle)?.label} style
                </p>
                <img
                  src={preview || `https://picsum.photos/seed/diy-result/400/320`}
                  alt="Generated result"
                  className="diy-result-img"
                />
                <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
                  <button className="btn btn-secondary">
                    ⬇ Save to Library
                  </button>
                  <button className="btn btn-ghost" onClick={() => { setStep(1); setPreview(null); setSelectedType(""); setSelectedStyle(""); }}>
                    Create Another →
                  </button>
                </div>
                <p style={{ fontSize: 12, color: "var(--text-light)", marginTop: 20 }}>
                  Your creation has been saved. View it anytime in your Library.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="footer" style={{ marginTop: 0 }}>
        <div className="footer-inner">
          <div className="footer-bottom" style={{ borderTop: "none", paddingTop: 0 }}>
            <p>© 2025 CWORLD. A cozy home for your AI companion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
