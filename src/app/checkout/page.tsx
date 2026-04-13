"use client";
import { useState } from 'react';
import Link from 'next/link';

const CART_ITEMS = [
  { id: 'prod-001', name: 'Cyber Samurai', price: 9.99, coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80' },
  { id: 'prod-004', name: 'Arctic Fox', price: 7.99, coverImage: 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=400&q=80' },
];

export default function CheckoutPage() {
  const [step, setStep] = useState<'review' | 'payment' | 'processing'>('review');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const total = CART_ITEMS.reduce((s, i) => s + i.price, 0);

  const handlePay = async () => {
    setStep('processing');
    // Simulate payment
    await new Promise(r => setTimeout(r, 2000));
    window.location.href = '/order/success';
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="page-hero-generic">
          <h1>Checkout</h1>
        </div>

        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className={`checkout-step${step === 'review' ? ' active' : step !== 'review' ? ' done' : ''}`}>
            <span className="checkout-step-num">1</span>
            <span className="checkout-step-label">Review</span>
          </div>
          <div className="checkout-step-line" />
          <div className={`checkout-step${step === 'payment' ? ' active' : step === 'processing' ? ' done' : ''}`}>
            <span className="checkout-step-num">2</span>
            <span className="checkout-step-label">Payment</span>
          </div>
          <div className="checkout-step-line" />
          <div className={`checkout-step${step === 'processing' ? ' active' : ''}`}>
            <span className="checkout-step-num">3</span>
            <span className="checkout-step-label">Done</span>
          </div>
        </div>

        <div className="checkout-layout">
          {/* Left: Form */}
          <div className="checkout-form">
            {step === 'review' && (
              <>
                <h2 className="checkout-section-title">Review Your Order</h2>
                <div className="checkout-items">
                  {CART_ITEMS.map(item => (
                    <div key={item.id} className="checkout-item">
                      <img src={item.coverImage} alt={item.name} />
                      <div>
                        <div className="checkout-item-name">{item.name}</div>
                        <div className="checkout-item-type">Personal License</div>
                      </div>
                      <span className="checkout-item-price">${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <button className="btn btn-checkout-full" onClick={() => setStep('payment')}>
                  Continue to Payment →
                </button>
              </>
            )}

            {step === 'payment' && (
              <>
                <h2 className="checkout-section-title">Payment Method</h2>
                <div className="payment-methods">
                  {[
                    { id: 'card', label: '💳 Credit / Debit Card', sub: 'Visa, Mastercard, Amex' },
                    { id: 'paypal', label: '🔵 PayPal', sub: 'Pay with your PayPal account' },
                    { id: 'alipay', label: '🔔 Alipay', sub: 'Available for CN accounts' },
                  ].map(method => (
                    <label key={method.id} className={`payment-method${paymentMethod === method.id ? ' selected' : ''}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                      />
                      <div>
                        <div className="payment-method-label">{method.label}</div>
                        <div className="payment-method-sub">{method.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                  <button className="btn btn-ghost" onClick={() => setStep('review')}>← Back</button>
                  <button className="btn btn-checkout-full" onClick={handlePay}>
                    Pay ${total.toFixed(2)} →
                  </button>
                </div>
              </>
            )}

            {step === 'processing' && (
              <div className="checkout-processing">
                <div className="processing-spinner" />
                <h2>Processing your payment...</h2>
                <p>Please don&apos;t close this page.</p>
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>
            <div className="cart-summary-rows">
              {CART_ITEMS.map(item => (
                <div key={item.id} className="cart-summary-row">
                  <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>{item.name}</span>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              ))}
              <div className="cart-summary-divider" />
              <div className="cart-summary-row cart-summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <p className="checkout-secure">
              🔒 Secure payment · Instant delivery · Digital goods are non-refundable
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
