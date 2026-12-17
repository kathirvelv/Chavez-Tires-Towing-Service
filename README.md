# Chavez Tires & Towing Service — Bilingual I-95 Emergency Website

Mobile-first, bilingual (English / Español) multi-page React JS application built for **Chavez Tires & Towing Service** (`819 S Brightleaf Blvd, Smithfield, NC 27577`).

## Key Features
- **Bilingual EN / ES Switcher**: Instant English & Spanish toggle across every page, navigation link, service description, calculator, and mobile sticky action bar.
- **1-Tap Call Dispatch**: Prominent `tel:` dispatch CTAs in the header, hero, service cards, rate estimator, and mobile sticky bar.
- **Multi-Page React Router Architecture**:
  - `/` — Emergency Highway Hero, Service Overview, Rate Estimator & Brightleaf Location Preview
  - `/services` — Flatbed Towing, Emergency Tire Changes, Flat Repairs, Vehicle Lockouts & Jump-Starts
  - `/rates` — Transparent Local & I-95 Tow Rate Schedule + Interactive Cost Estimator
  - `/location` — Interactive Brightleaf Blvd Map, 24/7 Dispatch & Shop Hours, SMS Dispatch Request Form
  - `/about` — I-95 Corridor Coverage & Bilingual Roadside FAQs
- **Custom Vector Logo**: Crisp scalable SVG emblem & wordmark (`src/components/ChavezLogo.jsx`, `public/logo.svg`, `public/favicon.svg`).

## Before Going Live
Update the dispatch phone number and rates in `src/data/siteConfig.js`:
- `phoneDisplay` & `phoneHref` (currently `(919) 555-0195` placeholder)
- `smsHref`

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy to Vercel
- **Option 1 (Vercel Dashboard)**: Import your GitHub repository in Vercel. Framework preset is automatically detected as **Vite** (`vercel.json` handles SPA rewrites).
- **Option 2 (Vercel CLI)**:
  ```bash
  npm i -g vercel
  vercel --prod
  ```
