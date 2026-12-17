import React from 'react';
import { PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';

export default function UrgentBanner() {
  const { t } = useLanguage();

  return (
    <div className="urgent-cta-banner">
      <div style={{ maxWidth: '640px' }}>
        <h2
          style={{
            margin: '0 0 0.4rem',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)',
            lineHeight: 1.08,
          }}
        >
          {t.quickBanner.title}
        </h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1rem' }}>
          {t.quickBanner.desc}
        </p>
      </div>
      <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency" style={{ padding: '0.95rem 1.5rem' }}>
        <PhoneCall size={19} aria-hidden="true" />
        <span>{t.quickBanner.cta}</span>
      </a>
    </div>
  );
}
