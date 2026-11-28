import Reveal from '../../components/Reveal.jsx';
import { Link } from 'react-router-dom';
export default function AboutSection() {
  return (
    <section className="about-section" id="company" aria-labelledby="about-title">
      <Reveal className="about-intro fade-reveal">
        <p className="section-eyebrow">About 29th Media</p>
        <h2 id="about-title">
          <span className="text-dark">29th Media helps ambitious brands grow with clarity and purpose. </span>
          <span className="text-muted">We bring strategy and creative execution together to build distinctive brands and scalable marketing systems.</span>
        </h2>
      </Reveal>
      <div className="about-showcase">
        <Reveal as="figure" className="about-image about-image-one fade-reveal">
          <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85" alt="A professional woman taking part in a collaborative business meeting" loading="lazy" />
        </Reveal>
        <Reveal as="figure" className="about-image about-image-two fade-reveal" delay={100}>
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Colleagues sharing ideas around a meeting table" loading="lazy" />
        </Reveal>
        <Reveal className="about-cta fade-reveal" delay={200}>
          <h3>
            Explore Our
            <br className="desktop-break" />
            {" "}Expertise
          </h3>
          <Link className="button button-primary" to="/expertise">
            Learn More{" "}
            <span>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
