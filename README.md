# Adhira Boutique — Storefront (Vue 3 + Inertia.js)

Luxury storefront website for **Adhira Boutique**, Lawspet, Puducherry — designed with the exact minimalist Prestige editorial aesthetic of [liandli.in](https://liandli.in/).

## Boutique Details
- **Address:** 1 9, SH 49, Lawspet, Puducherry, 605008
- **Phone / WhatsApp:** 098943 42656 (`+91 98943 42656`)
- **Instagram:** [@adhiraboutique_pondy](https://www.instagram.com/adhiraboutique_pondy/?hl=en)

## Tech Stack
- **Vue 3** (`<script setup>`)
- **Inertia.js** (`@inertiajs/vue3` client + genuine Inertia server protocol in `server.js`)
- **Vite 6** (dev middleware + production manifest build)
- **Express** (serves Inertia pages & static assets — zero database required for storefront)
- **Custom Prestige Design System CSS** (`src/styles/theme.css`) using `Jost` & `Instrument Sans` typography

## Pages Included
- `/` — Full editorial storefront homepage (Announcement Bar, Sticky Prestige Header, Mobile Quick Links strip, Full-Bleed Hero Slideshow, Collection List Grid, Tabbed Featured Collections, Testimonials Slider, About Us Hero, Interactive Client Diary "Shop the Look" Hotspots, Brand Story, Lookbook Banner, Style Journal, Customer Reviews Carousel, Instagram Gallery, Floating WhatsApp Button, 5-Column Footer)
- `/collections/:slug` — Filterable & sortable collection catalog
- `/products/:slug` — Full product detail page with image gallery, swatches, size selector, custom stitching note, WhatsApp enquiry, and accordions
- `/about` — Brand philosophy, craftsmanship pillars & Lawspet studio info
- `/contact` — Exact boutique contact info, map embed & WhatsApp styling enquiry form
- `/journal` & `/journal/:slug` — Editorial style journal articles

## Running Locally
```bash
# Development server (Vite HMR + Inertia.js)
npm run dev

# Production build & start
npm run build
npm start
```

## Vercel Deployment
The project includes:
- `vercel.json` — Builds with `vite build`, serves `dist/assets/*` & `dist/images/*` directly from Vercel's CDN, and routes all storefront URLs through `api/index.js`
- `api/index.js` — Serverless Function entrypoint exporting the Express Inertia.js app from `server.js`

Open `http://localhost:5173`.
