"use client";
import Link from 'next/link';

const MOCK_CART = [
  {
    id: 'prod-001', name: 'Cyber Samurai', type: 'character',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
    price: 9.99, license: 'Personal',
  },
  {
    id: 'prod-004', name: 'Arctic Fox', type: 'pet',
    coverImage: 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=400&q=80',
    price: 7.99, license: 'Personal',
  },
];

export default function CartPage() {
  const total = MOCK_CART.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">
      <div className="container">
        <div className="page-hero-generic">
          <h1>Shopping Cart</h1>
          <p>{MOCK_CART.length} item{MOCK_CART.length !== 1 ? 's' : ''} in your cart</p>
        </div>

        {MOCK_CART.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Discover amazing assets in the marketplace.</p>
            <Link href="/marketplace" className="btn btn-primary btn-sm">Browse Marketplace</Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Items */}
            <div className="cart-items">
              {MOCK_CART.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img">
                    <img src={item.coverImage} alt={item.name} />
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-meta">{item.type} · {item.license}</div>
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-desc">Instant delivery after purchase</p>
                  </div>
                  <div className="cart-item-right">
                    <span className="cart-item-price">${item.price.toFixed(2)}</span>
                    <button className="cart-item-remove">Remove</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <h2 className="cart-summary-title">Order Summary</h2>
              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Subtotal ({MOCK_CART.length} items)</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Processing Fee</span>
                  <span>$0.00</span>
                </div>
                <div className="cart-summary-divider" />
                <div className="cart-summary-row cart-summary-total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn btn-checkout">
                Proceed to Checkout
              </Link>
              <Link href="/marketplace" className="cart-continue">
                ← Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
