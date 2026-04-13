import Link from 'next/link';
import type { Metadata } from 'next';
import { ProductCard, SectionHeader, UpdateCard } from '@/components/shared';
import { mockProducts, mockUpdates } from '@/lib/mock';

export const metadata: Metadata = {
  title: 'CWORLD — AI World Visual Assets Marketplace',
};

export default function HomePage() {
  const featuredProducts = mockProducts.filter(p => p.isHot);
  const newProducts = mockProducts.filter(p => p.isNew);
  const updates = mockUpdates.slice(0, 3);

  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="hero-eyebrow">✨ Spring Collection 2026</span>
          <h1 className="hero-title">Build Your<br />Dream World</h1>
          <p className="hero-subtitle">
            AI-generated characters, spaces &amp; pets —<br />
            ready to import into your Claworld dashboard.
          </p>
          <div className="hero-actions">
            <Link href="/marketplace" className="btn btn-hero-primary">
              Browse Marketplace
            </Link>
            <Link href="/diy" className="btn btn-hero-secondary">
              Try DIY Lab
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">500+</span>
              <span className="hero-stat-label">Assets</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">12K+</span>
              <span className="hero-stat-label">Creators</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">4.9★</span>
              <span className="hero-stat-label">Rating</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* ── Category Entry ── */}
        <section style={{ marginTop: 64 }}>
          <SectionHeader
            title="Explore by Category"
            subtitle="Find the perfect assets for your digital world"
            href="/marketplace"
            linkLabel="View All"
          />
          <div className="category-entry-grid">
            {[
              { href: '/spaces', label: 'Spaces', desc: 'Backgrounds & environments', img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80', count: 42 },
              { href: '/characters', label: 'Characters', desc: 'AI avatars & skins', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80', count: 38 },
              { href: '/pets', label: 'Pets', desc: 'Desktop companions', img: 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=600&q=80', count: 21 },
            ].map(cat => (
              <Link key={cat.href} href={cat.href} className="category-entry-card">
                <div className="category-entry-img">
                  <img src={cat.img} alt={cat.label} />
                  <div className="category-entry-img-overlay" />
                </div>
                <div className="category-entry-body">
                  <div>
                    <h3 className="category-entry-name">{cat.label}</h3>
                    <p className="category-entry-desc">{cat.desc}</p>
                  </div>
                  <span className="category-entry-count">{cat.count} assets →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Popular Products ── */}
        {featuredProducts.length > 0 && (
          <section style={{ marginTop: 64 }}>
            <SectionHeader
              title="🔥 Popular This Week"
              subtitle="Community favorites"
              href="/marketplace?sort=is_hot"
              linkLabel="See More"
            />
            <div className="product-grid product-grid-4">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ── New Arrivals ── */}
        {newProducts.length > 0 && (
          <section style={{ marginTop: 64 }}>
            <SectionHeader
              title="🆕 New Arrivals"
              subtitle="Fresh drops just dropped"
              href="/marketplace?sort=is_new"
              linkLabel="All New"
            />
            <div className="product-grid product-grid-4">
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ── DIY Entry ── */}
        <section style={{ marginTop: 64 }}>
          <div className="diy-promo">
            <div className="diy-promo-content">
              <span className="diy-promo-eyebrow">✨ DIY Lab</span>
              <h2 className="diy-promo-title">Create Your Own Character</h2>
              <p className="diy-promo-desc">
                Upload any photo. Get a unique AI-generated avatar or pet in seconds.
                Download and import directly into your Claworld dashboard.
              </p>
              <Link href="/diy" className="btn btn-hero-primary">
                Start Creating — Free
              </Link>
            </div>
            <div className="diy-promo-visual">
              <img
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=700&q=80"
                alt="DIY Lab"
              />
            </div>
          </div>
        </section>

        {/* ── Updates ── */}
        <section style={{ marginTop: 64, marginBottom: 80 }}>
          <SectionHeader title="Latest from Claworld" href="/updates" linkLabel="All Updates" />
          <div className="updates-home-grid">
            {updates.map(article => (
              <UpdateCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* ── Community CTA ── */}
        <section style={{ marginBottom: 80 }}>
          <div className="community-cta">
            <div className="community-cta-content">
              <h2 className="community-cta-title">Join Our Community</h2>
              <p className="community-cta-desc">
                Connect with 12,000+ creators, share your setups, get early access to new drops.
              </p>
            </div>
            <a href="https://feishu.cn" target="_blank" rel="noopener noreferrer"
              className="btn-community-cta">
              Join the Community →
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
