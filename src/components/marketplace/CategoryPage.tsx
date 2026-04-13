"use client";
import { useState, useMemo } from 'react';
import { ProductCard } from '@/components/shared';
import { mockProducts } from '@/lib/mock';

const categoryBgImages: Record<string, string> = {
  space: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80',
  character: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
  pet: 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=1600&q=80',
};

interface CategoryPageProps {
  type: string;
  title: string;
  subtitle: string;
}

export default function CategoryPage({ type, title, subtitle }: CategoryPageProps) {
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');

  const products = useMemo(() => {
    let list = mockProducts.filter(p => p.type === type && p.status === 'published');
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.styleTags.some(t => t.toLowerCase().includes(q))
      );
    }
    switch (sortBy) {
      case 'price_asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc': return [...list].sort((a, b) => b.price - a.price);
      case 'is_hot': return [...list].sort((a, b) => (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0));
      default: return [...list].sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());
    }
  }, [type, sortBy, search]);

  const bgImg = categoryBgImages[type] ?? 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80';

  return (
    <div className="category-page">
      <div className="container">
        {/* Category Hero Banner */}
        <div className="category-hero" style={{ marginTop: 32 }}>
          <div className="category-hero-bg" style={{ backgroundImage: `url(${bgImg})` }} />
          <div className="category-hero-content">
            <h1 className="category-hero-title">{title}</h1>
            <p className="category-hero-subtitle">{subtitle}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: 'var(--text-dim)', marginRight: 4 }}>
              {products.length} asset{products.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="filter-bar-right">
            <input
              type="search"
              className="filter-search"
              placeholder={`Search ${title.toLowerCase()}...`}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="is_hot">🔥 Hot</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No {title} found</h3>
            <p>Try a different search term.</p>
            <button className="btn btn-primary btn-sm" onClick={() => setSearch('')}>
              Clear Search
            </button>
          </div>
        ) : (
          <div className="product-grid" style={{ marginBottom: 80 }}>
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
