# Nexora website

A responsive React + Vite website with a monochrome Modern Industrial visual direction.

## Requirements
- Node.js 18+ (20+ recommended)
- npm

## Run locally
Open this folder in a terminal and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing
Edit `src/App.jsx` near the top:

- `WHATSAPP_NUMBER`: replace `923000000000` with your WhatsApp number, digits only, including country code.
- `CONTACT_EMAIL`: replace `hello@yourdomain.com` with your real business email.
- `BRAND_NAME`: change `Nexora` if you choose a different final brand.

The contact form uses a `mailto:` link. It opens the visitor's email application and does not store submissions. For a server-backed form, connect a form service or your own backend.

The three project visuals are illustrative demo concepts, not client case studies. Replace their copy and visuals with real work when available.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. Deploy the contents of `dist/` to Vercel, Netlify, or a web server configured for a Vite single-page app.
