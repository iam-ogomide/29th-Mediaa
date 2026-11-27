import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { POSTS, BLOG_CATEGORIES } from '../data/posts.js';
import './Blog.css';

const PAGE_SIZE = 6;
const fmtDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

// Photo with a coloured placeholder behind it. If the photo fails to load it is dropped.
function Cover({ post, className = '' }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className={`bl-cover ${className}`.trim()} data-category={post.category}>
      {post.image && !broken && <img src={post.image} alt="" loading="lazy" onError={() => setBroken(true)} />}
    </span>
  );
}

function Meta({ post }) {
  return (
    <div className="bl-meta">
      <span className="bl-meta-left"><span>{fmtDate(post.date)}</span><i aria-hidden="true"></i><span>{post.readTime} min read</span></span>
      <span className="bl-chip">{post.category}</span>
    </div>
  );
}

function PostModal({ post, onClose }) {
  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    const trigger = document.activeElement;
    document.body.classList.add('bl-locked');
    panelRef.current?.focus();
    return () => {
      document.body.classList.remove('bl-locked');
      if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setNote('');
  }, [post.id]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') { onClose(); return; }
      if (event.key !== 'Tab') return;
      // Keep keyboard focus inside the dialog.
      const focusable = [...panelRef.current.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNote('Link copied');
    } catch {
      setNote('Press Ctrl+C to copy the link from the address bar');
    }
  }

  return (
    <div
      className="bl-modal is-open"
      id="blModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blModalTitle"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="bl-modal-panel" id="blModalPanel" tabIndex={-1} ref={panelRef}>
        <button className="bl-modal-close" id="blModalClose" type="button" aria-label="Close article" onClick={onClose}>×</button>
        <div className="bl-modal-scroll" ref={scrollRef}>
          <Cover post={post} className="bl-modal-cover" />
          <div className="bl-modal-body">
            <div className="bl-meta">
              <span className="bl-chip">{post.category}</span>
              <span>{fmtDate(post.date)}</span><i aria-hidden="true"></i><span>{post.readTime} min read</span>
            </div>
            <h2 id="blModalTitle">{post.title}</h2>
            <p className="bl-byline">By {post.author}</p>
            <p className="bl-lead">{post.excerpt}</p>
            <div className="bl-article">
              {post.body.map((line, i) => (line.startsWith('## ')
                ? <h4 key={i}>{line.slice(3)}</h4>
                : <p key={i}>{line}</p>))}
            </div>
            <div className="bl-takeaways">
              <h4>Key takeaways</h4>
              <ul>{post.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="bl-modal-actions">
              <Link className="button button-primary" to="/contact">Talk to Us <span aria-hidden="true">→</span></Link>
              <button className="bl-copy" type="button" onClick={copyLink}>Copy link</button>
              <span className="bl-copy-note" role="status" aria-live="polite">{note}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Blog() {
  usePageTitle('Blog — 29th Media', 'Practical advice on branding, content, SEO, email and growth from the 29th Media team.');

  const { hash, pathname, search } = useLocation();
  const navigate = useNavigate();
  const [category, setCategory] = useState('All');
  const [term, setTerm] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);
  const [animateFrom, setAnimateFrom] = useState(0);
  const gridRef = useRef(null);

  const openId = hash.slice(1);
  const openPost = POSTS.find((p) => p.id === openId) || null;
  const open = (id) => navigate({ pathname, search, hash: `#${id}` }, { replace: true });
  const close = () => navigate({ pathname, search }, { replace: true });

  const q = term.trim().toLowerCase();
  const list = POSTS.filter((p) => (category === 'All' || p.category === category)
    && (!q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)));
  const visible = list.slice(0, shown);
  const [first, second, third] = POSTS;

  const pick = (c) => { setCategory(c); setShown(PAGE_SIZE); setAnimateFrom(0); };
  const loadMore = () => {
    const before = shown;
    setAnimateFrom(before);
    setShown(before + PAGE_SIZE);
    requestAnimationFrame(() => {
      gridRef.current?.querySelectorAll('.bl-card')[before]?.querySelector('.bl-open')?.focus({ preventScroll: true });
    });
  };

  const Open = ({ post }) => (
    <button className="bl-open" type="button" onClick={() => open(post.id)}>{post.title}</button>
  );

  return (
    <>
      <main className="page-shell bl-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />

        <section className="bl-hero" id="top">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <span className="bl-badge">The 29th Media Blog</span>
          <HeroRotator variants={[
            { title: <>Ideas to fuel<br className="desktop-break" /> your next move</>, copy: 'Practical advice on branding, content, search, email and growth from the team behind the work.' },
            { title: <>Insights worth<br className="desktop-break" /> putting to work</>, copy: 'Straight-talking guides and lessons learned from real campaigns, written to be used.' },
            { title: <>Fresh thinking for<br className="desktop-break" /> modern brands</>, copy: 'Trends, tactics and stories to help you stay ahead of a fast-moving market.' },
            { title: <>Learn it here,<br className="desktop-break" /> grow it everywhere</>, copy: 'Bite-sized expertise on strategy, creativity and performance, delivered by our team.' },
          ]} />
        </section>
      </main>

      <section className="bl-recent" aria-labelledby="recent-title">
        <Reveal as="h2" className="fade-reveal" id="recent-title">Recent blog posts</Reveal>
        <div className="bl-recent-grid">
          <Reveal as="article" className="bl-feature fade-reveal">
            <Cover post={first} />
            <Meta post={first} />
            <h3><Open post={first} /></h3>
            <p>{first.excerpt}</p>
          </Reveal>
          <div className="bl-minis">
            {[second, third].map((post) => (
              <Reveal as="article" className="bl-mini fade-reveal" key={post.id}>
                <Cover post={post} />
                <div>
                  <div className="bl-meta"><span>{fmtDate(post.date)}</span><i aria-hidden="true"></i><span>{post.readTime} min read</span></div>
                  <h3><Open post={post} /></h3>
                  <p>{post.excerpt}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bl-all" id="articles" aria-labelledby="all-title">
        <Reveal as="h2" className="fade-reveal" id="all-title">29th Media Blog</Reveal>

        <div className="bl-toolbar">
          <div className="bl-pills" role="group" aria-label="Filter articles by topic">
            {BLOG_CATEGORIES.map((c) => (
              <button
                key={c}
                className={`bl-pill${category === c ? ' is-active' : ''}`}
                type="button"
                data-category={c}
                aria-pressed={category === c}
                onClick={() => pick(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <form className="bl-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
            <label className="bl-sr" htmlFor="blSearch">Search articles</label>
            <input
              id="blSearch"
              type="search"
              placeholder="Find blog"
              autoComplete="off"
              value={term}
              onChange={(event) => { setTerm(event.target.value); setShown(PAGE_SIZE); setAnimateFrom(0); }}
            />
          </form>
        </div>
        <p className="bl-status" role="status" aria-live="polite">
          {(q || category !== 'All') ? `${list.length} ${list.length === 1 ? 'article' : 'articles'} found` : ''}
        </p>

        <div className="bl-grid" ref={gridRef}>
          {visible.map((post, i) => (
            <article className={`bl-card${i >= animateFrom ? ' is-new' : ''}`} key={post.id}>
              <Cover post={post} />
              <Meta post={post} />
              <h3><Open post={post} /></h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>

        {list.length === 0 && (
          <div className="bl-empty">
            <h3>No articles found</h3>
            <p>Try a different word or topic, or tell us what you would like us to write about.</p>
            <Link className="button button-primary" to="/contact">Contact Us <span aria-hidden="true">→</span></Link>
          </div>
        )}

        <div className="bl-more-wrap">
          {list.length > shown && <button className="bl-more" type="button" onClick={loadMore}>Load more articles</button>}
        </div>
      </section>

      <section className="bl-cta" aria-labelledby="bl-cta-title">
        <Reveal className="bl-cta-card fade-reveal">
          <h2 id="bl-cta-title">Want results like these?</h2>
          <p>Tell us about your project and we will reply within one business day.</p>
          <Link className="button bl-cta-button" to="/contact">Talk to Us <span aria-hidden="true">→</span></Link>
        </Reveal>
      </section>

      <Footer />

      {openPost && <PostModal post={openPost} onClose={close} />}
    </>
  );
}
