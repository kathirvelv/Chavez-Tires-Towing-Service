import React, { useState } from 'react';
import { PhoneCall, Send, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';
import LocationMapPanel from '../components/LocationMapPanel';

export default function LocationPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    service: '',
  });
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPrepared(true);
  };

  const smsBody = encodeURIComponent(
    `Chavez Dispatch Request - Name: ${formData.name || 'Driver'}, Phone: ${
      formData.phone || 'N/A'
    }, Location: ${formData.location || 'Near Brightleaf / I-95'}, Service: ${
      formData.service || 'Roadside / Tow'
    }`
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow">{t.locationSection.eyebrow}</div>
          <h1 className="section-title">{t.locationSection.title}</h1>
          <p className="section-subtitle" style={{ maxWidth: '720px', marginBottom: '1.5rem' }}>
            {t.locationSection.subtitle}
          </p>
          <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
            <PhoneCall size={18} aria-hidden="true" />
            <span>{t.hero.primaryCta}</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div
          className="container"
          style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
        >
          <LocationMapPanel />

          <div className="panel-card">
            <h2
              style={{
                margin: '0 0 0.45rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
              }}
            >
              {t.locationSection.callbackForm.title}
            </h2>
            <p style={{ margin: '0 0 1.5rem', color: 'var(--text-secondary)' }}>
              {t.locationSection.callbackForm.desc}
            </p>

            <form onSubmit={handleSubmit} className="form-grid">
              <div className="cards-grid-2">
                <div>
                  <label htmlFor="cb-name" className="field-label">
                    {t.locationSection.callbackForm.namePlaceholder}
                  </label>
                  <input
                    id="cb-name"
                    type="text"
                    required
                    className="field-input"
                    placeholder={t.locationSection.callbackForm.namePlaceholder}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="cb-phone" className="field-label">
                    {t.locationSection.callbackForm.phonePlaceholder}
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    required
                    className="field-input"
                    placeholder={t.locationSection.callbackForm.phonePlaceholder}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="cards-grid-2">
                <div>
                  <label htmlFor="cb-location" className="field-label">
                    {t.locationSection.callbackForm.locationPlaceholder}
                  </label>
                  <input
                    id="cb-location"
                    type="text"
                    required
                    className="field-input"
                    placeholder={t.locationSection.callbackForm.locationPlaceholder}
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="cb-service" className="field-label">
                    {t.locationSection.callbackForm.servicePlaceholder}
                  </label>
                  <select
                    id="cb-service"
                    className="field-select"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="">{t.locationSection.callbackForm.servicePlaceholder}</option>
                    {t.servicesSection.items.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.4rem' }}>
                <button type="submit" className="btn btn-amber">
                  <Send size={16} aria-hidden="true" />
                  <span>{t.locationSection.callbackForm.submit}</span>
                </button>
                <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
                  <PhoneCall size={17} aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </a>
              </div>

              {prepared && (
                <div
                  style={{
                    marginTop: '0.5rem',
                    padding: '1rem 1.15rem',
                    borderRadius: '12px',
                    background: 'rgba(52, 211, 153, 0.1)',
                    border: '1px solid rgba(52, 211, 153, 0.3)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle2 size={20} color="#34d399" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.94rem' }}>
                      {t.locationSection.callbackForm.sentNote}
                    </span>
                  </div>
                  <a href={`${SITE_CONFIG.smsHref}?body=${smsBody}`} className="btn btn-amber">
                    <span>{t.locationSection.callbackForm.sendSms}</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
