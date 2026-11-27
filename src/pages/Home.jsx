import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import Hero from './home/Hero.jsx';
import AboutSection from './home/AboutSection.jsx';
import WorksSection from './home/WorksSection.jsx';
import Services from './home/Services.jsx';
import Approach from './home/Approach.jsx';
import Pricing from './home/Pricing.jsx';
import Numbers from './home/Numbers.jsx';
import Testimonials from './home/Testimonials.jsx';
import DemoModal from './home/DemoModal.jsx';
import './Home.css';

const logoNumbers = [1, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];

export default function Home() {
  usePageTitle('29th Media — Fueling the Next Generation of Brands', 'Powering bold ideas with strategy, creativity and growth.');

  const [demoOpen, setDemoOpen] = useState(false);
  const demoButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpen = useRef(false);

  // Move focus into the dialog when it opens and back to the button when it closes.
  useEffect(() => {
    if (demoOpen) closeButtonRef.current?.focus();
    else if (wasOpen.current) demoButtonRef.current?.focus();
    wasOpen.current = demoOpen;
  }, [demoOpen]);

  useEffect(() => {
    if (!demoOpen) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setDemoOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [demoOpen]);

  return (
    <>
      <main className="page-shell">
        <div className="ambient ambient-left"></div>
        <div className="ambient ambient-bottom"></div>
        <span className="spark spark-left" aria-hidden="true"></span>
        <span className="spark spark-right" aria-hidden="true"></span>
        <Navbar />
        <Hero demoButtonRef={demoButtonRef} onWatchDemo={() => setDemoOpen(true)} />
      </main>

      <section className="home-logos" aria-label="Brand logos">
        <div className="home-logos-track">
          {[0, 1].map((group) => (
            <div className="home-logos-group" key={group} aria-hidden={group === 1 ? true : undefined}>
              {logoNumbers.map((number) => (
                <img key={number} src={`/logos/Artboard ${number}.png`} alt="" loading="lazy" />
              ))}
            </div>
          ))}
        </div>
      </section>

      <AboutSection />
      <WorksSection />
      <Services />
      <Approach />
      <Pricing />
      <Numbers />
      <Testimonials />
      <Footer />

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} closeRef={closeButtonRef} />
    </>
  );
}
