import Link from 'next/link';

export default function AdminPage() {
  return (
    <div>
      <h1 className="admin-page-title">Dashboard</h1>
      <div className="admin-overview-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon">🛒</div>
          <div>
            <div className="admin-stat-num">—</div>
            <div className="admin-stat-label">Total Products</div>
            <div className="admin-stat-sub">Live from Supabase</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">🎯</div>
          <div>
            <div className="admin-stat-num">—</div>
            <div className="admin-stat-label">Active Heroes</div>
            <div className="admin-stat-sub">Live from Supabase</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">👥</div>
          <div>
            <div className="admin-stat-num">—</div>
            <div className="admin-stat-label">User Assets</div>
            <div className="admin-stat-sub">Live from Supabase</div>
          </div>
        </div>
      </div>

      <div className="admin-quick-links">
        <h2 className="admin-section-title">Quick Actions</h2>
        <div className="admin-quick-links-grid">
          <Link href="/admin/products" className="admin-quick-card">
            <span className="admin-quick-icon">🛒</span>
            <span className="admin-quick-label">Manage Products</span>
            <span className="admin-quick-desc">Add, edit, publish products</span>
          </Link>
          <Link href="/admin/hero" className="admin-quick-card">
            <span className="admin-quick-icon">🎯</span>
            <span className="admin-quick-label">Hero Config</span>
            <span className="admin-quick-desc">Update homepage hero section</span>
          </Link>
          <Link href="/" className="admin-quick-card">
            <span className="admin-quick-icon">↗</span>
            <span className="admin-quick-label">View Live Site</span>
            <span className="admin-quick-desc">Open shop in new tab</span>
          </Link>
        </div>
      </div>

      <style>{`
        .admin-page-title { font-family: var(--font-display); font-size: 28px; font-weight: 800; margin-bottom: 28px; }
        .admin-overview-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 40px; }
        .admin-stat-card { background: var(--bg-card); border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; padding: 24px; display: flex; align-items: center; gap: 16px; }
        .admin-stat-icon { font-size: 32px; }
        .admin-stat-num { font-family: var(--font-display); font-size: 28px; font-weight: 800; color: var(--text-main); }
        .admin-stat-label { font-size: 14px; font-weight: 700; color: var(--text-main); }
        .admin-stat-sub { font-size: 12px; color: var(--text-dim); }
        .admin-section-title { font-family: var(--font-display); font-size: 18px; font-weight: 700; margin-bottom: 16px; }
        .admin-quick-links-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .admin-quick-card { background: var(--bg-card); border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; padding: 24px; text-decoration: none; color: inherit; display: flex; flex-direction: column; gap: 6px; transition: box-shadow 0.2s, transform 0.2s; }
        .admin-quick-card:hover { box-shadow: var(--sh-hover); transform: translateY(-2px); }
        .admin-quick-icon { font-size: 28px; }
        .admin-quick-label { font-size: 15px; font-weight: 700; color: var(--text-main); }
        .admin-quick-desc { font-size: 13px; color: var(--text-dim); }
      `}</style>
    </div>
  );
}
