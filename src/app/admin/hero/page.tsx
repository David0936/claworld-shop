"use client";
import { useState, useEffect } from 'react';
import { listHeroes, updateHero, createHero } from '@/lib/supabase';
import type { DbHero } from '@/lib/supabase';

export default function AdminHeroPage() {
  const [heroes, setHeroes] = useState<DbHero[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<DbHero, 'id' | 'created_at' | 'updated_at'>>({
    title: '', subtitle: '', background_image: '', target_link: '',
    cta_primary: '', cta_secondary: '', secondary_link: '',
    status: 'inactive', sort_order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await listHeroes();
      setHeroes(data);
    } catch (e: any) {
      setError(e.message ?? 'Failed to load heroes. Is the table created?');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function startEdit(h: DbHero) {
    setEditingId(h.id);
    setForm({
      title: h.title ?? '',
      subtitle: h.subtitle ?? '',
      background_image: h.background_image ?? '',
      target_link: h.target_link ?? '',
      cta_primary: h.cta_primary ?? '',
      cta_secondary: h.cta_secondary ?? '',
      secondary_link: h.secondary_link ?? '',
      status: h.status ?? 'inactive',
      sort_order: h.sort_order ?? 0,
    });
    setMsg(null);
  }

  function startNew() {
    setEditingId(null);
    setForm({ title: '', subtitle: '', background_image: '', target_link: '', cta_primary: '', cta_secondary: '', secondary_link: '', status: 'inactive', sort_order: 0 });
    setMsg(null);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      if (editingId) {
        await updateHero(editingId, form);
        setMsg('✅ Hero updated!');
      } else {
        await createHero(form);
        setMsg('✅ Hero created!');
      }
      setEditingId(null);
      load();
    } catch (err: any) {
      setMsg(`❌ Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  function update(key: string, value: any) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Hero Config</h1>
          <p className="admin-page-sub">Manage the homepage hero banner</p>
        </div>
        <button className="btn btn-primary" onClick={startNew}>+ New Hero</button>
      </div>

      {error && (
        <div className="admin-error">
          <p>⚠️ {error}</p>
          <p style={{ fontSize: 13, marginTop: 4 }}>Make sure the <code>hero_configs</code> table exists in Supabase (run the SQL first).</p>
          <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={load}>🔄 Retry</button>
        </div>
      )}

      {loading && !error && (
        <div className="admin-loading">
          <div className="admin-spinner" />
          <span>Loading heroes...</span>
        </div>
      )}

      {/* Hero list */}
      {!loading && !error && heroes.length === 0 && !editingId && (
        <div className="admin-empty">
          <p>🎯 No hero configs yet.</p>
          <button className="btn btn-primary btn-sm" onClick={startNew}>+ Add First Hero</button>
        </div>
      )}

      {!loading && !error && heroes.length > 0 && (
        <div className="hero-admin-list">
          {heroes.map(h => (
            <div key={h.id} className={`hero-admin-card${h.status === 'active' ? ' active' : ''}`}>
              {h.background_image && (
                <div className="hero-admin-preview" style={{ backgroundImage: `url(${h.background_image})` }} />
              )}
              <div className="hero-admin-info">
                <div className="hero-admin-header">
                  <span className={`admin-status-badge status-${h.status}`}>{h.status}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>Sort: {h.sort_order}</span>
                </div>
                <h3 className="hero-admin-title">{h.title || '(No title)'}</h3>
                <p className="hero-admin-sub">{h.subtitle || '(No subtitle)'}</p>
                <div className="hero-admin-ctas">
                  {h.cta_primary && <span className="hero-admin-cta-primary">{h.cta_primary}</span>}
                  {h.cta_secondary && <span className="hero-admin-cta-secondary">{h.cta_secondary}</span>}
                </div>
                <div className="hero-admin-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => startEdit(h)}>✏️ Edit</button>
                  {h.target_link && (
                    <a href={h.target_link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">🔗 {h.target_link}</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit/Create Form */}
      {(editingId !== undefined) && (
        <div className="admin-form-panel">
          <div className="admin-form-panel-header">
            <h2>{editingId ? 'Edit Hero' : 'New Hero'}</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
          </div>

          {/* Live Preview */}
          <div className="hero-live-preview">
            <div className="hero-preview-bg" style={{ backgroundImage: form.background_image ? `url(${form.background_image})` : undefined }}>
              <div className="hero-preview-overlay" />
              <div className="hero-preview-content">
                <span className="hero-preview-title">{form.title || 'Hero Title'}</span>
                <span className="hero-preview-sub">{form.subtitle || 'Hero subtitle goes here'}</span>
                {form.cta_primary && <span className="hero-preview-btn-primary">{form.cta_primary}</span>}
              </div>
            </div>
          </div>

          <form className="admin-form" onSubmit={handleSave}>
            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>Title</label>
                <input value={form.title ?? ''} onChange={e => update('title', e.target.value)} placeholder="Build Your Dream World" />
              </div>
              <div className="admin-form-group">
                <label>Subtitle</label>
                <input value={form.subtitle ?? ''} onChange={e => update('subtitle', e.target.value)} placeholder="AI-generated characters..." />
              </div>
              <div className="admin-form-group" style={{ gridColumn: '1/-1' }}>
                <label>Background Image URL</label>
                <input value={form.background_image ?? ''} onChange={e => update('background_image', e.target.value)} placeholder="https://images.unsplash.com/..." />
              </div>
              <div className="admin-form-group">
                <label>Primary CTA Label</label>
                <input value={form.cta_primary ?? ''} onChange={e => update('cta_primary', e.target.value)} placeholder="Browse Marketplace" />
              </div>
              <div className="admin-form-group">
                <label>Primary CTA Link</label>
                <input value={form.target_link ?? ''} onChange={e => update('target_link', e.target.value)} placeholder="/marketplace" />
              </div>
              <div className="admin-form-group">
                <label>Secondary CTA Label</label>
                <input value={form.cta_secondary ?? ''} onChange={e => update('cta_secondary', e.target.value)} placeholder="Try DIY Lab" />
              </div>
              <div className="admin-form-group">
                <label>Secondary CTA Link</label>
                <input value={form.secondary_link ?? ''} onChange={e => update('secondary_link', e.target.value)} placeholder="/diy" />
              </div>
              <div className="admin-form-group">
                <label>Status</label>
                <select value={form.status} onChange={e => update('status', e.target.value)}>
                  <option value="active">Active — shows on homepage</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order ?? 0} onChange={e => update('sort_order', parseInt(e.target.value))} />
              </div>
            </div>

            {msg && <div className="admin-save-msg">{msg}</div>}

            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Update Hero' : 'Create Hero'}
              </button>
            </div>
          </form>
        </div>
      )}

      <style>{`
        .admin-page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
        .admin-page-title { font-family: var(--font-display); font-size: 28px; font-weight: 800; margin-bottom: 4px; }
        .admin-page-sub { font-size: 14px; color: var(--text-dim); }
        .admin-error { background: #FEF2F2; border: 1px solid #FECACA; border-radius: 12px; padding: 20px; color: #991B1B; margin-bottom: 20px; }
        .admin-loading { display: flex; align-items: center; gap: 12px; padding: 60px; color: var(--text-dim); }
        .admin-spinner { width: 24px; height: 24px; border: 3px solid var(--bg-cream); border-top-color: var(--brand-red); border-radius: 50%; animation: spin 0.7s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .admin-empty { text-align: center; padding: 80px; color: var(--text-dim); }
        .hero-admin-list { display: flex; flex-direction: column; gap: 16px; margin-bottom: 32px; }
        .hero-admin-card { display: flex; gap: 0; background: var(--bg-card); border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; overflow: hidden; }
        .hero-admin-card.active { border-color: var(--brand-red); }
        .hero-admin-preview { width: 200px; flex-shrink: 0; background-size: cover; background-position: center; min-height: 120px; }
        .hero-admin-info { padding: 16px; flex: 1; }
        .hero-admin-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
        .admin-status-badge { font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
        .status-active { background: rgba(46,204,113,0.15); color: #27AE60; }
        .status-inactive { background: rgba(0,0,0,0.06); color: var(--text-dim); }
        .hero-admin-title { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
        .hero-admin-sub { font-size: 13px; color: var(--text-dim); margin-bottom: 10px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .hero-admin-ctas { display: flex; gap: 8px; margin-bottom: 10px; }
        .hero-admin-cta-primary { font-size: 12px; padding: 4px 10px; background: var(--brand-red); color: #fff; border-radius: 20px; font-weight: 600; }
        .hero-admin-cta-secondary { font-size: 12px; padding: 4px 10px; background: rgba(255,255,255,0.15); color: #fff; border-radius: 20px; font-weight: 600; border: 1px solid rgba(255,255,255,0.3); }
        .hero-admin-actions { display: flex; gap: 6px; }
        /* Form panel */
        .admin-form-panel { background: var(--bg-card); border-radius: 20px; border: 1px solid rgba(0,0,0,0.06); overflow: hidden; margin-top: 24px; }
        .admin-form-panel-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .admin-form-panel-header h2 { font-size: 18px; font-weight: 700; }
        .hero-live-preview { height: 200px; overflow: hidden; position: relative; }
        .hero-preview-bg { height: 100%; background-size: cover; background-position: center; display: flex; align-items: center; justify-content: center; background-color: #111; }
        .hero-preview-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%); }
        .hero-preview-content { position: relative; z-index: 1; text-align: center; padding: 20px; }
        .hero-preview-title { display: block; font-size: 28px; font-weight: 800; color: #fff; margin-bottom: 8px; }
        .hero-preview-sub { display: block; font-size: 14px; color: rgba(255,255,255,0.75); margin-bottom: 16px; }
        .hero-preview-btn-primary { display: inline-block; padding: 8px 20px; background: var(--brand-red); color: #fff; border-radius: 8px; font-size: 13px; font-weight: 700; }
        .admin-form { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .admin-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .admin-form-group { display: flex; flex-direction: column; gap: 6px; }
        .admin-form-group label { font-size: 13px; font-weight: 700; color: var(--text-soft); }
        .admin-form-group input, .admin-form-group select { padding: 9px 12px; border: 1.5px solid rgba(0,0,0,0.12); border-radius: 8px; font-size: 14px; font-family: inherit; background: var(--bg-base); color: var(--text-main); outline: none; transition: border-color 0.15s; }
        .admin-form-group input:focus { border-color: var(--brand-red); }
        .admin-save-msg { font-size: 14px; padding: 10px; border-radius: 8px; background: #F0FDF4; color: #166534; }
        .admin-form-actions { display: flex; justify-content: flex-end; gap: 10px; }
      `}</style>
    </div>
  );
}
