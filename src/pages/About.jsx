import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import './About.css';

export default function About() {
  usePageTitle("About \u2014 29th Media", "29th Media is a full-service marketing agency that helps brands grow with purpose and data-driven precision.");

  return (
    <>
      <main className="page-shell ab-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />
      <section className="ab-hero" id="top">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <span className="ab-pill">About 29th Media</span>
        <HeroRotator variants={[
          { title: <>Marketing that connects,<br className="desktop-break" /> not just sells</>, copy: 'We are a full-service agency helping brands grow with purpose and data-driven precision.' },
          { title: <>People first,<br className="desktop-break" /> results always</>, copy: 'Behind every campaign is a team that listens closely and builds around your goals.' },
          { title: <>Built on strategy,<br className="desktop-break" /> driven by craft</>, copy: 'We blend sharp thinking with creative execution to make brands impossible to ignore.' },
          { title: <>Growth you can<br className="desktop-break" /> measure</>, copy: 'Clear reporting and honest numbers, so you always know what your marketing is delivering.' },
        ]} />
        <div className="hero-buttons">
          <a className="button button-primary" href="mailto:hello@29thmedia.com">
            Work With Us{" "}
            <span>→</span>
          </a>
          <a className="button button-dark" href="#team">Explore Our Expertise</a>
        </div>
        <div className="ab-hero-band">
          <figure className="ab-tile ab-tile-photo">
            <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85" alt="A professional woman taking part in a collaborative business meeting" loading="eager" />
          </figure>
          <div className="ab-tile ab-tile-accent">
            <strong>
              Strategy
              <br />
              Creativity
              <br />
              Growth
            </strong>
            <p>The engine behind every bold idea we ship.</p>
          </div>
          <figure className="ab-tile ab-tile-photo">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Colleagues sharing ideas around a meeting table" loading="eager" />
          </figure>
        </div>
      </section>
      </main>

    <section className="ab-mission" aria-labelledby="mission-title">
      <Reveal as="div" className="ab-mission-intro ab-reveal">
        <p className="section-eyebrow">Who We Are</p>
        <h2 id="mission-title">
          <span className="text-dark">We help ambitious businesses find clarity, stand apart and grow. </span>
          <span className="text-muted">Our work combines strategic thinking with creative execution, shaped around meaningful business outcomes.</span>
        </h2>
      </Reveal>
      <div className="ab-mission-cards">
        <Reveal as="article" delay={70} className="ab-mission-card ab-reveal">
          <span className="ab-card-label">Our Mission</span>
          <h3>Turn attention into action</h3>
          <p>To help ambitious brands tell honest stories and turn the people who notice them into people who stay.</p>
        </Reveal>
        <Reveal as="article" delay={140} className="ab-mission-card ab-mission-card-dark ab-reveal">
          <span className="ab-card-label">Our Vision</span>
          <h3>Fuel the next generation of brands</h3>
          <p>A world where bold ideas get the strategy, craft and momentum they deserve, whatever the size of the team behind them.</p>
        </Reveal>
      </div>
    </section>

    <section className="ab-stats" aria-labelledby="stats-title">
      <Reveal as="div" delay={210} className="ab-section-head ab-reveal">
        <h2 id="stats-title">
          Built for
          <br />
          lasting growth
        </h2>
        <p>
          Strategy, creativity, and growth -
          <br className="desktop-break" />
          {" "}the engine for every bold idea.
        </p>
      </Reveal>
      <div className="ab-stats-grid">
        <Reveal as="article" className="number-card number-card-primary ab-reveal">
          <div className="number-value">
            <strong>Brand</strong>
          </div>
          <p>Positioning and identity that make your business distinctive.</p>
        </Reveal>
        <Reveal as="article" delay={70} className="number-card number-card-light ab-reveal">
          <div className="number-value">
            <strong>Digital</strong>
          </div>
          <p>Websites and experiences designed around your audience.</p>
        </Reveal>
        <Reveal as="article" delay={140} className="number-card number-card-dark ab-reveal">
          <div className="number-value">
            <strong>Content</strong>
          </div>
          <p>Stories, design and video that connect with customers.</p>
        </Reveal>
        <Reveal as="article" delay={210} className="number-card ab-card-purple ab-reveal">
          <div className="number-value">
            <strong>Growth</strong>
          </div>
          <p>Marketing and measurement focused on business goals.</p>
        </Reveal>
      </div>
    </section>

    <section className="ab-values" aria-labelledby="values-title">
      <Reveal as="div" className="ab-values-head ab-reveal">
        <p className="section-eyebrow">What We Stand For</p>
        <h2 id="values-title">
          Values that shape
          <br className="desktop-break" />
          {" "}every project
        </h2>
      </Reveal>
      <div className="ab-values-grid">
        <Reveal as="article" delay={70} className="ab-value ab-reveal" tabIndex={0}>
          <span className="ab-value-num">01</span>
          <h3>Be genuine</h3>
          <p>We act like part of your team, not a distant vendor. Honest updates, proactive communication, no surprises.</p>
        </Reveal>
        <Reveal as="article" delay={140} className="ab-value ab-reveal" tabIndex={0}>
          <span className="ab-value-num">02</span>
          <h3>Lead with data</h3>
          <p>Creative instincts matter, but numbers decide. We measure what we do and show you what moved.</p>
        </Reveal>
        <Reveal as="article" delay={210} className="ab-value ab-reveal" tabIndex={0}>
          <span className="ab-value-num">03</span>
          <h3>Stay transparent</h3>
          <p>Clear scope, clear pricing, clear reporting. You always know what is happening and what comes next.</p>
        </Reveal>
        <Reveal as="article" className="ab-value ab-reveal" tabIndex={0}>
          <span className="ab-value-num">04</span>
          <h3>Keep it bold</h3>
          <p>Safe work is forgettable. We push for ideas that earn attention and are built to convert it.</p>
        </Reveal>
      </div>
    </section>

    <section className="ab-journey" aria-labelledby="journey-title">
      <Reveal as="div" delay={70} className="ab-journey-head ab-reveal">
        <p className="ab-kicker">Our Process</p>
        <h2 id="journey-title">
          How we
          <br />
          work
        </h2>
      </Reveal>
      <ol className="ab-timeline">
        <Reveal as="li" delay={140} className="ab-timeline-item ab-reveal">
          <span className="ab-year">01</span>
          <div>
            <h3>Decode</h3>
            <p>Understand the market, audience and opportunities for your brand.</p>
          </div>
        </Reveal>
        <Reveal as="li" delay={210} className="ab-timeline-item ab-reveal">
          <span className="ab-year">02</span>
          <div>
            <h3>Design</h3>
            <p>Develop the strategy and creative direction for your goals.</p>
          </div>
        </Reveal>
        <Reveal as="li" className="ab-timeline-item ab-reveal">
          <span className="ab-year">03</span>
          <div>
            <h3>Deploy</h3>
            <p>Bring the work to life across the right channels.</p>
          </div>
        </Reveal>
        <Reveal as="li" delay={70} className="ab-timeline-item ab-reveal">
          <span className="ab-year">04</span>
          <div>
            <h3>Dominate</h3>
            <p>Refine and scale the work as your brand grows.</p>
          </div>
        </Reveal>
      </ol>
    </section>

    <section className="ab-team" id="team" aria-labelledby="team-title">
      <Reveal as="div" delay={140} className="ab-team-head ab-reveal">
        <p className="section-eyebrow">Our Expertise</p>
        <h2 id="team-title">
          Ideas built
          <br className="desktop-break" />
          {" "}for impact
        </h2>
      </Reveal>
      <div className="ab-team-grid">
        <Reveal as="article" delay={210} className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-1" aria-hidden="true">01</div>
          <h3>Brand Strategy</h3>
          <p>Positioning and identity</p>
        </Reveal>
        <Reveal as="article" className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-2" aria-hidden="true">02</div>
          <h3>Digital Experiences</h3>
          <p>Design and development</p>
        </Reveal>
        <Reveal as="article" delay={70} className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-3" aria-hidden="true">03</div>
          <h3>Content</h3>
          <p>Creative and video production</p>
        </Reveal>
        <Reveal as="article" delay={140} className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-4" aria-hidden="true">04</div>
          <h3>Growth Marketing</h3>
          <p>Campaigns and measurement</p>
        </Reveal>
      </div>
    </section>

    <section className="ab-cta" aria-labelledby="cta-title">
      <Reveal as="div" delay={210} className="ab-cta-card ab-reveal">
        <h2 id="cta-title">Ready to build something bold?</h2>
        <p>Tell us where your brand is headed and we will map out how to get there.</p>
        <a className="button ab-cta-button" href="mailto:hello@29thmedia.com?subject=Let's%20get%20started">
          Get Started{" "}
          <span aria-hidden="true">→</span>
        </a>
      </Reveal>
    </section>

      <Footer />
    </>
  );
}
