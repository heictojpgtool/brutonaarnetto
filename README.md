# BrutoNaarNet.nl — Next.js VIP Project

Premium Dutch salary calculator with full 2025/2026 SEO optimization.

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Deploy (Vercel — aanbevolen)

```bash
npm i -g vercel
vercel
```

## Project Structure

```
pages/
  index.js          Bruto naar Netto (main - FAQ schema + full SEO)
  vakantiegeld.js   Vakantiegeld calculator
  zzp.js            ZZP uurtarief calculator
  reiskosten.js     Reiskosten vergoeding
  ontslag.js        Transitievergoeding

components/
  Layout.js         Header + Footer + SEO head (schema.org)
  UI.js             All reusable form/display components

utils/
  tax.js            Dutch tax calculation logic 2025

styles/
  globals.css       Variables, reset, animations
```

## Google SEO Checklist (2026)

- [x] Unique title + meta description per page
- [x] Canonical URLs
- [x] Open Graph + Twitter Card tags
- [x] Schema.org WebApplication markup
- [x] FAQ schema (index page)
- [x] Semantic HTML (main, aside, section, article)
- [x] aria-label, aria-current, aria-expanded
- [x] H1 > H2 > H3 hierarchy
- [x] Internal linking between all calculator pages
- [x] Dutch natural language content (no AI patterns)
- [x] Core Web Vitals friendly (no layout shift, fast fonts)

## AdSense

Add in `components/Layout.js` inside `<Head>`:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX" crossorigin="anonymous"></script>
```

## Tax Rates 2025

- Schijf 1: 36.97% (t/m €75,518)
- Schijf 2: 49.50% (boven €75,518)
- AOW: 17.90%
- AHK: max €3,362
- Arbeidskorting: max €5,052
- Vakantiegeld: 8%
- Km-vergoeding: €0.23
- Transitievergoeding max: €98,000
