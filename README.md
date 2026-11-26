# Fair Trade: landing page

A one-page marketing site for **Fair Trade**, a textile sourcing and manufacturing partner in Karachi, Pakistan.
Built with React, Vite, Tailwind CSS v4, Lenis, GSAP + ScrollTrigger and Framer Motion.
Fonts (loaded in `index.html`): Clash Display for headings and Satoshi for body text (Fontshare, free for commercial use), Instrument Serif italic for *emphasis* words and Geist Mono for labels (Google Fonts).

## Setup

Requires Node 18 or newer.

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build locally
```

## Where to change things

| What | Where |
|---|---|
| Headlines, body copy, labels, stats, contact details, footer | `src/data/content.js` |
| Product categories (cards + quote form dropdown) | `src/data/products.js` |
| Services | `src/data/services.js` |
| Process steps | `src/data/process.js` |
| Testimonials | `src/data/testimonials.js` |
| **All images** (URL + alt text) | `src/data/images.js` |
| Colors, fonts, type scale | `src/styles/globals.css` (`@theme` block at the top) + font link in `index.html` |
| Logo | `src/components/Logo.jsx` |
| Quote form submission (API call) | `src/lib/api.js` → `submitQuoteRequest()` |
| SEO / Open Graph tags, Google Fonts | `index.html` |
| Favicon | `public/favicon.svg` |

Copy uses two small markers: `*word*` renders as italic emphasis (Indigo on light sections, Gold on dark ones), and `\n` forces a line break in headings.

### Placeholders to fill in

Search the project for `TODO` to find all of them. They include:

- Stats in the About and Quality sections (the current numbers are dummies so the count-up animation can run)
- Year founded (`brand.founded`, shown in the hero badge and footer)
- Address, phone, email and WhatsApp number (`contactDetails`)
- Testimonials (names, roles, companies)
- Client logos (`Clients.jsx` explains how to swap boxes for real logo files)
- Canonical URL and share image in `index.html`
- The kitchen linen photo and the other Unsplash placeholders
- Certifications: deliberately **not** mentioned anywhere. A comment in `src/sections/Ethics.jsx` marks where to add them once confirmed.

### Images

Unsplash URLs are resized and served as WebP/AVIF automatically by `src/lib/img.js`. To use your own photos, put them in `public/images/` and set `src: '/images/your-file.jpg'`. Other URLs are used exactly as given.

### Connecting the form

The form validates in the browser and then calls `submitQuoteRequest(formData)` in `src/lib/api.js`. That function currently waits 1.4 seconds and reports success. Replace its body with a real `fetch` to your backend or form service. Throwing an error shows the form's error message.

## Project structure

```
src/
  components/  Navbar, Loader, Cursor, Marquee, SectionLabel, SwatchCard, Button,
               GrainOverlay, SplitText, RevealImage, CountUp, WorldMap
  sections/    Hero, Manifesto, Collection, Services, Process, Quality, Ethics,
               Reach, Testimonials, Clients, ContactCTA, Footer
  hooks/       useLenis (SmoothScrollProvider + useScrollTo), useSplitReveal, useReducedMotion
  data/        content, products, services, process, testimonials, images, worldShapes
  lib/         gsap setup, image helpers, text helpers, form API stub
  styles/      globals.css
  App.jsx
```

## Motion notes

- Lenis is created once in `SmoothScrollProvider` and driven by GSAP's ticker. It stops while the intro and the mobile menu are open.
- The intro plays in full once per browser session (`sessionStorage`). Later visits get a 0.6s fade.
- Every GSAP animation is created inside `gsap.context()` or `gsap.matchMedia()` and reverted on unmount.
- With `prefers-reduced-motion`, there is no intro loader, Lenis, pinning, parallax or custom cursor, and content fades in.
- On screens narrower than 1024px, the pinned horizontal Collection becomes a swipe carousel with snap points.
