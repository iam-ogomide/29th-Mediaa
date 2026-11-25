import { useEffect, useState } from 'react';
import './HeroRotator.css';

const INTERVAL_MS = 4000;

// Cycles slowly through hero headline/subtext variants. All variants share one grid cell so the layout never jumps.
export default function HeroRotator({ variants }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % variants.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [variants.length]);

  return (
    <div className="hero-rotator">
      {variants.map((variant, i) => (
        <div
          className={`hero-rotator-item${i === active ? ' is-active' : ''}`}
          key={i}
          aria-hidden={i !== active}
        >
          <h1>{variant.title}</h1>
          <p className="hero-copy">{variant.copy}</p>
        </div>
      ))}
    </div>
  );
}
