import { useEffect, useRef, useState } from 'react';
import { REVIEWS, PALETTES } from '../../data/testimonials.js';
import Reveal from '../../components/Reveal.jsx';

const pad = (value) => String(value).padStart(2, '0');

// Swipeable stack of testimonial cards. Drag, tap, use the arrows, or press Enter / arrow keys.
// The fly-away animation touches the card element directly (classes and transform) so it stays smooth.
export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const stackRef = useRef(null);
  const cardRef = useRef(null);
  const animating = useRef(false);
  const drag = useRef({ active: false, pointerId: null, startX: 0, startY: 0, deltaX: 0 });
  const suppressClick = useRef(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const item = REVIEWS[current];
  const palette = PALETTES[current % PALETTES.length];
  const cardStyle = {
    '--card-bg': palette.bg,
    '--card-ink': palette.ink,
    '--card-muted': palette.muted,
    '--avatar-bg': palette.avatar,
    '--avatar-ink': palette.avatarInk,
  };
  const stackStyle = {
    '--stack-back': palette.back,
    '--stack-middle': palette.middle,
    '--stack-front': palette.front,
  };

  function advance(direction = 1) {
    if (animating.current) return;
    const card = cardRef.current;
    animating.current = true;
    card.classList.remove('dragging');
    card.style.transform = '';
    card.classList.add(direction > 0 ? 'fly-right' : 'fly-left');

    timer.current = window.setTimeout(() => {
      setCurrent((index) => (index + direction + REVIEWS.length) % REVIEWS.length);
      card.classList.remove('fly-right', 'fly-left');
      card.style.transition = 'none';
      card.style.transform = 'translateY(16px) scale(.985)';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        card.style.transition = '';
        card.style.transform = '';
        animating.current = false;
      }));
    }, 430);
  }

  function onPointerDown(event) {
    if (animating.current || event.button > 0) return;
    const d = drag.current;
    d.active = true;
    d.pointerId = event.pointerId;
    d.startX = event.clientX;
    d.startY = event.clientY;
    d.deltaX = 0;
    cardRef.current.classList.add('dragging');
    cardRef.current.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    const d = drag.current;
    if (!d.active || event.pointerId !== d.pointerId) return;
    d.deltaX = event.clientX - d.startX;
    const deltaY = event.clientY - d.startY;
    cardRef.current.style.transform = `translate3d(${d.deltaX}px, ${deltaY * 0.18}px, 0) rotate(${d.deltaX * 0.035}deg)`;
  }

  function finishDrag(event) {
    const d = drag.current;
    if (!d.active || (event && event.pointerId !== d.pointerId)) return;
    d.active = false;
    const card = cardRef.current;
    card.classList.remove('dragging');
    const threshold = Math.min(110, stackRef.current.clientWidth * 0.18);
    const moved = Math.abs(d.deltaX) > 8;
    if (Math.abs(d.deltaX) > threshold) {
      suppressClick.current = true;
      advance(d.deltaX > 0 ? -1 : 1);
    } else {
      card.style.transform = '';
      if (moved) suppressClick.current = true;
    }
    d.pointerId = null;
    d.deltaX = 0;
    if (suppressClick.current) window.setTimeout(() => { suppressClick.current = false; }, 0);
  }

  function onClick(event) {
    if (suppressClick.current || animating.current) {
      event.preventDefault();
      return;
    }
    advance(1);
  }

  function onKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advance(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  return (
    <section className="testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
      <Reveal as="header" className="testimonial-intro fade-reveal">
        <p className="testimonial-eyebrow">What people say</p>
        <h2 id="testimonials-title">Real People, Real<br className="testimonial-desktop-break" /> Results Feedback</h2>
        <p>See what our users are truly accomplishing with honest, project-based reviews.</p>
      </Reveal>

      <div
        className="testimonial-stack-wrap"
        id="testimonialStack"
        ref={stackRef}
        style={stackStyle}
        aria-label="Customer testimonials. Drag the card or use the controls to see another review."
      >
        <div className="testimonial-stack-layer testimonial-layer-back" />
        <div className="testimonial-stack-layer testimonial-layer-middle" />
        <div className="testimonial-stack-layer testimonial-layer-front" />

        <article
          className="testimonial-card"
          id="frontTestimonial"
          ref={cardRef}
          style={cardStyle}
          tabIndex={0}
          role="button"
          aria-roledescription="testimonial card"
          aria-label={`Testimonial from ${item.name}. Activate to show the next testimonial.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          onClick={onClick}
          onKeyDown={onKeyDown}
        >
          <div className="testimonial-copy">
            <div className="testimonial-quote-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48"><path d="M4 7h17v17H10v7H4V7Zm23 0h17v17H33v7h-6V7ZM10 31h11v10H10V31Zm23 0h11v10H33V31Z" /></svg>
            </div>
            <p className="testimonial-quote">{item.quote}</p>
          </div>
          <footer className="testimonial-person">
            <div className="testimonial-avatar">{item.initials}</div>
            <div>
              <div className="testimonial-person-name">{item.name}</div>
              <div className="testimonial-person-role">{item.role}</div>
            </div>
          </footer>
        </article>
      </div>

      <div className="testimonial-controls" aria-label="Testimonial controls">
        <button className="testimonial-control-btn" type="button" aria-label="Previous testimonial" onClick={() => advance(-1)}>‹</button>
        <span>{pad(current + 1)} / {pad(REVIEWS.length)}</span>
        <button className="testimonial-control-btn" type="button" aria-label="Next testimonial" onClick={() => advance(1)}>›</button>
        <span className="testimonial-hint">Drag or tap the card</span>
      </div>
      <p className="testimonial-sr-only" aria-live="polite">{`Showing testimonial from ${item.name}`}</p>
    </section>
  );
}
