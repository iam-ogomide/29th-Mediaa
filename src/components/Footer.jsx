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

const WORDMARK = '29th Media'.split('');

// Giant footer wordmark: letters rise from the baseline one after another when it scrolls into view.
function Wordmark() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      el?.classList.add('is-in');
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('is-in');
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Hovering sends a ripple through the letters, centred on the pointer.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const letters = [...el.querySelectorAll('.wordmark-letter')];
    let pointerX = null;
    let frame = 0;

    const tick = (time) => {
      const rect = el.getBoundingClientRect();
      const amp = rect.width * 0.035;
      const sigma = rect.width * 0.2;
      letters.forEach((letter, i) => {
        const box = letter.getBoundingClientRect();
        const dist = box.left + box.width / 2 - pointerX;
        const envelope = Math.exp(-((dist / sigma) ** 2));
        const wave = Math.sin(time / 380 - dist / (rect.width * 0.07));
        letter.style.setProperty('--wave', (amp * envelope * (0.55 + 0.45 * wave)).toFixed(2));
      });
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      pointerX = event.clientX;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      letters.forEach((letter) => letter.style.setProperty('--wave', 0));
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="footer-wordmark" ref={ref} role="img" aria-label="29th Media">
      <div className="wordmark-glow" aria-hidden="true" />
      <div className="wordmark-letters" aria-hidden="true">
        {WORDMARK.map((char, i) => (
          char === ' '
            ? <span className="wordmark-space" key={i} />
            : <span className="wordmark-letter" key={i} style={{ '--i': i }}>{char}</span>
        ))}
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
          <div className="footer-intro">
            <Link className="footer-logo" to="/" aria-label="29th Media home">
              <img src="/logo.png" alt="29th Media" />
            </Link>
            <p className="footer-description">We help ambitious brands grow through strategy, creativity and meaningful digital experiences.</p>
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
          </div>

          <nav className="footer-column" aria-label="Main pages">
            <h3>Main Pages</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">Company</Link></li>
              <li><Link to="/#works">Works</Link></li>
              <li><Link to="/#services">Services</Link></li>
              <li><Link to="/expertise">Expertise</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              {/* <li><Link to="/blog">Resources</Link></li> */}
              
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Inner pages">
            <h3>Resources</h3>
            <ul>
              <li><a href="/Twenty9th-Media-Brochure.pdf" target="_blank" rel="noopener noreferrer">Our Brochure</a></li>
              <li><a href="/about">Why choose 29th Media</a></li>
              <li><a href="/blog">Insight</a></li>
              <li><a href="#">Templates</a></li>
              <li><a href="#">Ebooks, guides and more</a></li>
              <li><Link to="#">AI Prompts</Link></li>
              {/* <li><Link to="/faq">FAQs</Link></li> */}
            </ul>
          </nav>

          

          <section className="footer-column" aria-label="Social media">
            <h3>Social Media</h3>
            <div className="social-links">
              <a href="https://www.facebook.com/29thmedia" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.youtube.com/@29thtv" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <path d="M10 8.5v7l6-3.5z" fill="#080d0d" />
                </svg>
              </a>
              <a href="https://x.com/weare29thmedia" target="_blank" rel="noopener noreferrer" aria-label="X">𝕏</a>
              <a href="https://linkedin.com/company/weare29thmedia" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.5 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM3 8h3v13H3zm5 0h3v1.8A4.2 4.2 0 0 1 14.7 8c3 0 4.3 1.9 4.3 5v8h-3v-7.5c0-1.8-.5-2.8-2.1-2.8-1.8 0-2.9 1.3-2.9 3.2V21H8z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/weare29thmedia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.2 2.5h9.6a4.7 4.7 0 0 1 4.7 4.7v9.6a4.7 4.7 0 0 1-4.7 4.7H7.2a4.7 4.7 0 0 1-4.7-4.7V7.2a4.7 4.7 0 0 1 4.7-4.7Zm0 2.1a2.6 2.6 0 0 0-2.6 2.6v9.6a2.6 2.6 0 0 0 2.6 2.6h9.6a2.6 2.6 0 0 0 2.6-2.6V7.2a2.6 2.6 0 0 0-2.6-2.6H7.2Zm4.8 2.8a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 2.1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
                </svg>
              </a>
              <a href="https://www.tiktok.com/@weare29thmedia" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 3h3c.2 2.1 1.3 3.4 3.5 3.7v3a8 8 0 0 1-3.5-1.1v6.8a5.6 5.6 0 1 1-4.8-5.5V13a2.5 2.5 0 1 0 1.8 2.4z" />
                </svg>
              </a>
            </div>
          </section>
        </div>

        <div className="footer-legal">
          <div><a href="#">Privacy policy</a></div>
          <div className="copyright">
            © Copyright 2026 | Design &amp; Developed By <strong>29th Media</strong> 
          </div>
          <div className="terms"><a href="#">Terms of Use</a></div>
        </div>
      </div>

      <Wordmark />
    </footer>
  );
}
