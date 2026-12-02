import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { PLANS } from '../data/pricing.js';
import './Pricing.css';

const COMPARISON = [
  { label: 'Monthly price', value: (plan) => `₦${plan.price}` },
  { label: 'Static graphics / month', value: (plan) => plan.graphics },
  { label: 'Reels / short videos', value: (plan) => plan.videos },
  { label: 'Platforms covered', value: (plan) => plan.platforms },
  { label: 'Community management', value: (plan) => ({ Spark: 'Not listed', Grow: 'Not listed', Scale: 'Comments & DMs', Dominate: 'Full' })[plan.name] },
  { label: 'Monthly reporting', value: (plan) => ({ Spark: 'Not listed', Grow: 'Performance report', Scale: 'Performance report', Dominate: 'Report & account review' })[plan.name] },
  { label: 'Posting & scheduling', value: (plan) => (plan.name === 'Scale' || plan.name === 'Dominate' ? 'Included' : 'Not included') },
];

export default function Pricing() {
  usePageTitle('Pricing — 29th Media', 'Explore monthly content packages for every stage of your business, from Spark to Dominate.');

  return (
    <>
      <main>
        <div className="page-shell pricing-page-shell">
          <div className="ambient ambient-left" />
          <div className="ambient ambient-bottom" />
          <span className="spark spark-left" aria-hidden="true" />
          <span className="spark spark-right" aria-hidden="true" />
          <Navbar />
          <section className="pricing-page-hero">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <span className="pricing-page-badge">Our Packages</span>
            <h1>Content that grows<br className="desktop-break" /> with your business</h1>
            <p className="hero-copy">From first post to market leader, find a content plan built for where you are and where you want to go.</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#packages">Explore Plans <span aria-hidden="true">→</span></a>
              <a className="button button-dark" href="#compare">Compare Plans</a>
            </div>
          </section>
        </div>

        <section className="pricing-page-packages" id="packages" aria-labelledby="packages-title">
          <div className="pricing-page-wrap">
            <Reveal className="pricing-page-heading fade-reveal">
              <div><p className="section-eyebrow">Our plans</p><h2 id="packages-title">A plan for<br />every stage</h2></div>
              <p>Every package is managed by the 29th Media team, from concept and design to content planning. All plans are monthly retainers priced in Nigerian Naira.</p>
            </Reveal>
            <div className="pricing-page-grid">
              {PLANS.map((plan, index) => (
                <Reveal as="article" id={`plan-${plan.name.toLowerCase()}`} className={`pricing-page-card fade-reveal${plan.name === 'Scale' ? ' is-featured' : ''}`} delay={index * 70} key={plan.name}>
                  <div className="pricing-card-label">{plan.name === 'Scale' ? 'Most popular' : `0${index + 1} / Content plan`}</div>
                  <h3>{plan.name}</h3>
                  <p className="pricing-card-description">{plan.description}</p>
                  <p className="pricing-card-price">₦{plan.price}<span> / month</span></p>
                  <Link className="pricing-card-button" to="/contact">Enquire about {plan.name} <span aria-hidden="true">→</span></Link>
                  <h4>What's included</h4>
                  <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing-compare" id="compare" aria-labelledby="compare-title">
          <div className="pricing-page-wrap">
            <Reveal className="pricing-page-heading fade-reveal">
              <div><p className="pricing-kicker">The details</p><h2 id="compare-title">Compare the plans</h2></div>
              <p>See the essentials side by side, then choose the level of support that works for your business.</p>
            </Reveal>
            <div className="pricing-table-scroll" role="region" aria-label="Plan comparison" tabIndex={0}>
              <table className="pricing-table">
                <caption className="pricing-sr-only">Monthly content package comparison</caption>
                <thead><tr><th scope="col">Feature</th>{PLANS.map((plan) => <th scope="col" key={plan.name}>{plan.name}{plan.name === 'Scale' && <span> ★</span>}</th>)}</tr></thead>
                <tbody>{COMPARISON.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{PLANS.map((plan) => <td key={plan.name}>{row.value(plan)}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="pricing-scroll-hint">Scroll to compare all plans.</p>
          </div>
        </section>

        <section className="pricing-guide" aria-labelledby="guide-title">
          <div className="pricing-page-wrap">
            <Reveal className="pricing-page-heading fade-reveal">
              <div><p className="section-eyebrow">Find your fit</p><h2 id="guide-title">Which plan is<br />right for you?</h2></div>
              <p>Not sure where to start? Here is a quick guide based on where your business is right now.</p>
            </Reveal>
            <div className="pricing-guide-grid">
              {PLANS.map((plan, index) => (
                <Reveal as="article" className="pricing-guide-card fade-reveal" delay={index * 70} key={plan.name}>
                  <span>0{index + 1} / {plan.name}</span>
                  <h3>{plan.guideTitle}</h3>
                  <p>{plan.guide}</p>
                  <a href={`#plan-${plan.name.toLowerCase()}`}>Explore {plan.name} <span aria-hidden="true">→</span></a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing-notes" aria-labelledby="notes-title">
          <div className="pricing-page-wrap pricing-notes-layout">
            <div><p className="pricing-kicker">Good to know</p><h2 id="notes-title">The important<br />details</h2></div>
            <ul>
              <li>Advertising spend, including boosted posts and paid ads, is not included in any package.</li>
              <li>On-location video shoot logistics are billed separately for all packages.</li>
              <li>Posting and scheduling to platforms is included from the Scale package upward.</li>
              <li>Have custom or enterprise requirements? <Link to="/contact">Talk to us</Link> about a tailored package.</li>
            </ul>
          </div>
          <div className="pricing-page-wrap pricing-final-cta">
            <h2>Ready to make your<br />brand impossible to ignore?</h2>
            <p>Tell us where you want to go. We’ll help you find the right plan.</p>
            <Link className="button" to="/contact">Get Started <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
