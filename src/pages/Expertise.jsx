import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { EXPERTISE_FILTERS, SERVICES, STEPS } from '../data/expertise.js';
import './Expertise.css';

const FILTER_LABEL = Object.fromEntries(EXPERTISE_FILTERS.map((f) => [f.id, f.label]));
const pad = (n) => String(n).padStart(2, '0');

export default function Expertise() {
  usePageTitle('Expertise — 29th Media', "29th Media's expertise: brand strategy, identity, websites, SEO, content, email, automation, paid ads and reporting, all under one roof.");

  const [filter, setFilter] = useState('all');
  // Numbers stay with the service even when the list is filtered.
  const numbered = SERVICES.map((service, index) => ({ ...service, number: index + 1 }));
  const visible = numbered.filter((service) => filter === 'all' || service.category === filter);

  return (
    <>
      <main className="page-shell ex-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />

        <section className="ex-hero" id="top">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <span className="ex-badge">Our Expertise</span>
          <HeroRotator variants={[
            { title: <>Strategy. Creativity.<br className="desktop-break" /> Growth.</>, copy: 'Everything your brand needs to move forward, from the first idea to measurable results, under one roof.' },
            { title: <>One team,<br className="desktop-break" /> every discipline</>, copy: 'Branding, content, search and performance working together instead of in silos.' },
            { title: <>From first idea<br className="desktop-break" /> to lasting impact</>, copy: 'We plan, create and optimise every step so your brand keeps moving forward.' },
            { title: <>Services shaped<br className="desktop-break" /> around your goals</>, copy: 'Pick what you need today and scale up as your business grows.' },
          ]} />
          <div className="hero-buttons">
            <Link className="button button-primary" to="/contact">Get Started <span>→</span></Link>
            <a className="button button-dark" href="#services">Explore Services</a>
          </div>
        </section>
      </main>

      <section className="ex-services" id="services" aria-labelledby="ex-services-title">
        <Reveal className="ex-head ex-reveal">
          <div>
            <p className="section-eyebrow">What we do</p>
            <h2 id="ex-services-title">Services built<br />for growth</h2>
          </div>
          <p className="ex-head-copy">Pick a focus area or browse everything. Every service can stand alone or work as part of a bigger plan.</p>
        </Reveal>

        <div className="ex-pills" role="group" aria-label="Filter services">
          {EXPERTISE_FILTERS.map((item) => (
            <button
              key={item.id}
              className={`ex-pill${filter === item.id ? ' is-active' : ''}`}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="ex-status" role="status" aria-live="polite">
          {filter === 'all' ? '' : `${visible.length} ${visible.length === 1 ? 'service' : 'services'}`}
        </p>

        <div className="ex-grid">
          {visible.map((service, i) => (
            <Reveal
              as="article"
              className="ex-card ex-reveal"
              delay={(i % 3) * 70}
              data-category={service.category}
              tabIndex={0}
              key={service.title}
            >
              <div className="ex-card-top">
                <span className="ex-num">{pad(service.number)}</span>
                <span className="ex-tag">{FILTER_LABEL[service.category]}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="ex-list">
                {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <Link className="ex-link" to="/contact" aria-label={`Talk to us about ${service.title}`}>
                Talk to us <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ex-approach" aria-labelledby="ex-approach-title">
        <Reveal className="ex-approach-copy ex-reveal">
          <p className="ex-kicker">Our Approach</p>
          <h2 id="ex-approach-title">Build a system,<br />not just campaigns</h2>
          <p>One-off campaigns fade. We connect brand, website, content and ads into one working system that keeps bringing in the right customers.</p>
          <Link className="button button-primary" to="/#pricing">See Pricing <span aria-hidden="true">→</span></Link>
        </Reveal>
        <ol className="ex-steps">
          {STEPS.map((step, i) => (
            <Reveal as="li" className="ex-step ex-reveal" delay={(i % 4) * 70} key={step.title}>
              <span className="ex-step-num">{pad(i + 1)}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="ex-cta" aria-labelledby="ex-cta-title">
        <Reveal className="ex-cta-card ex-reveal">
          <h2 id="ex-cta-title">Not sure where to start?</h2>
          <p>Tell us about your goals and we will recommend the right mix of services.</p>
          <Link className="button ex-cta-button" to="/contact">Talk to Us <span aria-hidden="true">→</span></Link>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
