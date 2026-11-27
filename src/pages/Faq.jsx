import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { FAQ_CATEGORIES } from '../data/faqs.jsx';
import './Faq.css';

// Give every question a stable number so links like /faq#fq-t5 can open it.
let counter = 0;
const CATEGORIES = FAQ_CATEGORIES.map((category) => ({
  ...category,
  items: category.items.map((item) => {
    counter += 1;
    const plain = item.plain ?? item.a;
    return { ...item, n: counter, search: `${item.q} ${plain}`.toLowerCase() };
  }),
}));

export default function Faq() {
  usePageTitle('FAQs — 29th Media', 'Answers to common questions about 29th Media: branding, content, email, paid ads, websites, pricing and how we work.');

  const { hash } = useLocation();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(() => new Set());

  // Open a question straight from a link such as /faq#fq-t5
  useEffect(() => {
    const match = hash.match(/^#fq-t(\d+)$/);
    if (match) setOpen((current) => new Set(current).add(Number(match[1])));
  }, [hash]);

  const toggle = (n) => setOpen((current) => {
    const next = new Set(current);
    if (next.has(n)) next.delete(n); else next.add(n);
    return next;
  });

  const q = query.trim().toLowerCase();
  const groups = useMemo(() => CATEGORIES
    .filter((category) => filter === 'all' || category.id === filter)
    .map((category) => ({ ...category, items: category.items.filter((item) => !q || item.search.includes(q)) }))
    .filter((category) => category.items.length > 0), [filter, q]);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <main className="page-shell fq-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />

        <section className="fq-hero" id="top">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <span className="fq-badge">FAQs</span>
          <HeroRotator variants={[
            { title: <>Questions? We’ve got<br className="desktop-break" /> the answers</>, copy: 'Everything you might want to know about working with 29th Media, from branding to pricing.' },
            { title: <>Clear answers,<br className="desktop-break" /> no guesswork</>, copy: 'Find out how we work, what to expect and how we keep things simple.' },
            { title: <>Everything you need<br className="desktop-break" /> to know</>, copy: 'Browse common questions about services, timelines, pricing and support.' },
            { title: <>Still curious?<br className="desktop-break" /> Start right here</>, copy: 'Search our answers, or reach out and we will gladly help.' },
          ]} />
          <form className="fq-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
            <label className="fq-sr" htmlFor="fqSearch">Search questions</label>
            <input
              id="fqSearch"
              type="search"
              placeholder="Search questions, e.g. pricing"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
        </section>
      </main>

      <section className="fq-body" aria-label="Frequently asked questions">
        <div className="fq-layout">
          <div className="fq-side">
            <p className="section-eyebrow">Quick navigation</p>
            <div className="fq-pills" role="group" aria-label="Filter by topic">
              {[{ id: 'all', title: 'All' }, ...CATEGORIES].map((category) => (
                <button
                  key={category.id}
                  className={`fq-pill${filter === category.id ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={filter === category.id}
                  onClick={() => setFilter(category.id)}
                >
                  {category.title}
                </button>
              ))}
            </div>
            <p className="fq-result" role="status" aria-live="polite">
              {(q || filter !== 'all') ? `${total} ${total === 1 ? 'question' : 'questions'} found` : ''}
            </p>
          </div>

          <div className="fq-groups">
            {groups.map((group) => (
              <Reveal as="section" className="fq-group fade-reveal" id={group.id} data-category={group.id} aria-labelledby={`${group.id}-h`} key={group.id}>
                <h2 id={`${group.id}-h`}>
                  <span className="fq-count">{String(group.items.length).padStart(2, '0')}</span>
                  {group.title}
                </h2>
                {group.items.map((item) => {
                  const isOpen = open.has(item.n);
                  return (
                    <article className={`fq-item${isOpen ? ' is-open' : ''}`} key={item.n}>
                      <h3>
                        <button
                          className="fq-trigger"
                          id={`fq-t${item.n}`}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`fq-p${item.n}`}
                          onClick={() => toggle(item.n)}
                        >
                          <span>{item.q}</span>
                          <span className="fq-plus" aria-hidden="true"></span>
                        </button>
                      </h3>
                      <div className="fq-panel" id={`fq-p${item.n}`} role="region" aria-labelledby={`fq-t${item.n}`}>
                        <div><p>{item.a}</p></div>
                      </div>
                    </article>
                  );
                })}
              </Reveal>
            ))}

            {total === 0 && (
              <div className="fq-empty">
                <h3>No matches found</h3>
                <p>Try a different word, or ask us directly and we will get back to you.</p>
                <Link className="button button-primary" to="/contact">Contact Us <span aria-hidden="true">→</span></Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="fq-cta" aria-labelledby="fq-cta-title">
        <Reveal className="fq-cta-card fade-reveal">
          <h2 id="fq-cta-title">Still have questions?</h2>
          <p>Tell us about your project and we will reply within one business day.</p>
          <Link className="button fq-cta-button" to="/contact">Talk to Us <span aria-hidden="true">→</span></Link>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
