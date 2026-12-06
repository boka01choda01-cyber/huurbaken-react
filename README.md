# Huurbaken — Direct Residential Property Acquisition Website

A bilingual (**Dutch / English**), responsive, animated lead-generation website built for **Huurbaken**, a fictional German residential real estate investment company that buys tenanted homes and apartment buildings directly from landlords.

## Features
- **Working Bilingual Switcher (`NL` / `EN`)** with spring-animated pill toggle, `localStorage` persistence, and automatic `<html lang>` + `<title>` updates.
- **High-Craft Animations** powered by `framer-motion` (scroll-linked beacon progress bar, hero architectural parallax, infinite marquee, interactive 4-step acquisition beam, smooth FAQ accordion, and 2-step form transitions).
- **Interactive Acquisition Readiness Estimator** that calculates estimated broker-fee savings and pre-fills the lead form in one click.
- **2-Step Property & Landlord Lead Form** with real-time validation, unit stepper, reference ID generation, and direct `mailto:` summary export.
- **Original Custom SVG Logo & Favicon** (`public/logo.svg`, `public/favicon.svg`, `brand-assets/`).
- **In-App Brand Identity Showcase** accessible from the footer (`Bekijk logo, kleuren & typografie` / `View logo, colors & typography`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
Outputs static files to `dist/` ready for Netlify, Vercel, or Cloudflare Pages.
