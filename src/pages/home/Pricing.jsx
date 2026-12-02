import Reveal from '../../components/Reveal.jsx';
import { Link } from 'react-router-dom';
import { PLANS } from '../../data/pricing.js';

export default function Pricing() {
  return (
    <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
      <div className="backdrop-word" aria-hidden="true">PRICING</div>
      <Reveal as="header" className="hero pricing-hero fade-reveal">
        <span className="eyebrow">Our Plans</span>
        <h2 id="pricing-title">Content plans<br />for every stage</h2>
        <p>Monthly content packages managed by our team. Posting and scheduling start with Scale. Advertising spend and on-location shoot logistics are billed separately.</p>
      </Reveal>
      <section className="plans" aria-label="Content plans">
        {PLANS.map((plan, index) => (
          <Reveal as="article" className={`plan-card fade-reveal${plan.name === 'Scale' ? ' featured' : ''}`} delay={index * 70} key={plan.name}>
            <div className="card-top">
              <div className="price">
                <span className="currency">₦</span>
                <span className="amount">{plan.price}</span>
                <span className="period">/month</span>
              </div>
            </div>
            <h2>{plan.name}</h2>
            <p className="description">{plan.description}</p>
            <Link className="cta" to="/contact">Enquire about {plan.name} <span aria-hidden="true">→</span></Link>
            <h3 className="features-title">What's included</h3>
            <ul className="features">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span className="check"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.2 2.8 2.7 6.2-6" /></svg></span>
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>
      <div className="pricing-more">
        <Link className="button button-primary" to="/pricing">Compare all plans <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
