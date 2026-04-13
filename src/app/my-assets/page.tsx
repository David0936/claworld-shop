"use client";
import { useState } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

const MOCK_USER_ASSETS = [
  {
    id: 'ua-001', assetType: 'purchase' as const, sourceType: 'product' as const,
    sourceId: 'prod-001', title: 'Cyber Samurai', coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
    status: 'ready' as const, downloadUrl: '/downloads/cyber-samurai.zip', createdAt: '2026-04-10', productType: 'character',
  },
  {
    id: 'ua-002', assetType: 'purchase' as const, sourceType: 'product' as const,
    sourceId: 'prod-002', title: 'Pixel Forest', coverImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80',
    status: 'ready' as const, downloadUrl: '/downloads/pixel-forest.zip', createdAt: '2026-04-08', productType: 'space',
  },
  {
    id: 'ua-003', assetType: 'generated' as const, sourceType: 'diy' as const,
    sourceId: 'gen-001', title: 'My Custom Fox', coverImage: 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=400&q=80',
    status: 'ready' as const, downloadUrl: '/downloads/my-fox.png', createdAt: '2026-04-13', productType: 'pet',
  },
];

const TABS = ['All', 'Purchased', 'Generated'];

export default function MyAssetsPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = MOCK_USER_ASSETS.filter(a => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Purchased') return a.assetType === 'purchase';
    if (activeTab === 'Generated') return a.assetType === 'generated';
    return true;
  });

  return (
    <div className="my-assets-page">
      <div className="container">
        <div className="page-hero-generic">
          <h1>My Assets</h1>
          <p>All your purchased and generated assets, ready to download.</p>
        </div>

        {/* Tabs */}
        <div className="assets-tabs">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`assets-tab${activeTab === tab ? ' active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              <span className="assets-tab-count">
                {tab === 'All' ? MOCK_USER_ASSETS.length :
                  tab === 'Purchased' ? MOCK_USER_ASSETS.filter(a => a.assetType === 'purchase').length :
                    MOCK_USER_ASSETS.filter(a => a.assetType === 'generated').length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No assets yet</h3>
            <p>Start by exploring the marketplace or creating your own with DIY Lab.</p>
            <Link href="/marketplace" className="btn btn-primary btn-sm">Browse Marketplace</Link>
          </div>
        ) : (
          <div className="assets-grid">
            {filtered.map(asset => (
              <div key={asset.id} className="asset-card">
                <div className="asset-card-img">
                  <img src={asset.coverImage} alt={asset.title} />
                  <div className="asset-card-badge">
                    {asset.assetType === 'generated' ? '✨ DIY' : '🛒 Purchased'}
                  </div>
                </div>
                <div className="asset-card-body">
                  <h3 className="asset-card-title">{asset.title}</h3>
                  <p className="asset-card-meta">
                    {asset.productType} · {new Date(asset.createdAt).toLocaleDateString()}
                  </p>
                  <div className="asset-card-actions">
                    <a href={asset.downloadUrl} className="btn btn-primary btn-sm" download>
                      ⬇ Download
                    </a>
                    <Link href={`/product/${asset.sourceId}`} className="btn btn-ghost btn-sm">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
