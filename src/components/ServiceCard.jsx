import React from 'react';
import {
  Truck,
  Disc,
  Wrench,
  KeyRound,
  BatteryCharging,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const ICONS = {
  'flatbed-towing': Truck,
  'tire-changes': Disc,
  'flat-repairs': Wrench,
  lockouts: KeyRound,
  'jump-starts': BatteryCharging,
};

export default function ServiceCard({ item, dispatchLabel }) {
  const Icon = ICONS[item.id] || Truck;

  return (
    <article className="service-card">
      <div className="service-card-top">
        <div className="service-icon-box" aria-hidden="true">
          <Icon size={24} />
        </div>
        <span className="service-tag">{item.tag}</span>
      </div>

      <h3 className="service-card-title">{item.title}</h3>
      <p className="service-card-desc">{item.shortDesc}</p>

      <ul className="service-bullets">
        {item.bullets.map((bullet, idx) => (
          <li key={idx}>
            <CheckCircle2
              size={16}
              color="#34d399"
              style={{ flexShrink: 0, marginTop: '3px' }}
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="service-card-footer">
        <div>
          <div className="price-badge">{item.priceHint}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.eta}</div>
        </div>
        <a
          href={SITE_CONFIG.phoneHref}
          className="btn btn-amber"
          style={{ padding: '0.58rem 0.95rem', fontSize: '0.84rem' }}
        >
          <PhoneCall size={15} aria-hidden="true" />
          <span>{dispatchLabel}</span>
        </a>
      </div>
    </article>
  );
}
