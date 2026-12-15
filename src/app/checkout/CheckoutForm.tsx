'use client';

import { useState } from 'react';

type Props = { bundle: string };
const planInfo: Record<string, { name: string; price: string; apps: number }> = {
  '309': { name: 'Essentials', price: '₹309', apps: 4 },
  '499': { name: 'Creator', price: '₹499', apps: 11 },
  '999': { name: 'Elite', price: '₹999', apps: 13 },
};

export default function CheckoutForm({ bundle }: Props) {
  const plan = planInfo[bundle] ?? planInfo['499'];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ bundle, name, phone, email, coupon }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Checkout could not be started.');
      window.location.assign(result.paymentUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please retry.');
      setBusy(false);
    }
  }

  return <main className="checkout-wrap wrap">
    <a href="/" className="checkout-back">← Back to CupidBox</a>
    <section className="checkout-card">
      <div className="kicker">SECURE CHECKOUT</div>
      <h1>Complete your <em className="gold">order.</em></h1>
      <div className="checkout-plan"><div><b>{plan.name}</b><small>{plan.apps} apps · 12 months · one-time</small></div><strong>{plan.price}</strong></div>
      <form onSubmit={submit} className="checkout-form">
        <label>Full name <input value={name} onChange={e=>setName(e.target.value)} maxLength={80} placeholder="Your name" /></label>
        <label>Mobile number <input value={phone} onChange={e=>setPhone(e.target.value)} inputMode="numeric" pattern="[6-9][0-9]{9}" minLength={10} maxLength={10} required placeholder="10-digit mobile number" /></label>
        <label>Email address <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={160} placeholder="you@example.com" /></label>
        <label>Coupon code (optional) <input value={coupon} onChange={e=>setCoupon(e.target.value)} maxLength={32} placeholder="Enter coupon code" /></label>
        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="cta checkout-submit" disabled={busy}>{busy ? 'Starting secure payment…' : 'Continue to secure payment →'}</button>
        <p className="checkout-disclaimer">Your payment is processed by PayPlus. Do not share OTPs or passwords with anyone.</p>
      </form>
    </section>
  </main>;
}
