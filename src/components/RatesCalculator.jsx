import React, { useState, useMemo } from 'react';
import { Calculator, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/useLanguage';

export default function RatesCalculator() {
  const { lang, t } = useLanguage();
  const [serviceType, setServiceType] = useState('local-tow');
  const [miles, setMiles] = useState(5);

  const serviceOptions = useMemo(
    () => [
      {
        id: 'local-tow',
        label: lang === 'es' ? 'Grúa Local (Smithfield / Selma)' : 'Local Flatbed Tow (Smithfield / Selma)',
        hasMiles: true,
        base: SITE_CONFIG.rates.localHookup,
      },
      {
        id: 'i95-tow',
        label: lang === 'es' ? 'Grúa Autopista I-95 (Salidas 90–98)' : 'I-95 Highway Tow (Exits 90–98)',
        hasMiles: true,
        base: SITE_CONFIG.rates.highwayHookup,
      },
      {
        id: 'tire-change',
        label: lang === 'es' ? 'Cambio de Llanta en Carretera' : 'Emergency Mobile Tire Change',
        hasMiles: false,
        base: SITE_CONFIG.rates.tireChange,
      },
      {
        id: 'flat-repair',
        label: lang === 'es' ? 'Reparación de Ponchadura' : 'Flat Tire Repair (Patch / Plug)',
        hasMiles: false,
        base: SITE_CONFIG.rates.flatRepair,
      },
      {
        id: 'lockout',
        label: lang === 'es' ? 'Apertura de Auto (Lockout)' : 'Damage-Free Vehicle Lockout',
        hasMiles: false,
        base: SITE_CONFIG.rates.lockout,
      },
      {
        id: 'jump-start',
        label: lang === 'es' ? 'Paso de Corriente (Jump-Start)' : 'Battery Jump-Start',
        hasMiles: false,
        base: SITE_CONFIG.rates.jumpStart,
      },
    ],
    [lang]
  );

  const selected = serviceOptions.find((s) => s.id === serviceType) || serviceOptions[0];
  const estimatedTotal = selected.hasMiles
    ? selected.base + Math.max(0, Number(miles)) * SITE_CONFIG.rates.perMile
    : selected.base;

  return (
    <div className="calculator-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div className="service-icon-box" aria-hidden="true">
          <Calculator size={22} />
        </div>
        <div>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
            {t.ratesSection.estimatorTitle}
          </h3>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {t.ratesSection.estimatorDesc}
          </p>
        </div>
      </div>

      <div className="form-grid" style={{ marginTop: '1.25rem' }}>
        <div>
          <label htmlFor="rate-service-select" className="field-label">
            {t.ratesSection.serviceLabel}
          </label>
          <select
            id="rate-service-select"
            className="field-select"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
          >
            {serviceOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {selected.hasMiles && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <label htmlFor="rate-miles-range" className="field-label" style={{ margin: 0 }}>
                {t.ratesSection.milesLabel}
              </label>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  color: 'var(--amber-400)',
                }}
              >
                {miles} mi
              </span>
            </div>
            <input
              id="rate-miles-range"
              type="range"
              min="1"
              max="35"
              value={miles}
              onChange={(e) => setMiles(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer' }}
            />
          </div>
        )}

        <div className="estimate-box">
          <div>
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--text-secondary)',
              }}
            >
              {t.ratesSection.estimateLabel}
            </div>
            <div className="estimate-amount">${estimatedTotal}</div>
          </div>

          <a href={SITE_CONFIG.phoneHref} className="btn btn-emergency">
            <PhoneCall size={17} aria-hidden="true" />
            <span>{t.ratesSection.callForExact}</span>
          </a>
        </div>

        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {t.ratesSection.estimateNote}
        </p>
      </div>
    </div>
  );
}
