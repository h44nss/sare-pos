# Sare POS — Landing Page

Modern SaaS marketing site for **Sare POS**, built with Next.js App Router, Tailwind CSS, and Framer Motion.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Framer Motion](https://www.framer.com/motion/)
- TypeScript

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Routes, layout, SEO (robots, sitemap)
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── mockups/      # Interactive product mockups
│   ├── sections/     # Landing page sections
│   └── ui/           # Reusable UI primitives
└── lib/              # Utilities
```

## Sections

1. Hero — full viewport with interactive dashboard mockup
2. Social Proof — logos & stats
3. Problem — storytelling transition
4. Product Showcase — sticky scroll feature highlights
5. How It Works — timeline
6. Pricing — Starter / Growth / Pro
7. Comparison — Traditional POS vs Sare POS
8. Testimonials
9. Final CTA
10. Footer
