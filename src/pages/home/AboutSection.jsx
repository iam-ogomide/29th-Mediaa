
export default function AboutSection() {
  return (
    <section className="about-section" id="company" aria-labelledby="about-title">
      <div className="about-intro">
        <p className="section-eyebrow">About 29th Media</p>
        <h2 id="about-title">
          <span className="text-dark">At 29th Media, we believe marketing isn’t about selling it’s about connecting. We’re a full-service marketing agency built to help brands grow with</span>
          <span className="text-muted">purpose and data-driven precision. From crafting compelling stories to executing campaigns that convert, we blend strategy to turn attention into action.</span>
        </h2>
      </div>
      <div className="about-showcase">
        <figure className="about-image about-image-one">
          <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85" alt="A professional woman taking part in a collaborative business meeting" loading="lazy" />
        </figure>
        <figure className="about-image about-image-two">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Colleagues sharing ideas around a meeting table" loading="lazy" />
        </figure>
        <div className="about-cta">
          <h3>
            Our Bold and
            <br className="desktop-break" />
            {" "}Brilliant Thinkers
          </h3>
          <a className="button button-primary" href="#works">
            Learn More{" "}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
