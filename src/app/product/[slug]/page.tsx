"use client";
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ProductCard } from '@/components/shared';
import { mockProducts } from '@/lib/mock';

const faqItems = [
  { q: 'What do I get after purchase?', a: 'You receive a download link and the asset is automatically saved to your Library. You can re-download anytime from any device.' },
  { q: 'Can I use this for commercial purposes?', a: 'Personal license assets are for non-commercial use only. For commercial licensing, please contact us at support@claworld.cc.' },
  { q: 'How do I import into Claworld Dashboard?', a: 'Download the asset, extract the zip, and import via the Claworld Desktop app → Assets → Import. Full guide in Updates.' },
  { q: 'What is the refund policy?', a: 'Digital assets are non-refundable once downloaded. Please preview all assets before purchase.' },
  { q: 'Does this work on mobile?', a: 'Claworld assets are designed for the Claworld Desktop dashboard. Mobile support coming in v2.1.' },
];

function FaqAccordion() {
  return (
    <div className="faq-list">
      {faqItems.map((item, i) => (
        <details key={i} className="faq-item">
          <summary className="faq-question">{item.q}</summary>
          <p className="faq-answer">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const product = mockProducts.find(p => p.slug === slug && p.status === 'published');

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Product Not Found</h1>
        <p style={{ color: 'var(--text-dim)', marginBottom: 24 }}>This product doesn&apos;t exist or has been removed.</p>
        <Link href="/marketplace" className="btn btn-primary btn-sm">Back to Marketplace</Link>
      </div>
    );
  }

  const related = mockProducts
    .filter(p => p.id !== product.id && p.type === product.type)
    .slice(0, 4);

  const allImages = [product.coverImage, ...product.galleryImages].filter(Boolean);

  return (
    <div className="product-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" style={{ padding: '20px 0 0' }}>
          <Link href="/marketplace" className="breadcrumb-link">Marketplace</Link>
          <span className="breadcrumb-sep">/</span>
          <Link href={`/${product.type}s`} className="breadcrumb-link">
            {product.type.charAt(0).toUpperCase() + product.type.slice(1)}s
          </Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        {/* Main Grid */}
        <div className="product-detail-grid">
          {/* Gallery */}
          <div>
            <div className="product-gallery">
              <img id="main-gallery-img" src={allImages[0]} alt={product.name} />
            </div>
            {allImages.length > 1 && (
              <div className="product-gallery-thumbs">
                {allImages.map((img, i) => (
                  <div
                    key={i}
                    className={`product-gallery-thumb${i === 0 ? ' active' : ''}`}
                    onClick={() => {
                      const el = document.getElementById('main-gallery-img') as HTMLImageElement | null;
                      if (el) el.src = img;
                    }}
                  >
                    <img src={img} alt="" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info Panel */}
          <div className="product-info">
            <div className="product-info-type">{product.type}</div>
            <h1 className="product-info-name">{product.name}</h1>
            <p className="product-info-desc">{product.fullDesc}</p>

            {/* Tags */}
            <div className="product-tags">
              {product.styleTags.map(tag => (
                <span key={tag} className="product-tag">{tag}</span>
              ))}
              {product.isNew && <span className="product-tag" style={{ background: 'rgba(52,152,219,0.12)', color: '#3498DB' }}>🆕 New</span>}
              {product.isHot && <span className="product-tag" style={{ background: 'rgba(255,56,92,0.12)', color: '#FF385C' }}>🔥 Hot</span>}
              {product.isLimited && <span className="product-tag" style={{ background: 'rgba(243,156,18,0.12)', color: '#F39C12' }}>✨ Limited</span>}
            </div>

            {/* Price */}
            <div className="product-price-box">
              <div className="product-price-label">
                {product.licenseType === 'personal' ? 'Personal License' : 'Enterprise License'}
              </div>
              <div className="product-price-row">
                <span className="product-price-main">${product.price}</span>
                {product.originalPrice && (
                  <span className="product-price-original">${product.originalPrice}</span>
                )}
                {product.originalPrice && (
                  <span className="product-price-save">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* License note */}
            <div className="product-license-note">
              <strong>Personal Use:</strong> {product.copyrightDesc}
            </div>

            {/* CTA */}
            <div className="product-cta-group">
              <Link href="/cart" className="btn-add-cart">🛒 Add to Cart</Link>
              <button
                className="btn-buy-now"
                onClick={async () => {
                  try {
                    const res = await fetch(`/api/purchases/${product.id}`, { method: 'POST' });
                    const data = await res.json();
                    if (res.ok) {
                      window.location.href = '/order/success';
                    } else {
                      alert(data.error || 'Purchase failed');
                    }
                  } catch {
                    alert('Something went wrong. Please try again.');
                  }
                }}
              >
                Buy Now — ${product.price}
              </button>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/my-assets" className="product-action-link">📁 View in My Assets</Link>
              <Link href="/faq" className="product-action-link">❓ FAQ</Link>
            </div>
          </div>
        </div>

        {/* Sections Below */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 40, marginBottom: 60 }}>
          <div>
            {product.includedContent && product.includedContent.length > 0 && (
              <div className="product-section">
                <h2 className="product-section-title">What&apos;s Included</h2>
                <div className="product-content-list">
                  {product.includedContent.map((item, i) => (
                    <div key={i} className="product-content-item">{item}</div>
                  ))}
                </div>
              </div>
            )}
            {product.usageDesc && (
              <div className="product-section">
                <h2 className="product-section-title">How to Use</h2>
                <p style={{ fontSize: 14, color: 'var(--text-soft)', lineHeight: 1.7 }}>{product.usageDesc}</p>
              </div>
            )}
            {product.compatibilityDesc && (
              <div className="product-section">
                <h2 className="product-section-title">Compatibility</h2>
                <p style={{ fontSize: 14, color: 'var(--text-soft)', lineHeight: 1.7 }}>{product.compatibilityDesc}</p>
              </div>
            )}
          </div>
          <div>
            <div className="product-section">
              <h2 className="product-section-title">FAQ</h2>
              <FaqAccordion />
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section style={{ marginBottom: 80 }}>
            <h2 className="section-header-title" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>
              More {product.type.charAt(0).toUpperCase() + product.type.slice(1)}s
            </h2>
            <div className="product-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
