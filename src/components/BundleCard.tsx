'use client';

import { useState } from 'react';

type AppItem = [string, string];
type Props = { name: string; price: number; appsCount: number; ids: number[]; appList: AppItem[]; tag: string };

export default function BundleCard({ name, price, appsCount, ids, appList, tag }: Props) {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const bundle = String(price);

  async function continueToPayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ bundle, name: fullName, phone, email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Checkout could not be started.');
      if (typeof result.paymentUrl !== 'string' || !result.paymentUrl.startsWith('https://')) {
        throw new Error('Payment link could not be verified. Please contact support.');
      }
      window.location.assign(result.paymentUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }

  return <>
    <article className={`card plan-${ids.length === 4 ? 0 : ids.length === 11 ? 1 : 2}`}>
      <div className="card-tag">{tag}</div>
      <h3>{name}</h3>
      <div className="count">{appsCount} apps · 1 month</div>
      <div className="price"><span className="cur">₹</span><span className="num">{price}</span><span className="per">/ month</span></div>
      <p className="price-note">One-time payment · No auto-renewal</p>
      <div className="thumbs">{ids.map(id => <span className="thumb" key={id} title={appList[id][0]}><img src={'/img/' + appList[id][1]} alt={appList[id][0]} /></span>)}</div>
      <ul><li>✓ Access for 1 month</li><li>✓ Activation on your account</li><li>✓ Support via WhatsApp</li></ul>
      <button className="cta" type="button" onClick={() => setOpen(true)}>Get {name} — ₹{price} →</button>
    </article>
    {open && <div className="cb-modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget && !busy) setOpen(false); }}>
      <section className="cb-modal" role="dialog" aria-modal="true" aria-labelledby={`cb-modal-${bundle}`}>
        <button className="cb-modal-close" type="button" aria-label="Close" onClick={() => setOpen(false)} disabled={busy}>×</button>
        <div className="kicker">YOUR DETAILS</div>
        <h2 id={`cb-modal-${bundle}`}>Almost <em>there.</em></h2>
        <p className="cb-modal-intro">Enter your contact information. We'll use it to identify your order and coordinate activation.</p>
        <div className="checkout-plan"><div><b>{name}</b><small>{appsCount} apps · 1 month · one-time</small></div><strong>₹{price}</strong></div>
        <form className="checkout-form" onSubmit={continueToPayment}>
          <label>Full name <input value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" maxLength={80} required placeholder="Your full name" /></label>
          <label>Mobile number <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} autoComplete="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" minLength={10} maxLength={10} required placeholder="10-digit mobile number" /></label>
          <label>Email address <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" maxLength={160} required placeholder="you@example.com" /></label>
          {error && <p className="checkout-error" role="alert">{error}</p>}
          <button className="checkout-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : 'Continue to secure payment →'}</button>
          <p className="checkout-disclaimer">Next, you'll be redirected to PayPlus to complete payment. Never share your OTP or password.</p>
        </form>
      </section>
    </div>}
  </>;
}
