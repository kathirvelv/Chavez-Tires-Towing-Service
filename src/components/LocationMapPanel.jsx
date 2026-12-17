import React from 'react';
import { MapPin, Clock, Navigation, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';

export default function LocationMapPanel() {
  const { lang, t } = useLanguage();

  return (
    <div className="cards-grid-2">
      <div className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.45rem' }}>
            <MapPin size={20} color="#fbbf24" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
              {t.locationSection.addressTitle}
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {SITE_CONFIG.addressLine1}
          </p>
          <p style={{ margin: '0.15rem 0 0', color: 'var(--text-secondary)' }}>
            {SITE_CONFIG.addressLine2}
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.55rem' }}>
            <Clock size={20} color="#fbbf24" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
              {t.locationSection.hoursTitle}
            </h3>
          </div>
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            <div
              style={{
                padding: '0.75rem 0.95rem',
                borderRadius: '10px',
                background: 'rgba(52, 211, 153, 0.08)',
                border: '1px solid rgba(52, 211, 153, 0.24)',
              }}
            >
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#34d399', textTransform: 'uppercase' }}>
                {t.locationSection.dispatchHoursLabel}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                {SITE_CONFIG.hours.dispatch[lang]}
              </div>
            </div>
            <div
              style={{
                padding: '0.75rem 0.95rem',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--amber-400)', textTransform: 'uppercase' }}>
                {t.locationSection.shopHoursLabel}
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                {SITE_CONFIG.hours.tireShop[lang]}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.55rem' }}>
            <Navigation size={19} color="#fbbf24" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
              {t.locationSection.corridorTitle}
            </h3>
          </div>
          <ul className="service-bullets" style={{ marginBottom: 0 }}>
            {t.locationSection.exits.map((exitLabel, idx) => (
              <li key={idx}>
                <span style={{ color: 'var(--amber-400)', fontWeight: 800 }}>•</span>
                <span>{exitLabel}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="map-frame-wrap">
        <iframe
          title="Chavez Tires and Towing Service - 819 S Brightleaf Blvd, Smithfield, NC"
          src={SITE_CONFIG.osmEmbedUrl}
          className="map-iframe"
          loading="lazy"
        />
        <div className="map-bar">
          <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {SITE_CONFIG.fullAddress}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-amber"
              style={{ padding: '0.5rem 0.85rem', fontSize: '0.82rem' }}
            >
              <span>{t.locationSection.openGoogle}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.appleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ padding: '0.5rem 0.85rem', fontSize: '0.82rem' }}
            >
              <span>{t.locationSection.openApple}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
