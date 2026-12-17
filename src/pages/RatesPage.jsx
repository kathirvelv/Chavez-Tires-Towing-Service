import React from 'react';
import { PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';
import RatesCalculator from '../components/RatesCalculator';
import UrgentBanner from '../components/UrgentBanner';

export default function RatesPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow">{t.ratesSection.eyebrow}</div>
          <h1 className="section-title">{t.ratesSection.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: '720px', marginBottom: '1.5rem' }}>
            {t.ratesSection.subtitle}
          </p>
          <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
            <PhoneCall size={18} aria-hidden="true" />
            <span>{t.ratesSection.callForExact}</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div
          className="container"
          style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
        >
          <RatesCalculator />

          <div style={{ minWidth: 0 }}>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              {t.ratesSection.tableTitle}
            </h2>
            <div className="rates-table-wrap">
              <table className="rates-table">
                <thead>
                  <tr>
                    <th>{t.ratesSection.columns.service}</th>
                    <th>{t.ratesSection.columns.rate}</th>
                    <th>{t.ratesSection.columns.details}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.ratesSection.rows.map((row, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: 700 }}>{row.service}</td>
                      <td className="rate-price-cell">{row.rate}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted" style={{ paddingBlock: '3rem' }}>
        <div className="container">
          <UrgentBanner />
        </div>
      </section>
    </>
  );
}
