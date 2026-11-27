import { useState } from 'react';
import Reveal from '../../components/Reveal.jsx';

// One item open at a time; clicking the open item closes it.
export default function Approach() {
  const [open, setOpen] = useState(1);
  const toggle = (i) => setOpen((current) => (current === i ? null : i));

  return (
    <section className="approach-section" id="approach" aria-labelledby="approach-title">
      <Reveal className="approach-copy fade-reveal">
        <div className="approach-eyebrow">
          <span className="approach-eyebrow-icon" aria-hidden="true">♧</span>
          <span>Business 🌿 Approach</span>
        </div>
        <h2 id="approach-title">
          How We Take Your
          <br className="approach-desktop-break" />
          {" "}Business To The
          <br className="approach-desktop-break" />
          {" "}Next Level
        </h2>
        <p>We are a digital marketing agency with expertise, and we’re on a mission to help you take the next step in your business.</p>
        <a className="approach-all-services" href="#services">
          View All Services{" "}
          <span aria-hidden="true">⊙</span>
        </a>
      </Reveal>
      <Reveal className="approach-accordion fade-reveal" data-accordion>
        <article className={`approach-item${open === 0 ? ' is-open' : ''}`}>
          <h3>
            <button type="button" className="approach-trigger" id="approach-trigger-brand" aria-expanded={open === 0} onClick={() => toggle(0)} aria-controls="approach-panel-brand">
              <span>Brand Identity</span>
              <span className="approach-chevron" aria-hidden="true">›</span>
            </button>
          </h3>
          <div className="approach-panel" id="approach-panel-brand" role="region" aria-labelledby="approach-trigger-brand">
            <div className="approach-panel-inner">
              <p>Build a distinct and memorable brand with a clear voice, thoughtful visuals and a consistent identity that connects with your audience.</p>
              <div className="approach-visual brand-visual">
                <span className="brand-monogram">29.</span>
                <span className="visual-caption">Distinctive by design</span>
              </div>
            </div>
          </div>
        </article>
        <article className={`approach-item${open === 1 ? ' is-open' : ''}`}>
          <h3>
            <button type="button" className="approach-trigger" id="approach-trigger-websites" aria-expanded={open === 1} onClick={() => toggle(1)} aria-controls="approach-panel-websites">
              <span>Websites</span>
              <span className="approach-chevron" aria-hidden="true">›</span>
            </button>
          </h3>
          <div className="approach-panel" id="approach-panel-websites" role="region" aria-labelledby="approach-trigger-websites">
            <div className="approach-panel-inner">
              <p>We strive to develop real-world web solutions that are ideal for small to large projects with bespoke project requirements.</p>
              <div className="approach-visual website-visual">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85" alt="Laptop displaying a modern website design" loading="lazy" />
                <span className="responsive-pill">Responsive</span>
              </div>
            </div>
          </div>
        </article>
        <article className={`approach-item${open === 2 ? ' is-open' : ''}`}>
          <h3>
            <button type="button" className="approach-trigger" id="approach-trigger-seo" aria-expanded={open === 2} onClick={() => toggle(2)} aria-controls="approach-panel-seo">
              <span>SEO</span>
              <span className="approach-chevron" aria-hidden="true">›</span>
            </button>
          </h3>
          <div className="approach-panel" id="approach-panel-seo" role="region" aria-labelledby="approach-trigger-seo">
            <div className="approach-panel-inner">
              <p>Improve your visibility in search, reach the right people and turn relevant searches into meaningful traffic and enquiries.</p>
              <div className="approach-visual seo-visual">
                <span className="seo-search">⌕</span>
                <span className="seo-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="visual-caption">Be easier to find</span>
              </div>
            </div>
          </div>
        </article>
        <article className={`approach-item${open === 3 ? ' is-open' : ''}`}>
          <h3>
            <button type="button" className="approach-trigger" id="approach-trigger-shopify" aria-expanded={open === 3} onClick={() => toggle(3)} aria-controls="approach-panel-shopify">
              <span>Shopify</span>
              <span className="approach-chevron" aria-hidden="true">›</span>
            </button>
          </h3>
          <div className="approach-panel" id="approach-panel-shopify" role="region" aria-labelledby="approach-trigger-shopify">
            <div className="approach-panel-inner">
              <p>Launch and grow your online store with a streamlined shopping experience designed to make browsing and buying feel effortless.</p>
              <div className="approach-visual shopify-visual">
                <span className="shopify-bag">S</span>
                <span className="visual-caption">Your store, made simple</span>
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
