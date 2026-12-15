const bundles = [
  { title: '1 App Premium', price: '₹299', detail: 'Choose one dating app and enjoy premium access for 12 months.' },
  { title: '3 Apps Premium', price: '₹599', detail: 'Premium access for your choice of three dating apps.' },
  { title: 'All Apps Premium', price: '₹999', detail: 'A multi-app premium bundle for a full year.' },
];

export default function HomePage() {
  return (
    <main>
      <header className="top"><div className="wrap brand"><img src="/brand/cupidbox-mark.svg" alt="CupidBox mark" /><span>CupidBox</span></div></header>
      <section className="hero wrap" id="top">
        <div className="eyebrow">Dating, upgraded</div>
        <h1>Unlock <em>Every Dating App Premium</em> For 12 Full Months</h1>
        <p className="lead">One simple plan. A full year of premium dating app experiences. Discover CupidBox bundles and choose the option that fits you.</p>
        <a className="cta" href="#plans">Explore Plans</a>
        <div className="facts"><span>✓ 12 months access</span><span>✓ One-time payment</span><span>✓ CupidBox support</span></div>
      </section>
      <section className="section wrap" id="plans">
        <h2>Choose Your Premium Bundle</h2><p className="sub">Select a plan to get started. Order and payment checkout are being migrated securely.</p>
        <div className="cards">{bundles.map((bundle) => <article className="card" key={bundle.title}><h3>{bundle.title}</h3><p>{bundle.detail}</p><div className="price">{bundle.price}</div><button className="cta" type="button" disabled>Checkout — coming soon</button></article>)}</div>
      </section>
      <footer className="foot"><div className="wrap">© {new Date().getFullYear()} CupidBox <nav className="footnav"><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a><a href="/refund-policy">Refunds</a><a href="/shipping-policy">Shipping</a><a href="/contact">Contact</a></nav></div></footer>
    </main>
  );
}
