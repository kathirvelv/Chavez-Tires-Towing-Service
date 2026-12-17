import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';
import UrgentBanner from '../components/UrgentBanner';

export default function AboutPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>{t.aboutSection.eyebrow}</span>
          </div>
          <h1 className="section-title">{t.aboutSection.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: '720px', marginBottom: '1.5rem' }}>
            {t.aboutSection.subtitle}
          </p>
          <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
            <PhoneCall size={18} aria-hidden="true" />
            <span>{t.hero.primaryCta}</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid-2">
            {t.aboutSection.pillars.map((pillar, idx) => (
              <article key={idx} className="panel-card">
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--amber-400)',
                    marginBottom: '0.45rem',
                  }}
                >
                  0{idx + 1}
                </div>
                <h2
                  style={{
                    margin: '0 0 0.5rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.6rem',
                  }}
                >
                  {pillar.title}
                </h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container" style={{ maxWidth: '880px' }}>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            {t.aboutSection.faqTitle}
          </h2>
          <div className="faq-list">
            {t.aboutSection.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        color: 'var(--amber-400)',
                      }}
                    />
                  </button>
                  {isOpen && <p className="faq-answer">{faq.a}</p>}
                </div>
              );
            })}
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
