import React from 'react';

/**
 * Custom vector brand mark & wordmark for Chavez Tires & Towing Service.
 * Renders crisply at any DPI with locked baseline alignment.
 */
export default function ChavezLogo({ compact = false, subtitle = 'TIRES & TOWING' }) {
  return (
    <span className="brand-lockup">
      <svg
        className="brand-emblem"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#131A26" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="#F59E0B"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke="#F59E0B"
          strokeWidth="5"
          strokeDasharray="6.8 3.2"
        />
        <circle
          cx="32"
          cy="32"
          r="14.5"
          fill="#0B0F17"
          stroke="#F8FAFC"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        <path
          d="M35.5 20V27.2C35.5 29.8 33.8 31.4 31.5 32.1L29 32.9C26.7 33.6 25.5 35.4 25.5 37.8C25.5 40.9 28.1 43.4 31.5 43.4C34.9 43.4 37.5 40.9 37.5 37.8"
          stroke="#F59E0B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="35.5" cy="20" r="2.6" fill="#EF4444" />
        <path
          d="M23 23.5L28 20L33 23.5"
          stroke="#F8FAFC"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <span className="brand-text">
          <span className="brand-name-row">
            <span className="brand-title">CHAVEZ</span>
            <span className="brand-badge">I-95</span>
          </span>
          <span className="brand-subtitle">{subtitle}</span>
        </span>
      )}
    </span>
  );
}
