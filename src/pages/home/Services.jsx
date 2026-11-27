import { useState } from 'react';
import Reveal from '../../components/Reveal.jsx';

// Hover on desktop, tap on touch screens, focus for keyboard users.
const supportsHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export default function Services() {
  const [hover] = useState(supportsHover);
  const [active, setActive] = useState(null);

  const cardProps = (i) => ({
    className: `service-card${active === i ? ' is-active' : ''}`,
    ...(hover
      ? {
          onPointerEnter: () => setActive(i),
          onPointerLeave: () => setActive(null),
          onFocus: () => setActive(i),
          onBlur: () => setActive(null),
        }
      : { onClick: () => setActive((current) => (current === i ? null : i)) }),
  });

  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <Reveal className="services-heading-row fade-reveal">
        <h2 id="services-title">
          Solutions Tailored
          <br />
          for Your Growth
        </h2>
        <div className="services-intro">
          <p>
            We fuel bold ideas, driving them
            <br className="desktop-break" />
            {" "}forward with sharp strategy
          </p>
          <a className="button button-primary" href="mailto:hello@29thmedia.com?subject=Let's%20get%20started">
            Get Started{" "}
            <span>→</span>
          </a>
        </div>
      </Reveal>
      <Reveal className="services-cards fade-reveal" aria-label="29th Media marketing services">
        <article className="service-card" tabIndex={0} aria-label="Content Marketing. Create and distribute valuable content to attract and engage." {...cardProps(0)}>
          <span className="service-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M11 11V5.8a4.2 4.2 0 1 0-4.2 4.2H11Zm10 0h5.2a4.2 4.2 0 1 0-4.2-4.2V11ZM11 21H5.8a4.2 4.2 0 1 0 4.2 4.2V21Zm10 0v5.2a4.2 4.2 0 1 0 4.2-4.2H21ZM11 16h10M16 11v10" />
            </svg>
          </span>
          <h3>
            Content
            <br />
            Marketing
          </h3>
          <p>Create and distribute valuable content to attract and engage</p>
        </article>
        <article className="service-card" tabIndex={0} aria-label="Marketing Automation. Streamline marketing processes and deliver experiences at scale." {...cardProps(1)}>
          <span className="service-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M16 4.5 19.2 7l4.1-.2 1.9 3.7 3.5 2.2-.8 4 1.4 3.9-3 2.8-.8 4-4.1.6-3.4 2.3-3.4-2.3-4.1-.6-.8-4-3-2.8 1.4-3.9-.8-4 3.5-2.2 1.9-3.7 4.1.2L16 4.5Z" />
              <circle cx="16" cy="16" r="3.1" />
            </svg>
          </span>
          <h3>
            Marketing
            <br />
            Automation
          </h3>
          <p>Streamline marketing processes and deliver experiences at scale</p>
        </article>
        <article className="service-card" tabIndex={0} aria-label="Influencer Marketing. Partner with trusted voices to amplify your brand's reach." {...cardProps(2)}>
          <span className="service-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <rect x="3.5" y="3.5" width="25" height="25" rx="7" />
              <path d="M4 17h6l3.1 4h5.8l3.1-4h6" />
            </svg>
          </span>
          <h3>
            Influencer
            <br />
            Marketing
          </h3>
          <p>Partner with trusted voices to amplify your brand’s reach</p>
        </article>
        <article className="service-card" tabIndex={0} aria-label="Email Marketing. Create and distribute valuable content to attract and engage." {...cardProps(3)}>
          <span className="service-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <rect x="3.5" y="3.5" width="25" height="25" rx="7" />
              <path d="M11 11v10M16 9v14M21 12v8" />
            </svg>
          </span>
          <h3>
            Email
            <br />
            Marketing
          </h3>
          <p>Create and distribute valuable content to attract and engage</p>
        </article>
      </Reveal>
    </section>
  );
}
