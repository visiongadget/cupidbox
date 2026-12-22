'use client';

type AppItem = [string, string];
export default function AppShowcase({ apps }: { apps: AppItem[] }) {
  const featured = [apps[9], apps[1], apps[11], apps[2], apps[0], apps[10], apps[6]];
  return <div className="app-showcase" aria-label="CupidBox dating and matrimony app collection">
    <div className="showcase-backdrop">
      {apps.slice(0, 8).map(([name, file], i) => <span className={`showcase-ghost ghost-${i}`} key={name}><img src={'/img/' + file} alt="" /></span>)}
    </div>
    <div className="showcase-platform"><div className="platform-inner" /></div>
    <div className="showcase-icons">
      {featured.map(([name, file], i) => <div className={`showcase-app showcase-app-${i}`} key={name}>
        <div className="showcase-icon"><img src={'/img/' + file} alt={name} /></div>
        <span>{name}</span>
      </div>)}
    </div>
    <div className="showcase-caption"><b>Premium, all in one place.</b><small>13 DATING & MATRIMONY APPS · ONE SIMPLE BUNDLE</small></div>
  </div>;
}
