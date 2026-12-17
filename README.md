# ASN® — Experimental Engineering Portfolio

A typography-first brutalist portfolio for Arvinth S.N., using an acid-lime / obsidian visual system, asymmetric editorial layouts and an interactive Three.js hero.

## Stack

- React + TypeScript + Vite
- Three.js for the interactive 3D sculpture
- Motion for scroll-reveal project cards
- Lucide React icons
- CSS design system with responsive layouts

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Sections

- Hero / interactive 3D sculpture
- About / engineering approach
- Selected projects / category filters
- Technical universe
- AI and financial-data demonstration lab
- Contact links

## Notes

- The fintech visualization is illustrative demo data. It does not show personal holdings, broker information, account values or personal P&L.
- Project descriptions are portfolio summaries; add verified live demo and repository links before publishing.
- Replace the LinkedIn URL and contact email in `src/App.tsx` with the exact public profile/contact details you want to share.
- The app respects reduced-motion preferences for the WebGL hero and CSS animations.