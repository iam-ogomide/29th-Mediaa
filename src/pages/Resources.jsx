import { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HeroRotator from '../components/HeroRotator.jsx';
import Reveal from '../components/Reveal.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { RESOURCES, RESOURCE_TYPES, RESOURCE_CATEGORIES } from '../data/resources.js';
import './Resources.css';

const formatDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Resources() {
  usePageTitle('Resources — 29th Media', 'Guides, ebooks, reports, webinars and templates on branding, content, social media, paid ads and more.');

  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [selectedResource, setSelectedResource] = useState(null);
  const dialogRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (selectedResource && !dialogRef.current.open) {
      dialogRef.current.showModal();
      nameRef.current?.focus();
    }
  }, [selectedResource]);

  const items = useMemo(() => RESOURCES
    .filter((r) => (type === 'All' || r.type === type) && (category === 'All' || r.category === category))
    .sort((a, b) => (sort === 'newest' ? b.date.localeCompare(a.date) : sort === 'oldest' ? a.date.localeCompare(b.date) : a.title.localeCompare(b.title))),
  [type, category, sort]);

  const count = (key, value) => RESOURCES.filter((r) => r[key] === value).length;

  return (
    <>
      <main className="page-shell rs-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />

        <section className="rs-hero" id="top">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <span className="rs-badge">Resources</span>
          <HeroRotator variants={[
            { title: <>Marketing resources,<br className="desktop-break" /> all in one place</>, copy: 'Explore practical guidance on branding, content and growth from the 29th Media team.' },
            { title: <>Learn it. Use it.<br className="desktop-break" /> Grow with it.</>, copy: 'Explore upcoming guides, templates and reports for your business.' },
            { title: <>Ideas that move<br className="desktop-break" /> your brand forward</>, copy: 'Browse by type or topic and find what fits where you are right now.' },
            { title: <>Smarter marketing<br className="desktop-break" /> starts here</>, copy: 'Clear, actionable resources without the jargon.' },
          ]} />
        </section>
      </main>

      <section className="rs-body" aria-label="Resource library">
        <div className="rs-layout">
          <aside className="rs-side">
            <div className="rs-filter">
              <label className="rs-label" htmlFor="rsSort">Sort by</label>
              <select id="rsSort" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>

            <div className="rs-filter">
              <p className="rs-label">Resource type</p>
              <ul>
                {['All', ...RESOURCE_TYPES].map((t) => (
                  <li key={t}>
                    <button type="button" className={type === t ? 'is-active' : ''} aria-pressed={type === t} onClick={() => setType(t)}>
                      <span>{t}</span><em>{t === 'All' ? RESOURCES.length : count('type', t)}</em>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rs-filter">
              <p className="rs-label">Categories</p>
              <ul>
                {['All', ...RESOURCE_CATEGORIES].map((c) => (
                  <li key={c}>
                    <button type="button" className={category === c ? 'is-active' : ''} aria-pressed={category === c} onClick={() => setCategory(c)}>
                      <span>{c}</span><em>{c === 'All' ? RESOURCES.length : count('category', c)}</em>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="rs-main">
            <p className="rs-result" role="status" aria-live="polite">{items.length} {items.length === 1 ? 'resource' : 'resources'}</p>
            <p className="rs-availability">Resources are coming soon and are not yet available to download.</p>
            <div className="rs-grid">
              {items.map((r, i) => (
                <Reveal as="article" className="rs-card fade-reveal" delay={(i % 3) * 70} key={r.id}>
                  <div className="rs-card-top">
                    <span className="rs-tag">{r.type}</span>
                    <span className="rs-cat">{r.category}</span>
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                  <div className="rs-card-foot">
                    <span>{formatDate(r.date)} · {r.read}</span>
                    <button type="button" aria-label={`Get ${r.title}`} onClick={() => setSelectedResource(r)}>Get it <span aria-hidden="true">→</span></button>
                  </div>
                </Reveal>
              ))}
            </div>
            {items.length === 0 && (
              <div className="rs-empty">
                <h3>No resources match</h3>
                <p>Try a different type or category.</p>
                <button className="button button-primary" type="button" onClick={() => { setType('All'); setCategory('All'); }}>Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <dialog
        className="rs-dialog"
        ref={dialogRef}
        aria-labelledby="rs-dialog-title"
        aria-describedby="rs-dialog-note"
        onClose={() => setSelectedResource(null)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            dialogRef.current.close();
          }
        }}
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}
      >
        {selectedResource && (
          <div className="rs-dialog-content">
            <button className="rs-dialog-close" type="button" aria-label="Close resource dialog" onClick={() => dialogRef.current.close()}>×</button>
            <p className="rs-dialog-kicker">29th Media resources</p>
            <h2 id="rs-dialog-title">Get your resource</h2>
            <p className="rs-dialog-resource">{selectedResource.title}</p>
            <form onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="rs-name">Name</label>
              <input ref={nameRef} id="rs-name" name="name" type="text" autoComplete="name" required />
              <label htmlFor="rs-email">Email address</label>
              <input id="rs-email" name="email" type="email" autoComplete="email" required />
              <p id="rs-dialog-note">This resource is coming soon. Downloads and form submission are not available yet, so your details will not be saved.</p>
              <button className="rs-dialog-submit" type="submit" disabled>Download unavailable</button>
            </form>
          </div>
        )}
      </dialog>

      <Footer />
    </>
  );
}
