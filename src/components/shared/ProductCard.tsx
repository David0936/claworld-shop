import Link from 'next/link';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  href?: string;
  variant?: 'default' | 'featured' | 'compact';
}

const rarityColor: Record<string, string> = {
  legendary: '#FF385C',
  epic: '#9B59B6',
  rare: '#3498DB',
  uncommon: '#2ECC71',
  common: '#95A5A6',
};

export default function ProductCard({ product, href, variant = 'default' }: ProductCardProps) {
  const linkHref = href ?? `/product/${product.slug}`;

  if (variant === 'compact') {
    return (
      <Link href={linkHref} className="product-card-compact">
        <div className="product-card-compact-img">
          <img src={product.coverImage} alt={product.name} />
        </div>
        <div className="product-card-compact-info">
          <span className="product-card-name">{product.name}</span>
          <span className="product-card-price">${product.price}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={linkHref} className={`product-card${variant === 'featured' ? ' product-card-featured' : ''}`}>
      <div className="product-card-img">
        <img src={product.coverImage} alt={product.name} />
        <div className="product-card-overlay">
          <span className="product-card-cta">View Details →</span>
        </div>
        {product.isNew && <span className="product-card-badge badge-new">New</span>}
        {product.isHot && <span className="product-card-badge badge-hot">🔥 Hot</span>}
        {product.isLimited && <span className="product-card-badge badge-limited">Limited</span>}
      </div>
      <div className="product-card-body">
        <div className="product-card-meta">
          <span
            className="product-card-rarity"
            style={{ color: rarityColor[product.rarity ?? 'common'] }}
          >
            {product.rarity ?? product.type}
          </span>
          <span className="product-card-type">{product.type}</span>
        </div>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.shortDesc}</p>
        <div className="product-card-footer">
          <div className="product-card-price-group">
            <span className="product-card-price">${product.price}</span>
            {product.originalPrice && (
              <span className="product-card-original">${product.originalPrice}</span>
            )}
          </div>
          <div className="product-card-tags">
            {product.styleTags.slice(0, 2).map(tag => (
              <span key={tag} className="product-card-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
