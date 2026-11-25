import { useEffect, useState } from 'react';
import './Loader.css';

const MIN_VISIBLE_MS = 1200;
const FADE_MS = 500;

// Full-screen intro loader shown once per page load, until the window has loaded.
export default function Loader() {
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let hideTimer;
    let removeTimer;

    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - start));
      hideTimer = setTimeout(() => {
        setHiding(true);
        removeTimer = setTimeout(() => setGone(true), FADE_MS);
      }, wait);
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    if (gone) return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gone]);

  if (gone) return null;

  return (
    <div className={`loader${hiding ? ' is-hiding' : ''}`} role="status" aria-live="polite">
      <div className="loader-mark">
        <img src="/logo.png" alt="29th Media" width="48" height="40" />
        <span className="loader-bar" />
      </div>
    </div>
  );
}
