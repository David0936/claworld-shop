import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Order Confirmed — CWORLD' };

export default function OrderSuccessPage() {
  return (
    <div className="order-success-page">
      <div className="container">
        <div className="order-success-content">
          <div className="order-success-icon">✅</div>
          <h1 className="order-success-title">Purchase Confirmed!</h1>
          <p className="order-success-subtitle">
            Your assets have been added to your Library. You can download them anytime from any device.
          </p>

          <div className="order-success-card">
            <div className="order-success-detail">
              <span className="order-success-label">Order ID</span>
              <span className="order-success-value">#CW-{Date.now().toString().slice(-8)}</span>
            </div>
            <div className="order-success-detail">
              <span className="order-success-label">Delivery</span>
              <span className="order-success-value" style={{ color: '#2ECC71' }}>✅ Instant — check My Assets</span>
            </div>
            <div className="order-success-detail">
              <span className="order-success-label">Receipt</span>
              <span className="order-success-value">📧 Sent to your email</span>
            </div>
          </div>

          <div className="order-success-actions">
            <Link href="/my-assets" className="btn btn-hero-primary">
              📁 Go to My Assets
            </Link>
            <Link href="/marketplace" className="btn btn-hero-secondary">
              Continue Shopping
            </Link>
          </div>

          <div className="order-success-tips">
            <h3>What&apos;s next?</h3>
            <ul>
              <li>📥 Download your assets from My Assets anytime</li>
              <li>🖥️ Import into Claworld Desktop dashboard</li>
              <li>✨ Generate unique assets with DIY Lab</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
