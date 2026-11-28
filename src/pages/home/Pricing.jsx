import Reveal from '../../components/Reveal.jsx';

const plans = [
  {
    name: 'Spark', price: '150,000', description: 'For businesses starting their online presence.',
    features: ['8 graphics and 2 short videos monthly', 'Captions and hashtag research', 'One platform: Instagram or Facebook', 'Monthly content calendar'],
  },
  {
    name: 'Grow', price: '250,000', description: 'For growing businesses building consistency.',
    features: ['12 graphics and 4 short videos monthly', 'Captions, hooks and hashtags', 'Instagram plus Facebook or TikTok', 'Monthly content calendar and performance report'],
  },
  {
    name: 'Scale', price: '380,000', description: 'For brands ready to grow their audience.',
    features: ['16 graphics and 6 short videos monthly', 'Copywriting, content strategy and planning', 'Instagram, Facebook and TikTok', 'Community management and monthly reporting'],
  },
  {
    name: 'Dominate', price: '580,000', description: 'For established brands ready to lead.',
    features: ['20 graphics and 8 short videos monthly', 'Copywriting and brand storytelling', 'Instagram, Facebook, TikTok and X', 'Community management and monthly strategy session', 'Priority 48-hour content turnaround', 'Monthly report and account review'],
  },
];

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
        {plans.map((plan, index) => (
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
            <a className="cta" href={`mailto:hello@29thmedia.com?subject=${encodeURIComponent(`${plan.name} content plan enquiry`)}`}>Enquire about {plan.name} <span aria-hidden="true">→</span></a>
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
    </section>
  );
}
