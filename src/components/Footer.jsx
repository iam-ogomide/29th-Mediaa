import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const TICKER_ITEMS = [0, 1, 2, 3];
const DEFAULT_NOTE = 'No spam, Just valued update.';

function TickerGroup() {
  return (
    <div className="ticker-group">
      {TICKER_ITEMS.map((i) => (
        <Fragment key={i}>
          <span>Let's Get Started</span><span className="ticker-star">*</span>
        </Fragment>
      ))}
    </div>
  );
}

function Ticker({ variant }) {
  return (
    <div className={`ticker ticker--${variant}`}>
      <div className="ticker-track">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [thanks, setThanks] = useState(false);
  const inputRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Connect this handler to your mailing-list provider or backend when you are ready to collect subscriptions.
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!inputRef.current.checkValidity()) {
      inputRef.current.reportValidity();
      return;
    }
    setThanks(true);
    setEmail('');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setThanks(false), 4000);
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="ticker-stage" aria-hidden="true">
        <Ticker variant="accent" />
        <Ticker variant="black" />
      </div>

      <div className="footer-main">
        <div className="footer-content">
          <section className="newsletter">
            <h2>Sign up for our<br />newsletter today.</h2>
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <input
                ref={inputRef}
                type="email"
                placeholder="Your email"
                aria-label="Your email address"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit">Subscribe</button>
            </form>
            <p
              className="newsletter-note"
              role="status"
              aria-live="polite"
              style={thanks ? { color: 'var(--accent)' } : undefined}
            >
              {thanks ? 'Thanks for subscribing!' : DEFAULT_NOTE}
            </p>
          </section>

          <nav className="footer-column" aria-label="Main pages">
            <h3>Main Pages</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">Company</Link></li>
              <li><Link to="/#works">Works</Link></li>
              <li><Link to="/#services">Services</Link></li>
              <li><Link to="/expertise">Expertise</Link></li>
              <li><Link to="/#pricing">Pricing</Link></li>
              <li><Link to="/blog">Resources</Link></li>
              <li><a href="#">Career</a></li>
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Inner pages">
            <h3>Inner Pages</h3>
            <ul>
              <li><a href="#">Works Details</a></li>
              <li><a href="#">Resource Details</a></li>
              <li><a href="#">Pricing Details</a></li>
              <li><a href="#">Service Details</a></li>
              <li><a href="#">Career Details</a></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Utility pages">
            <h3>Utility Pages</h3>
            <ul>
              <li><a href="#">License</a></li>
              <li><a href="#">Change Log</a></li>
              <li><a href="#">Style Guide</a></li>
              <li><a href="#">Password</a></li>
              <li><a href="#">Coming Soon</a></li>
              <li><a href="mailto:hello@29thmedia.com?subject=Request%20a%20demo">Request a Demo</a></li>
              <li><a href="#">404</a></li>
            </ul>
          </nav>

          <section className="footer-column" aria-label="Social media">
            <h3>Social Media</h3>
            <div className="social-links">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="X">𝕏</a>
              <a href="#" className="instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.2 2.5h9.6a4.7 4.7 0 0 1 4.7 4.7v9.6a4.7 4.7 0 0 1-4.7 4.7H7.2a4.7 4.7 0 0 1-4.7-4.7V7.2a4.7 4.7 0 0 1 4.7-4.7Zm0 2.1a2.6 2.6 0 0 0-2.6 2.6v9.6a2.6 2.6 0 0 0 2.6 2.6h9.6a2.6 2.6 0 0 0 2.6-2.6V7.2a2.6 2.6 0 0 0-2.6-2.6H7.2Zm4.8 2.8a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 2.1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
                </svg>
              </a>
            </div>
          </section>
        </div>

        <div className="footer-legal">
          <div><a href="#">Privacy policy</a></div>
          <div className="copyright">
            © Copyright 2025 | Design &amp; Developed By <strong>Flomio Studio</strong> - <a href="#">License</a> | Powered By <strong>Webflow</strong>
          </div>
          <div className="terms"><a href="#">Terms of Use</a></div>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        <span>29th Me...</span>
      </div>
    </footer>
  );
}
