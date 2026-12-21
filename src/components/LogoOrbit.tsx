'use client';

type AppItem = [string, string];
export default function LogoOrbit({ apps }: { apps: AppItem[] }) {
  return <div className="logo-orbit-wrap" aria-label="Dating and matrimony app logos rotating in a circle">
    <div className="logo-orbit-glow" />
    <div className="logo-orbit-ring"><div className="logo-orbit-track">
      {apps.map(([name, file], index) => <div className="logo-orbit-item" style={{ transform: `rotate(${index * (360 / apps.length)}deg) translateY(-142px) rotate(-${index * (360 / apps.length)}deg)` }} key={name}>
        <div className="logo-orbit-counter"><img src={'/img/' + file} alt={name} /><span>{name}</span></div>
      </div>)}
    </div></div>
    <div className="logo-orbit-center"><b>CupidBox</b><small>13 premium apps</small></div>
    <p className="spin-hint">13 dating & matrimony apps · rotating collection</p>
  </div>;
}
