import { useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A number that counts up from 0 to `target` the first time it scrolls into view.
export default function CountUp({ target, suffix = '', duration = 1400 }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration]);

  return <strong ref={ref}>{value}{suffix}</strong>;
}
