# TONI&GUY Essensuals Hairdressing — Kompally (Demo Website)

Standalone static frontend demo website built with React + Vite for **TONI&GUY Essensuals Hairdressing - Kompally**, Hyderabad.

## Features
- Architectural editorial design derived from the Kompally studio's interior & signage palette
- Centralized editable salon data in `src/data/salonData.js`
- 7 routes: Home (`/`), Services (`/services`), Location (`/location`), Contact (`/contact`), Book Appointment & Demo Checkout (`/book`), Owner Login (`/owner/login`), and Owner Dashboard (`/owner/dashboard`)
- `localStorage`-backed booking cart, demo checkout, and live booking status updates
- Ready for static deployment on Vercel (`vercel.json`) and Netlify (`public/_redirects`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Demo Owner Login
- Route: `/owner/login`
- Username: `owner@kompally`
- Password: `demo-salon-2026`
