import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';
import ServiceCard from '../components/ServiceCard';
import UrgentBanner from '../components/UrgentBanner';

export default function ServicesPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow">{t.servicesSection.eyebrow}</div>
          <h1 className="section-title">{t.servicesSection.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: '720px', marginBottom: '1.5rem' }}>
            {t.servicesSection.subtitle}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
              <PhoneCall size={18} aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
            </a>
            <Link to="/rates" className="btn btn-outline">
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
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

      <section className="section section-muted">
        <div className="container split-showcase">
          <div>
            <h2 className="section-title">
              {lang === 'es'
                ? 'Equipados Para Emergencias en la I-95 y Ciudad'
                : 'Built for Highway Breakdowns & Local Shop Visits'}
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
              {lang === 'es'
                ? 'Ya sea un reventón en la milla 95 de la I-95 o una llave olvidada en Brightleaf Blvd, enviamos la unidad correcta con comunicación clara en Español o Inglés.'
                : 'Whether you blew a tire near I-95 Milepost 95 or locked your keys outside a Brightleaf Blvd store, we send the right flatbed or service truck with clear bilingual communication.'}
            </p>
            <Link to="/location" className="btn btn-amber">
              <span>{t.locationSection.addressTitle}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="showcase-media">
            <img
              src="/images/hero-tow.jpg"
              alt="Chavez Tires & Towing Service flatbed truck on highway shoulder"
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: '3rem' }}>
        <div className="container">
          <UrgentBanner />
        </div>
      </section>
    </>
  );
}
