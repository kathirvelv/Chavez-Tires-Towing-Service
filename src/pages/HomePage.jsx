import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ArrowRight, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';
import ServiceCard from '../components/ServiceCard';
import RatesCalculator from '../components/RatesCalculator';
import LocationMapPanel from '../components/LocationMapPanel';
import UrgentBanner from '../components/UrgentBanner';

export default function HomePage() {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg-media" aria-hidden="true">
          <img
            src="/images/hero-tow.jpg"
            alt="Flatbed tow truck along Interstate 95 at dusk"
            className="hero-bg-img"
          />
          <div className="hero-bg-overlay" />
        </div>

        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              <MapPin size={14} aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="hero-title">
              {t.hero.titleLine1}
              <span className="hero-title-accent">{t.hero.titleLine2}</span>
            </h1>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-cta-row">
              <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
                <PhoneCall size={18} aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>
              <Link to="/rates" className="btn btn-amber">
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/location" className="btn btn-outline">
                <MapPin size={17} aria-hidden="true" />
                <span>{t.hero.directionsCta}</span>
              </Link>
            </div>

            <div className="hero-metrics">
              <div className="hero-metric-card">
                <span className="hero-metric-label">{t.hero.etaLabel}</span>
                <span className="hero-metric-value">{t.hero.etaValue}</span>
              </div>
              <div className="hero-metric-card">
                <span className="hero-metric-label">{t.hero.languagesLabel}</span>
                <span className="hero-metric-value">{t.hero.languagesValue}</span>
              </div>
              <div className="hero-metric-card">
                <span className="hero-metric-label">{t.hero.pricingLabel}</span>
                <span className="hero-metric-value">{t.hero.pricingValue}</span>
              </div>
            </div>
          </div>

          <aside className="hero-dispatch-card" aria-label="24/7 Direct Dispatch">
            <div className="dispatch-card-header">
              <span className="dispatch-live-pill">
                <span className="pulse-dot" aria-hidden="true" />
                {lang === 'es' ? 'EN LÍNEA 24/7' : 'LIVE DISPATCH 24/7'}
              </span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--amber-400)' }}>
                {lang === 'es' ? 'Salida 95 • I-95' : 'I-95 Exit 95'}
              </span>
            </div>

            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
              {lang === 'es' ? 'Línea Directa de Emergencia' : 'Direct Emergency Dispatch Line'}
            </div>
            <a href={SITE_CONFIG.phoneHref} className="dispatch-phone-big">
              {SITE_CONFIG.phoneDisplay}
            </a>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {SITE_CONFIG.fullAddress}
            </div>

            <ul className="dispatch-list">
              <li>
                <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  {lang === 'es'
                    ? 'Grúa plataforma para autos, SUVs, AWD y camionetas'
                    : 'Flatbed towing for sedans, SUVs, AWD & pickups'}
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  {lang === 'es'
                    ? 'Cambio de llanta, ponchaduras, apertura y batería'
                    : 'Mobile tire changes, flat repairs, lockouts & jump-starts'}
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  {lang === 'es'
                    ? 'Atención inmediata en Español e Inglés'
                    : 'Immediate bilingual English & Spanish dispatchers'}
                </span>
              </li>
            </ul>

            <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency" style={{ width: '100%' }}>
              <PhoneCall size={18} aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
            </a>
          </aside>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <div className="eyebrow">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>{t.servicesSection.eyebrow}</span>
              </div>
              <h2 className="section-title">{t.servicesSection.title}</h2>
              <p className="section-subtitle">{t.servicesSection.subtitle}</p>
            </div>
            <Link to="/services" className="btn btn-outline">
              <span>{t.servicesSection.viewAll}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="cards-grid-3">
            {t.servicesSection.items.map((item) => (
              <ServiceCard
                key={item.id}
                item={item}
                dispatchLabel={t.servicesSection.dispatchButton}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Roadside Tire Rescue Feature Split */}
      <section className="section section-muted">
        <div className="container split-showcase">
          <div className="showcase-media">
            <img
              src="/images/tire-service.jpg"
              alt="Technician changing a flat tire safely on a highway shoulder"
            />
            <div className="showcase-caption">
              <span style={{ fontWeight: 700 }}>
                {lang === 'es'
                  ? 'Auxilio Rápido en Carretera I-95 y US-70'
                  : 'Fast Shoulder Rescue on I-95 & US-70'}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--amber-400)', fontWeight: 700 }}>
                15–25 MIN ETA
              </span>
            </div>
          </div>

          <div>
            <div className="eyebrow">{t.aboutSection.eyebrow}</div>
            <h2 className="section-title">{t.aboutSection.title}</h2>
            <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
              {t.aboutSection.subtitle}
            </p>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.75rem' }}>
              {t.aboutSection.pillars.slice(0, 3).map((pillar, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.95rem 1.1rem',
                    borderRadius: '12px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '0.2rem', color: 'var(--amber-400)' }}>
                    {pillar.title}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {pillar.desc}
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-amber">
              <span>{t.nav.about}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Transparent Rates Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <div className="eyebrow">{t.ratesSection.eyebrow}</div>
              <h2 className="section-title">{t.ratesSection.title}</h2>
              <p className="section-subtitle">{t.ratesSection.subtitle}</p>
            </div>
            <Link to="/rates" className="btn btn-outline">
              <span>{t.ratesSection.tableTitle}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <RatesCalculator />
        </div>
      </section>

      {/* Location & Hours */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div className="eyebrow">{t.locationSection.eyebrow}</div>
            <h2 className="section-title">{t.locationSection.title}</h2>
            <p className="section-subtitle">{t.locationSection.subtitle}</p>
          </div>

          <LocationMapPanel />
        </div>
      </section>

      {/* Bottom Urgent Dispatch Banner */}
      <section className="section" style={{ paddingBlock: '3rem' }}>
        <div className="container">
          <UrgentBanner />
        </div>
      </section>
    </>
  );
}
