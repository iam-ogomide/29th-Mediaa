import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Expertise from './pages/Expertise.jsx';
import Faq from './pages/Faq.jsx';
import Resources from './pages/Resources.jsx';
import Blog from './pages/Blog.jsx';
import Contact from './pages/Contact.jsx';
import Pricing from './pages/Pricing.jsx';
import Loader from './components/Loader.jsx';

// Scrolls to the top on a new page, or to the element named in the URL hash (e.g. /#pricing).
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (lastPath.current !== pathname) {
      // New page: go to the hash target if there is one, otherwise the top.
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    } else if (target) {
      // Same page, hash changed: scroll only if it points at a real element.
      target.scrollIntoView();
    }
    lastPath.current = pathname;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <Loader />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/expertise" element={<Expertise />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <div className="whatsapp-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.12.55 4.2 1.6 6.03L0 24l6.1-1.6a11.98 11.98 0 0 0 5.91 1.5h.01C18.63 23.9 24 18.52 24 11.9a11.9 11.9 0 0 0-3.48-8.42ZM12.02 21.9h-.01a9.96 9.96 0 0 1-5.08-1.39l-.36-.21-3.62.95.97-3.53-.24-.37A9.95 9.95 0 0 1 2.02 12c0-5.5 4.48-9.98 10-9.98a9.9 9.9 0 0 1 7.05 2.92 9.9 9.9 0 0 1 2.91 6.96c0 5.51-4.47 10-9.96 10Zm5.48-7.49c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.68-.51h-.57c-.2 0-.53.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.11 3.22 5.12 4.52.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.09 1.77-.73 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </div>
    </>
  );
}
