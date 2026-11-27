import { useEffect, useRef, useState } from 'react';
import Reveal from '../../components/Reveal.jsx';

export default function Pricing() {
  const [toast, setToast] = useState({ show: false, text: '' });
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Connect these buttons to your signup or checkout flow when it is available.
  const selectPlan = (plan) => {
    setToast({ show: true, text: `${plan} plan selected. Connect this button to your signup or checkout flow.` });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  return (
    <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
      <div className="backdrop-word" aria-hidden="true">PRICING</div>
      <Reveal as="header" className="hero pricing-hero fade-reveal">
        <span className="eyebrow">Our Plans</span>
        <h2 id="pricing-title">
          Pricing and Plans
          <br />
          Tailored to any Team
        </h2>
        <p>
          We offer flexible, custom-fit plans designed to meet the
          <br className="desktop-break" />
          {" "}unique needs and budget of your team
        </p>
      </Reveal>
      <section className="plans" aria-label="Pricing plans">
        <Reveal as="article" className="plan-card fade-reveal">
          <div className="card-top">
            <div className="icon-tile" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <rect x="8.1" y="2.7" width="11.8" height="11.8" rx="2.4" transform="rotate(45 14 8.6)" />
                <rect x="8.1" y="13.5" width="11.8" height="11.8" rx="2.4" transform="rotate(45 14 19.4)" />
              </svg>
            </div>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">799</span>
              <span className="period">/per month</span>
            </div>
          </div>
          <h2>Beginners</h2>
          <p className="description">
            Start your journey with essential tools and
            <br className="desktop-break" />
            {" "}expert guidance
          </p>
          <button className="cta" type="button" data-plan="Beginners" onClick={() => selectPlan('Beginners')}>
            Get Started{" "}
            <svg viewBox="0 0 20 20">
              <path d="M3.5 10h12M10 4.5l5.5 5.5-5.5 5.5" />
            </svg>
          </button>
          <h3 className="features-title">Features</h3>
          <ul className="features">
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Foundational strategy and setup
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Simple monthly report Brands Trusted
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Trusted by Leading Brands Trusted
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Monthly check-in call
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Basic content creation plan
            </li>
          </ul>
        </Reveal>
        <Reveal as="article" className="plan-card featured fade-reveal" delay={100}>
          <div className="card-top">
            <div className="icon-tile" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <rect x="5" y="5" width="18" height="18" rx="2.2" />
                <circle cx="5" cy="5" r="2.3" fill="#1d2424" />
                <circle cx="23" cy="5" r="2.3" fill="#1d2424" />
                <circle cx="5" cy="23" r="2.3" fill="#1d2424" />
                <circle cx="23" cy="23" r="2.3" fill="#1d2424" />
              </svg>
            </div>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">999</span>
              <span className="period">/per month</span>
            </div>
          </div>
          <h2>Professional</h2>
          <p className="description">
            Scale your marketing with advanced features
            <br className="desktop-break" />
            {" "}and dedicated support
          </p>
          <button className="cta" type="button" data-plan="Professional" onClick={() => selectPlan('Professional')}>
            Get Started{" "}
            <svg viewBox="0 0 20 20">
              <path d="M3.5 10h12M10 4.5l5.5 5.5-5.5 5.5" />
            </svg>
          </button>
          <h3 className="features-title">Features</h3>
          <ul className="features">
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Comprehensive multi-channel strategy
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Advanced content calendar design
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Priority for email and phone support 24/7
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Detailed and weekly/monthly analytic report
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Custom 5 landing page creation
            </li>
          </ul>
        </Reveal>
        <Reveal as="article" className="plan-card fade-reveal" delay={200}>
          <div className="card-top">
            <div className="icon-tile" aria-hidden="true">
              <svg viewBox="0 0 28 28">
                <rect x="8.1" y="2.7" width="11.8" height="11.8" rx="2.4" transform="rotate(45 14 8.6)" />
                <rect x="8.1" y="13.5" width="11.8" height="11.8" rx="2.4" transform="rotate(45 14 19.4)" />
              </svg>
            </div>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">1035</span>
              <span className="period">/per month</span>
            </div>
          </div>
          <h2>Enterprise</h2>
          <p className="description">
            Unlock maximum potential with custom strategy
            <br className="desktop-break" />
            {" "}and unlimited capacity
          </p>
          <button className="cta" type="button" data-plan="Enterprise" onClick={() => selectPlan('Enterprise')}>
            Get Started{" "}
            <svg viewBox="0 0 20 20">
              <path d="M3.5 10h12M10 4.5l5.5 5.5-5.5 5.5" />
            </svg>
          </button>
          <h3 className="features-title">Features</h3>
          <ul className="features">
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Real-time dashboards and reporting
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              24/7 designated account manager support
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Quarterly business strategy meeting weekly
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              High-volume custom campaigns
            </li>
            <li>
              <span className="check">
                <svg viewBox="0 0 16 16">
                  <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                </svg>
              </span>
              Full marketing automation setup
            </li>
          </ul>
        </Reveal>
      </section>
      <div className={`toast${toast.show ? ' show' : ''}`} role="status" aria-live="polite">{toast.text}</div>
    </section>
  );
}
