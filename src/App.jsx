import { useEffect, useRef } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Socials from './components/Socials';

function Pages() {
  const { pathname, hash, key } = useLocation();
  const main = useRef(null);
  const previousLocation = useRef();

  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
    const mainTitle = 'Promise Omisakin | Software Engineer';
    const pageTitle = path === '/contact' ? 'Contact' : 'Page not found';
    document.title = path === '/' ? mainTitle : `${pageTitle} | Promise Omisakin`;

    const previous = previousLocation.current;
    if (previous === key) return;

    previousLocation.current = key;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: previous ? 'auto' : 'instant' });
    } else if (previous !== undefined) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.current.focus({ preventScroll: true });
    }
  }, [pathname, hash, key]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />

      <main id="main" className="container" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={hash === '#about' ? <Navigate to="/#skills" replace /> : <Home />} />
          <Route path="/about" element={<Navigate to="/#skills" replace />} />
          <Route path="/projects" element={<Navigate to={`/${hash || '#projects'}`} replace />} />
          <Route path="/socials" element={<Navigate to="/contact" replace />} />
          <Route path="/contact" element={<Socials />} />
          <Route path="*" element={
            <section className="page">
              <meta name="robots" content="noindex" />
              <h1>Page not found</h1>
              <Link to="/" className="button button-secondary">Back to home</Link>
            </section>
          } />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="footer-inner container">
          <span>Promise Omisakin</span>
          {pathname === '/' && <Link to="/">Back to top <span aria-hidden="true">↑</span></Link>}
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Pages />
    </BrowserRouter>
  );
}
