"use client";
import { useState, useMemo } from 'react';
import { ProductCard, SectionHeader } from '@/components/shared';
import { mockProducts } from '@/lib/mock';

const CATEGORIES = ['All', 'Character', 'Space', 'Pet', 'Bundle'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'is_hot', label: '🔥 Hot' },
];

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = mockProducts.filter(p => p.status === 'published');

    if (activeCategory !== 'All') {
      list = list.filter(p => p.type.toLowerCase() === activeCategory.toLowerCase());
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.styleTags.some(t => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'price_asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price_desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'is_hot': list = [...list].sort((a, b) => (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0)); break;
      default: list = [...list].sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime()); break;
    }
    return list;
  }, [activeCategory, sortBy, search]);

  const featured = filtered.filter(p => p.isHot || p.isLimited).slice(0, 4);
  const rest = filtered.filter(p => !p.isHot && !p.isLimited || (featured.length === 0));

  return (
    <div className="marketplace-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-hero-generic">
          <h1>Marketplace</h1>
          <p>Discover AI-generated characters, spaces &amp; pets for your digital world.</p>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`filter-chip${activeCategory === cat ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <div className="filter-bar-right">
            <input
              type="search"
              className="filter-search"
              placeholder="Search assets..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Featured / Hot — show on "All" */}
        {activeCategory === 'All' && featured.length > 0 && (
          <section style={{ marginBottom: 48 }}>
            <SectionHeader title="Featured & Hot" href="" linkLabel="" />
            <div className="product-grid product-grid-4">
              {featured.map(p => (
                <ProductCard key={p.id} product={p} variant="featured" />
              ))}
            </div>
          </section>
        )}

        {/* All Results */}
        <section style={{ marginBottom: 80 }}>
          {activeCategory !== 'All' && (
            <SectionHeader
              title={`${activeCategory}s`}
              subtitle={`${filtered.length} result${filtered.length !== 1 ? 's' : ''}`}
            />
          )}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No assets found</h3>
              <p>Try a different category or search term.</p>
              <button className="btn btn-primary btn-sm" onClick={() => { setActiveCategory('All'); setSearch(''); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="product-grid product-grid-4">
              {(activeCategory === 'All' ? filtered.filter(p => !featured.find(f => f.id === p.id)) : filtered).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
