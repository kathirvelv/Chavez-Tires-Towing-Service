import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { PhoneCall, Globe, Menu, X, ChevronRight } from 'lucide-react';
import ChavezLogo from './ChavezLogo';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/services', label: t.nav.services },
    { to: '/rates', label: t.nav.rates },
    { to: '/location', label: t.nav.location },
    { to: '/about', label: t.nav.about },
  ];

  return (
    <>
      <div className="top-dispatch-bar">
        <div className="container top-dispatch-inner">
          <div className="top-status">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{t.topBar.status}</span>
          </div>
          <div className="top-meta-right">
            <span className="bilingual-pill-tag">
              <Globe size={14} aria-hidden="true" />
              {t.topBar.bilingualBadge}
            </span>
            <a className="top-phone-link" href={SITE_CONFIG.phoneHref}>
              <PhoneCall size={14} aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <NavLink to="/" className="brand-link" aria-label={SITE_CONFIG.businessName}>
            <ChavezLogo subtitle={t.nav.subtitle} />
          </NavLink>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <div
              className="lang-toggle"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`lang-pill${lang === 'en' ? ' active' : ''}`}
                style={{ border: 0, cursor: 'pointer', background: lang === 'en' ? undefined : 'transparent' }}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`lang-pill${lang === 'es' ? ' active' : ''}`}
                style={{ border: 0, cursor: 'pointer', background: lang === 'es' ? undefined : 'transparent' }}
              >
                ES
              </button>
            </div>

            <a href={SITE_CONFIG.phoneHref} className="btn-dispatch-nav">
              <PhoneCall size={16} aria-hidden="true" />
              <span>{t.nav.callNow}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            <nav className="mobile-drawer-links" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `mobile-drawer-link${isActive ? ' active' : ''}`
                  }
                >
                  <span>{item.label}</span>
                  <ChevronRight size={17} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>
            <a
              href={SITE_CONFIG.phoneHref}
              className="btn btn-emergency"
              style={{ width: '100%' }}
            >
              <PhoneCall size={18} aria-hidden="true" />
              <span>
                {t.hero.primaryCta} • {SITE_CONFIG.phoneDisplay}
              </span>
            </a>
          </div>
        )}
      </header>
    </>
  );
}
