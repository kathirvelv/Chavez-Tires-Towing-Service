import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PhoneCall, Globe } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const { toggleLang, t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />

      <div className="mobile-sticky-bar" role="region" aria-label="Quick Emergency Bar">
        <a href={SITE_CONFIG.phoneHref} className="mobile-sticky-call">
          <PhoneCall size={18} aria-hidden="true" />
          <span>{t.mobileBar.call}</span>
        </a>
        <button
          type="button"
          onClick={toggleLang}
          className="mobile-sticky-lang"
          aria-label="Toggle English or Spanish"
        >
          <Globe size={16} aria-hidden="true" />
          <span>{t.mobileBar.lang}</span>
        </button>
      </div>
    </div>
  );
}
