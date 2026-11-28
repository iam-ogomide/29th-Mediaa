
import HeroRotator from '../../components/HeroRotator.jsx';

export default function Hero({ onWatchDemo, demoButtonRef }) {
  return (
    <section className="hero" id="home">
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <a className="announcement" href="#pricing">
        <span>New</span>
        {" "}Explore our content plans{" "}
        <b>→</b>
      </a>
      <HeroRotator variants={[
        { title: <>Build a Brand<br className="desktop-break" /> That Leads</>, copy: 'Strategy and creative execution for ambitious businesses ready to grow.' },
        { title: <>Bold Ideas That<br className="desktop-break" /> Move Your Brand</>, copy: 'We turn sharp strategy and standout creative into results you can measure.' },
        { title: <>Where Creativity<br className="desktop-break" /> Meets Growth</>, copy: 'One partner for branding, content and performance, built around your goals.' },
        { title: <>Marketing That<br className="desktop-break" /> Makes Brands Stand Out</>, copy: 'Purposeful positioning, content and campaigns designed to earn attention.' },
      ]} />
      <div className="hero-buttons">
        <a className="button button-primary" href="mailto:hello@29thmedia.com">
          Get Started{" "}
          <span>→</span>
        </a>
        <button className="button button-dark" id="demo-button" type="button" ref={demoButtonRef} onClick={onWatchDemo}>
          <span className="play-icon">▶</span>
          {" "}Watch Demo
        </button>
      </div>
      <div className="stats-stage" aria-label="29th Media company highlights">
        <article className="team-card visual-card">
          <div className="team-photo" role="img" aria-label="Two marketing colleagues collaborating">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
              alt=""
              loading="eager"
            />
            <div className="photo-overlay" />
          </div>
        </article>
        <div className="team-pill">
          <span />
          Marketing Team
        </div>
        <article className="client-card stat-card">
          <strong>Brand</strong>
          <p>
            Positioning
            <br />
            and Identity
          </p>
        </article>
        <article className="trust-card stat-card">
          <h2>
            Trusted{" "}
            &amp;
            <br />
            Transparent
            <br />
            Growth
          </h2>
          <div className="shield-art">
            <div className="shield-lock">
              <span />
            </div>
          </div>
        </article>
        <article className="success-card stat-card">
          <strong>Content</strong>
          <p>
            Stories and campaigns
            <br />
            built for your audience
          </p>
          <div className="bar-chart" aria-hidden="true">
            <i style={{ '--bar': '65%' }} />
            <i style={{ '--bar': '43%' }} />
            <i className="highlight-bar" style={{ '--bar': '100%' }} />
            <i style={{ '--bar': '61%' }} />
          </div>
        </article>
        <article className="global-card stat-card">
          <strong>Digital</strong>
          <p>Experiences built for growth</p>
          <div className="country-tags">
            <span>Nigeria</span>
            <span>Global</span>
          </div>
          <div className="globe-art" aria-hidden="true">
            <div className="globe-latitude lat-one" />
            <div className="globe-latitude lat-two" />
            <div className="globe-longitude" />
            <div className="globe-continent" />
          </div>
        </article>
      </div>
    </section>
  );
}
