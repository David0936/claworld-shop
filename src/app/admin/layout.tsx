import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
            <rect x="2" y="2" width="8" height="8" rx="2" fill="#FF385C"/>
            <rect x="12" y="2" width="8" height="8" rx="2" fill="#A8C4A0"/>
            <rect x="2" y="12" width="8" height="8" rx="2" fill="#9BB5C8"/>
            <rect x="12" y="12" width="8" height="8" rx="2" fill="#C4A882"/>
          </svg>
          <span>CWORLD Admin</span>
        </div>
        <nav className="admin-nav">
          <Link href="/admin" className="admin-nav-item">📊 Overview</Link>
          <Link href="/admin/products" className="admin-nav-item">🛒 Products</Link>
          <Link href="/admin/hero" className="admin-nav-item">🎯 Hero Config</Link>
          <Link href="/" className="admin-nav-item admin-nav-back">← Back to Shop</Link>
        </nav>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {children}
      </main>

      <style>{`
        .admin-layout { display: flex; min-height: calc(100vh - 64px); }
        .admin-sidebar { width: 220px; flex-shrink: 0; background: var(--text-main); padding: 24px 0; position: sticky; top: 64px; height: calc(100vh - 64px); overflow-y: auto; }
        .admin-sidebar-logo { display: flex; align-items: center; gap: 8px; padding: 0 20px 20px; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 12px; font-size: 14px; font-weight: 700; color: #fff; }
        .admin-nav { display: flex; flex-direction: column; gap: 2px; padding: 0 12px; }
        .admin-nav-item { padding: 10px 12px; border-radius: 8px; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.7); text-decoration: none; transition: all 0.15s; }
        .admin-nav-item:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .admin-nav-back { margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.4); }
        .admin-main { flex: 1; padding: 32px; overflow-y: auto; }
      `}</style>
    </div>
  );
}
