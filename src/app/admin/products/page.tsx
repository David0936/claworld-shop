"use client";
import { useState, useEffect } from 'react';
import { listProducts, createProduct, updateProduct, toggleProductStatus } from '@/lib/supabase';
import type { DbProduct } from '@/lib/supabase';

const EMPTY_FORM: Omit<DbProduct, 'id' | 'created_at' | 'updated_at'> = {
  name: '', slug: '', type: 'character',
  short_desc: null, full_desc: null, price: 0,
  currency: 'USD', is_new: false, is_hot: false, is_limited: false,
  style_tags: [], scene_tags: [],
  cover_image: null, gallery_images: [], preview_video: null,
  included_content: [], compatibility_desc: null, usage_desc: null,
  copyright_desc: null, status: 'draft',
};

const TYPE_OPTIONS = ['character', 'space', 'pet', 'bundle', 'diy'];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await listProducts({ status: '' }); // all statuses
      setProducts(data);
    } catch (e: any) {
      setError(e.message ?? 'Failed to load products. Is the table created?');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function startNew() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, slug: '' });
    setShowForm(true);
    setSaveMsg(null);
  }

  function startEdit(p: DbProduct) {
    setEditingId(p.id);
    setForm({
      name: p.name ?? '',
      slug: p.slug ?? '',
      type: p.type ?? 'character',
      short_desc: p.short_desc ?? null,
      full_desc: p.full_desc ?? null,
      price: p.price ?? 0,
      currency: p.currency ?? 'USD',
      is_new: p.is_new ?? false,
      is_hot: p.is_hot ?? false,
      is_limited: p.is_limited ?? false,
      style_tags: p.style_tags ?? [],
      scene_tags: p.scene_tags ?? [],
      cover_image: p.cover_image ?? null,
      gallery_images: p.gallery_images ?? [],
      preview_video: p.preview_video ?? null,
      included_content: p.included_content ?? [],
      compatibility_desc: p.compatibility_desc ?? null,
      usage_desc: p.usage_desc ?? null,
      copyright_desc: p.copyright_desc ?? null,
      status: p.status ?? 'draft',
    });
    setShowForm(true);
    setSaveMsg(null);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg(null);
    try {
      if (editingId) {
        await updateProduct(editingId, form);
        setSaveMsg('✅ Product updated!');
      } else {
        await createProduct(form);
        setSaveMsg('✅ Product created!');
      }
      setShowForm(false);
      load();
    } catch (err: any) {
      setSaveMsg(`❌ Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(id: string) {
    try {
      await toggleProductStatus(id);
      load();
    } catch (err: any) {
      alert(err.message);
    }
  }

  function updateField<K extends keyof typeof EMPTY_FORM>(key: K, value: typeof EMPTY_FORM[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  return (
    <div>
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Products</h1>
          <p className="admin-page-sub">{products.length} product{products.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn btn-primary" onClick={startNew}>+ New Product</button>
      </div>

      {/* Error */}
      {error && (
        <div className="admin-error">
          <p>⚠️ {error}</p>
          <p style={{ fontSize: 13, marginTop: 4 }}>Make sure the <code>products</code> table exists in Supabase (run the SQL first).</p>
          <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={load}>🔄 Retry</button>
        </div>
      )}

      {/* Loading */}
      {loading && !error && (
        <div className="admin-loading">
          <div className="admin-spinner" />
          <span>Loading products...</span>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="admin-modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>{editingId ? 'Edit Product' : 'New Product'}</h2>
              <button className="admin-modal-close" onClick={() => setShowForm(false)}>×</button>
            </div>
            <form className="admin-form" onSubmit={handleSave}>
              <div className="admin-form-grid">
                <div className="admin-form-group">
                  <label>Name *</label>
                  <input value={form.name} onChange={e => updateField('name', e.target.value)} required placeholder="e.g. Cyber Samurai" />
                </div>
                <div className="admin-form-group">
                  <label>Slug *</label>
                  <input value={form.slug} onChange={e => updateField('slug', e.target.value)} required placeholder="e.g. cyber-samurai" />
                </div>
                <div className="admin-form-group">
                  <label>Type *</label>
                  <select value={form.type} onChange={e => updateField('type', e.target.value)}>
                    {TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="admin-form-group">
                  <label>Price (USD)</label>
                  <input type="number" step="0.01" value={form.price ?? 0} onChange={e => updateField('price', parseFloat(e.target.value))} />
                </div>
                <div className="admin-form-group">
                  <label>Cover Image URL</label>
                  <input value={form.cover_image ?? ''} onChange={e => updateField('cover_image', e.target.value || null)} placeholder="https://..." />
                </div>
                <div className="admin-form-group">
                  <label>Status</label>
                  <select value={form.status} onChange={e => updateField('status', e.target.value)}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Short Description</label>
                <textarea value={form.short_desc ?? ''} onChange={e => updateField('short_desc', e.target.value || null)} rows={2} placeholder="One-line description..." />
              </div>
              <div className="admin-form-group">
                <label>Full Description</label>
                <textarea value={form.full_desc ?? ''} onChange={e => updateField('full_desc', e.target.value || null)} rows={3} placeholder="Detailed description..." />
              </div>

              {/* Flags */}
              <div className="admin-form-flags">
                {[
                  { key: 'is_new', label: 'Mark as New' },
                  { key: 'is_hot', label: 'Mark as Hot' },
                  { key: 'is_limited', label: 'Limited Edition' },
                ].map(f => (
                  <label key={f.key} className="admin-toggle-label">
                    <input
                      type="checkbox"
                      checked={!!(form as any)[f.key]}
                      onChange={e => updateField(f.key as any, e.target.checked)}
                    />
                    {f.label}
                  </label>
                ))}
              </div>

              <div className="admin-form-group">
                <label>Usage Description</label>
                <input value={form.usage_desc ?? ''} onChange={e => updateField('usage_desc', e.target.value || null)} placeholder="How to use this asset..." />
              </div>
              <div className="admin-form-group">
                <label>Copyright / License Note</label>
                <input value={form.copyright_desc ?? ''} onChange={e => updateField('copyright_desc', e.target.value || null)} placeholder="e.g. Personal use only. Non-commercial." />
              </div>

              {saveMsg && <div className="admin-save-msg">{saveMsg}</div>}

              <div className="admin-form-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      {!loading && !error && products.length === 0 && (
        <div className="admin-empty">
          <p>📦 No products yet.</p>
          <button className="btn btn-primary btn-sm" onClick={startNew}>+ Add First Product</button>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cover</th>
                <th>Name</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Flags</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>
                    {p.cover_image
                      ? <img src={p.cover_image} alt={p.name} className="admin-table-img" />
                      : <div className="admin-table-img-placeholder">—</div>}
                  </td>
                  <td>
                    <div className="admin-table-name">{p.name}</div>
                    <div className="admin-table-slug">/{p.slug}</div>
                  </td>
                  <td><span className="admin-badge">{p.type}</span></td>
                  <td>${p.price ?? 0}</td>
                  <td>
                    <button
                      className={`admin-status-badge status-${p.status}`}
                      onClick={() => handleToggle(p.id)}
                      title="Click to toggle"
                    >
                      {p.status}
                    </button>
                  </td>
                  <td>
                    <div className="admin-flags">
                      {p.is_new && <span className="admin-badge-flag new">New</span>}
                      {p.is_hot && <span className="admin-badge-flag hot">🔥 Hot</span>}
                      {p.is_limited && <span className="admin-badge-flag limited">Limited</span>}
                    </div>
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => startEdit(p)}>Edit</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => window.open(`/product/${p.slug}`, '_blank')}>View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
        .admin-table-wrap { overflow-x: auto; background: var(--bg-card); border-radius: 16px; border: 1px solid rgba(0,0,0,0.06); }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { padding: 12px 16px; text-align: left; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-dim); border-bottom: 1px solid rgba(0,0,0,0.06); }
        .admin-table td { padding: 12px 16px; border-bottom: 1px solid rgba(0,0,0,0.04); font-size: 14px; vertical-align: middle; }
        .admin-table tr:last-child td { border-bottom: none; }
        .admin-table-img { width: 48px; height: 36px; object-fit: cover; border-radius: 6px; }
        .admin-table-img-placeholder { width: 48px; height: 36px; background: var(--bg-cream); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--text-light); }
        .admin-table-name { font-weight: 700; }
        .admin-table-slug { font-size: 12px; color: var(--text-dim); }
        .admin-table-actions { display: flex; gap: 6px; }
        .admin-badge { font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 3px 8px; background: var(--bg-cream); border-radius: 20px; color: var(--text-dim); }
        .admin-status-badge { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; border: none; cursor: pointer; transition: opacity 0.15s; }
        .admin-status-badge:hover { opacity: 0.8; }
        .status-published { background: rgba(46,204,113,0.15); color: #27AE60; }
        .status-draft { background: rgba(243,156,18,0.15); color: #F39C12; }
        .status-archived { background: rgba(0,0,0,0.06); color: var(--text-dim); }
        .admin-flags { display: flex; gap: 4px; flex-wrap: wrap; }
        .admin-badge-flag { font-size: 11px; padding: 2px 7px; border-radius: 20px; font-weight: 700; }
        .admin-badge-flag.new { background: rgba(52,152,219,0.12); color: #3498DB; }
        .admin-badge-flag.hot { background: rgba(255,56,92,0.12); color: #FF385C; }
        .admin-badge-flag.limited { background: rgba(243,156,18,0.12); color: #F39C12; }
        /* Modal */
        .admin-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .admin-modal { background: var(--bg-base); border-radius: 20px; width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto; }
        .admin-modal-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .admin-modal-header h2 { font-size: 18px; font-weight: 700; }
        .admin-modal-close { font-size: 24px; background: none; border: none; cursor: pointer; color: var(--text-dim); line-height: 1; padding: 0; }
        .admin-form { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .admin-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .admin-form-group { display: flex; flex-direction: column; gap: 6px; }
        .admin-form-group label { font-size: 13px; font-weight: 700; color: var(--text-soft); }
        .admin-form-group input, .admin-form-group select, .admin-form-group textarea { padding: 9px 12px; border: 1.5px solid rgba(0,0,0,0.12); border-radius: 8px; font-size: 14px; font-family: inherit; background: var(--bg-base); color: var(--text-main); outline: none; transition: border-color 0.15s; }
        .admin-form-group input:focus, .admin-form-group select:focus, .admin-form-group textarea:focus { border-color: var(--brand-red); }
        .admin-form-flags { display: flex; gap: 16px; flex-wrap: wrap; }
        .admin-toggle-label { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; cursor: pointer; }
        .admin-toggle-label input { accent-color: var(--brand-red); width: 16px; height: 16px; }
        .admin-save-msg { font-size: 14px; padding: 10px; border-radius: 8px; background: #F0FDF4; color: #166534; }
        .admin-form-actions { display: flex; justify-content: flex-end; gap: 10px; padding-top: 4px; }
      `}</style>
    </div>
  );
}
