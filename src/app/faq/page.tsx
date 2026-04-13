"use client";
import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    cat: "General", icon: "🏠", items: [
      { q: "What is Claworld Shop?", a: "Claworld Shop is a digital lifestyle marketplace for AI companions. We offer pixel characters, themed room environments (Spaces), and desktop pets — plus a DIY Studio where you can generate your own pixel companions from any photo." },
      { q: "What's the difference between Characters, Spaces, and Desktop Pets?", a: "Characters are pixel avatars that define your AI agent's visual identity. Spaces are full room or environment themes for the agent's world. Desktop Pets are standalone animated companions that add a decorative presence to your screen." },
      { q: "Do I need an account to browse?", a: "No — you can browse the full catalog without signing in. You'll need an account to purchase items, access your Library, and use the DIY Studio." },
      { q: "Is Claworld Shop only for developers?", a: "Not at all. While developers and power users love the customization options, Claworld is designed for anyone who wants to personalize their AI companion — from designers to casual users." },
    ]
  },
  {
    cat: "Purchases & Library", icon: "📦", items: [
      { q: "Where can I find items I've purchased?", a: "All purchased items appear in your Library. Navigate there using the Library link in the top navigation. Items are organized by type: Characters, Spaces, Pets, and DIY Creations." },
      { q: "Can I download an item again after purchasing?", a: "Yes. Once purchased, items stay in your Library permanently. You can download them any number of times at no additional cost." },
      { q: "Is there a refund policy?", a: "As a digital goods marketplace, all purchases are final. Please review item previews carefully before purchasing. If you encounter a technical issue, contact support." },
      { q: "How do I apply a character or space to my agent?", a: "Download the item package from your Library. For characters: upload the sprite files to your Claworld Agent settings. For spaces: apply the background files in your agent dashboard or compatible pixel art tool." },
    ]
  },
  {
    cat: "DIY Studio", icon: "✨", items: [
      { q: "How does DIY Studio work?", a: "Upload any photo, choose whether you want a Character or Desktop Pet, pick a style (Cozy, Minimal, Fantasy, Retro, or Cyber), and click Generate. The system converts your photo into a pixel art companion in about 30 seconds." },
      { q: "What image formats are supported?", a: "JPG, PNG, and WebP — up to 10MB. A clear, front-facing photo works best for character generation." },
      { q: "Where do my DIY creations go?", a: "After generating, you can download your pixel companion directly. In a future update, DIY creations will also be saved to your Library under 'My DIY Creations'." },
      { q: "Can I regenerate with a different style?", a: "Yes — click 'Regenerate' to get a new version with the same input image and type. You can iterate until you're happy with the result." },
      { q: "Who owns the images I generate?", a: " creations are for personal use only. You may not redistribute or resell generated images. Commercial licensing is under review — contact us for enterprise use." },
    ]
  },
  {
    cat: "Updates & Content", icon: "📰", items: [
      { q: "What's the difference between Updates and Community?", a: "Updates is the official Claworld content center — product news, AI design tool recommendations, tutorials, and inspiration. Community is where users share their own creations and discuss ideas." },
      { q: "Who writes the Updates content?", a: "Updates content is created and curated by the Claworld editorial team. Some content may be AI-assisted, and will be marked accordingly." },
      { q: "How often is new content posted?", a: "We aim to publish new tutorials and tool recommendations weekly, with major product updates posted as they happen." },
    ]
  },
  {
    cat: "Technical", icon: "🛠️", items: [
      { q: "What formats are the downloadable files?", a: "Character packages include PNG sprites in 32px, 64px, and 128px sizes. Space packages include PNG renders and tileable textures. Pet packages include animated sprite sheets in GIF and PNG formats." },
      { q: "Is Claworld Shop mobile-friendly?", a: "The shop catalog and browsing experience work on mobile browsers. The agent customization features work best on desktop." },
      { q: "My download isn't starting. What should I do?", a: "Check that you're logged in and the item appears in your Library. If the download still fails, try a different browser. Contact support if the issue persists." },
    ]
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);
  const [activeCat, setActiveCat] = useState(0);

  return (
    <div style={{ paddingTop: "calc(var(--nav-h) + 48px)", paddingBottom: 80, background: "var(--bg-page)" }}>
      <div className="page-wrap" style={{ maxWidth: 820 }}>
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 13, fontWeight: 600, color: "var(--brand-red)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Help Center</div>
          <h1 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 36, fontWeight: 700, color: "var(--text-main)", marginBottom: 12, lineHeight: 1.2 }}>Frequently Asked Questions</h1>
          <p style={{ fontSize: 15, color: "var(--text-dim)", lineHeight: 1.7 }}>Can&apos;t find what you&apos;re looking for? <Link href="/community" style={{ color: "var(--brand-red)", fontWeight: 700 }}>Ask the community</Link> or contact support.</p>
        </div>

        {/* Category tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
          {FAQS.map((cat, i) => (
            <button key={cat.cat} onClick={() => { setActiveCat(i); setOpen(null); }} style={{
              padding: "8px 18px", borderRadius: 24, fontFamily: "'Quicksand', sans-serif", fontSize: 13, fontWeight: 700,
              border: "1.5px solid", cursor: "pointer", transition: "all 0.2s",
              background: activeCat === i ? "var(--text-main)" : "#FFFFFF",
              borderColor: activeCat === i ? "var(--text-main)" : "var(--border)",
              color: activeCat === i ? "#fff" : "var(--text-dim)",
            }}>
              <span style={{ marginRight: 6 }}>{cat.icon}</span>{cat.cat}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div style={{ display: "grid", gap: 8 }}>
          {FAQS[activeCat].items.map((item, i) => (
            <div key={i} style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", boxShadow: "var(--sh-card)" }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: "100%", padding: "18px 22px", background: "none", border: "none", cursor: "pointer",
                display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16,
                fontFamily: "'Quicksand', sans-serif", fontSize: 15, fontWeight: 700, color: "var(--text-main)", textAlign: "left",
              }}>
                <span style={{ flex: 1, lineHeight: 1.4 }}>{item.q}</span>
                <span style={{ color: "var(--brand-red)", fontSize: 22, flexShrink: 0, marginTop: -2, transition: "transform 0.25s", transform: open === i ? "rotate(45deg)" : "none", display: "inline-block", width: 20, textAlign: "center" }}>+</span>
              </button>
              {open === i && (
                <div style={{ padding: "0 22px 20px", fontSize: 14, color: "var(--text-dim)", lineHeight: 1.8, borderTop: "1px solid var(--border)", fontFamily: "'Nunito', sans-serif" }}>
                  <p style={{ paddingTop: 16 }}>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 56, background: "#FFFFFF", borderRadius: 20, border: "1px solid var(--border)", padding: "32px 36px", textAlign: "center", boxShadow: "var(--sh-card)" }}>
          <div style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-main)", marginBottom: 8 }}>Still have questions?</div>
          <p style={{ fontSize: 14, color: "var(--text-dim)", marginBottom: 20, fontFamily: "'Nunito', sans-serif" }}>Our community and support team are here to help.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/community" className="btn btn-primary">Ask the Community →</Link>
            <Link href="/updates" className="btn btn-ghost">Browse Tutorials</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
