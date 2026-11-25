import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import CountUp from '../components/CountUp.jsx';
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
          <a className="button button-dark" href="#team">Meet the Team</a>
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
          <span className="text-dark">We believe marketing isn’t about selling, it’s about connecting. Our team blends strategy, design and data to build campaigns people actually care about.</span>
          <span className="text-muted">Every project starts with listening, and ends with results you can measure.</span>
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
          Proof in
          <br />
          the Numbers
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
            <CountUp target={100} suffix="+" />
          </div>
          <p>Esteemed clients and partners who trust us with their brand.</p>
        </Reveal>
        <Reveal as="article" delay={70} className="number-card number-card-light ab-reveal">
          <div className="number-value">
            <CountUp target={98} suffix="%" />
          </div>
          <p>Campaigns that have achieved their success targets.</p>
        </Reveal>
        <Reveal as="article" delay={140} className="number-card number-card-dark ab-reveal">
          <div className="number-value">
            <CountUp target={20} suffix="+" />
          </div>
          <p>Global enterprises driving innovation with us.</p>
        </Reveal>
        <Reveal as="article" delay={210} className="number-card ab-card-purple ab-reveal">
          <div className="number-value">
            <CountUp target={500} suffix="k" />
          </div>
          <p>Users reached through the campaigns we have launched.</p>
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
        <p className="ab-kicker">Our Journey</p>
        <h2 id="journey-title">
          How we got
          <br />
          here
        </h2>
      </Reveal>
      <ol className="ab-timeline">
        <Reveal as="li" delay={140} className="ab-timeline-item ab-reveal">
          <span className="ab-year">2019</span>
          <div>
            <h3>29th Media is founded</h3>
            <p>A small team with a simple idea: marketing works best when it feels like a conversation.</p>
          </div>
        </Reveal>
        <Reveal as="li" delay={210} className="ab-timeline-item ab-reveal">
          <span className="ab-year">2021</span>
          <div>
            <h3>First global clients</h3>
            <p>We opened our doors to international brands and built the processes to serve them well.</p>
          </div>
        </Reveal>
        <Reveal as="li" className="ab-timeline-item ab-reveal">
          <span className="ab-year">2023</span>
          <div>
            <h3>Automation and analytics</h3>
            <p>We added marketing automation and real-time reporting to every plan.</p>
          </div>
        </Reveal>
        <Reveal as="li" delay={70} className="ab-timeline-item ab-reveal">
          <span className="ab-year">2025</span>
          <div>
            <h3>Half a million users reached</h3>
            <p>Today we run campaigns across more than twenty enterprises worldwide.</p>
          </div>
        </Reveal>
      </ol>
    </section>

    <section className="ab-team" id="team" aria-labelledby="team-title">
      <Reveal as="div" delay={140} className="ab-team-head ab-reveal">
        <p className="section-eyebrow">The Team</p>
        <h2 id="team-title">
          Our bold and
          <br className="desktop-break" />
          {" "}brilliant thinkers
        </h2>
      </Reveal>
      <div className="ab-team-grid">
        <Reveal as="article" delay={210} className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-1" aria-hidden="true">AO</div>
          <h3>Ada Okafor</h3>
          <p>Founder &amp; CEO</p>
        </Reveal>
        <Reveal as="article" className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-2" aria-hidden="true">DB</div>
          <h3>Daniel Brooks</h3>
          <p>Head of Strategy</p>
        </Reveal>
        <Reveal as="article" delay={70} className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-3" aria-hidden="true">SM</div>
          <h3>Sarah Mitchell</h3>
          <p>Creative Director</p>
        </Reveal>
        <Reveal as="article" delay={140} className="ab-member ab-reveal">
          <div className="ab-avatar ab-avatar-4" aria-hidden="true">AJ</div>
          <h3>Amara James</h3>
          <p>Head of Growth</p>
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
