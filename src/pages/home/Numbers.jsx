import { useState } from 'react';
import Reveal from '../../components/Reveal.jsx';

const MAX_DRAG_X = 105;
const MAX_DRAG_Y = 58;
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

// A pill you can drag a short distance; it springs back to its place when released.
function DriftPill({ className, children, ...rest }) {
  const [drag, setDrag] = useState({ active: false, id: null, startX: 0, startY: 0, x: 0, y: 0 });

  const onPointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
    setDrag({ active: true, id: event.pointerId, startX: event.clientX, startY: event.clientY, x: 0, y: 0 });
  };

  const onPointerMove = (event) => {
    if (!drag.active || drag.id !== event.pointerId) return;
    setDrag((d) => ({
      ...d,
      x: clamp(event.clientX - d.startX, MAX_DRAG_X),
      y: clamp(event.clientY - d.startY, MAX_DRAG_Y),
    }));
  };

  const release = (event) => {
    if (!drag.active || (event && drag.id !== event.pointerId)) return;
    setDrag({ active: false, id: null, startX: 0, startY: 0, x: 0, y: 0 });
  };

  return (
    <button
      type="button"
      className={`${className}${drag.active ? ' is-dragging' : ''}`}
      style={{ '--drag-x': `${drag.x}px`, '--drag-y': `${drag.y}px` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      {...rest}
    >
      {children}
    </button>
  );
}

export default function Numbers() {
  return (
    <section className="numbers-section" id="results" aria-labelledby="numbers-title">
      <Reveal className="numbers-heading-row fade-reveal">
        <h2 id="numbers-title">
          The Numbers
          <br />
          Behind Success
        </h2>
        <div className="numbers-intro">
          <p>
            Strategy, creativity, and growth -
            <br className="numbers-desktop-break" />
            {" "}the engine for every bold idea.
          </p>
          <a className="button button-primary" href="mailto:hello@29thmedia.com?subject=Let's%20get%20started">
            Get Started{" "}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </Reveal>
      <div className="numbers-stats" aria-label="29th Media results">
        <Reveal as="article" className="number-card number-card-primary fade-reveal">
          <div className="number-value">
            <strong>500k</strong>
            <span>Users</span>
          </div>
          <p>We offer flexible, custom-fit plans designed to meet the unique needs and budget of your team</p>
        </Reveal>
        <Reveal as="article" className="number-card number-card-light fade-reveal" delay={100}>
          <div className="number-value">
            <strong>98</strong>
            <span className="number-suffix">%</span>
          </div>
          <p>Our commitment to quality shines through near 98.05%</p>
        </Reveal>
        <Reveal as="article" className="number-card number-card-dark fade-reveal" delay={200}>
          <div className="number-value">
            <strong>23</strong>
            <span className="number-suffix">K</span>
          </div>
          <p>Organic growth brings in twenty-three thousand signup</p>
        </Reveal>
      </div>
      <div className="pill-playground" aria-label="Draggable brand values. Drag a pill a short distance and release it to return it to its place.">
        <DriftPill className="drift-pill pill-strategic" aria-label="Drag Strategic Agency pill">Strategic Agency</DriftPill>
        <DriftPill className="drift-pill pill-influential" aria-label="Drag Influential pill">Influential</DriftPill>
        <DriftPill className="drift-pill pill-results" aria-label="Drag Results-driven pill">Results- driven</DriftPill>
        <DriftPill className="drift-pill pill-innovation" aria-label="Drag Innovation Driven pill">Innovation Driven</DriftPill>
        <DriftPill className="drift-pill pill-multi" aria-label="Drag Multidimensional pill">Multidimensional</DriftPill>
        <DriftPill className="drift-pill pill-minded" aria-label="Drag Strategic-minded pill">Strategic - minded</DriftPill>
        <DriftPill className="drift-pill pill-oriented" aria-label="Drag Result oriented pill">Result oriented</DriftPill>
      </div>
    </section>
  );
}
