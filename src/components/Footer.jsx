import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, MapPin, Clock, Globe } from 'lucide-react';
import ChavezLogo from './ChavezLogo';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: '1rem' }}>
              <ChavezLogo subtitle={t.nav.subtitle} />
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', margin: '0 0 1.25rem' }}>
              {t.footer.tagline}
            </p>
            <a href={SITE_CONFIG.phoneHref} className="btn btn-amber">
              <PhoneCall size={17} aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.quickLinks}</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">{t.nav.home}</Link>
              </li>
              <li>
                <Link to="/services">{t.nav.services}</Link>
              </li>
              <li>
                <Link to="/rates">{t.nav.rates}</Link>
              </li>
              <li>
                <Link to="/location">{t.nav.location}</Link>
              </li>
              <li>
                <Link to="/about">{t.nav.about}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.servicesTitle}</h3>
            <ul className="footer-links">
              {t.servicesSection.items.map((item) => (
                <li key={item.id}>
                  <Link to="/services">{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{t.footer.contactTitle}</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MapPin size={16} color="#fbbf24" style={{ flexShrink: 0, marginTop: '3px' }} />
                <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noreferrer">
                  {SITE_CONFIG.addressLine1}
                  <br />
                  {SITE_CONFIG.addressLine2}
                </a>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <Clock size={16} color="#fbbf24" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{SITE_CONFIG.hours.dispatch[lang]}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <Globe size={16} color="#fbbf24" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{t.footer.bilingualNote}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {CURRENT_YEAR} {t.footer.rights}
          </span>
          <span>{SITE_CONFIG.corridor}</span>
        </div>
      </div>
    </footer>
  );
}
