# Nad Oun — Portfolio

An award-worthy portfolio for a **Senior Shopify Full-Stack Developer**. Dark, minimal, handcrafted, and fast — built to convince CTOs and Shopify Plus agencies in under 15 seconds.

## ✨ Highlights

- **Signature Commerce Intelligence Network** — a full-screen, 60fps interactive canvas (`components/canvas/commerce/`). 2,000–8,000 Typed-Array particles organise into clusters via a procedural **flow field**, wire into a glowing mesh, and route **order / API / analytics pulses** that light nodes as they pass. The cursor is an **optimisation field** (re-routes, doesn't shove); **scroll evolves the network from startup → enterprise**; ambient Shopify labels and abstract commerce glyphs fade through five **parallax depth layers** with offscreen **bloom**. Zero libraries — spatial hash, object pooling, `OffscreenCanvas`, `devicePixelRatio`, no allocations in the hot loop, tab-hidden pause, reduced-motion + low-end scaling.
- **Scroll-driven motion** — reveals, parallax, magnetic buttons, 3D tilt cards, animated timeline & count-up metrics (Framer Motion).
- **Handcrafted mockups** — pure CSS/SVG Shopify admin dashboard, headless storefront and mobile PDP previews (no image payload).
- **Production quality** — fully static export, SEO metadata + JSON-LD Person schema, `robots.txt` + `sitemap.xml`, accessibility (skip link, focus rings, reduced-motion), responsive everywhere.

## 🧱 Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · HTML Canvas · `next/font`

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the build
```

## 📁 Structure

```
app/            layout, page, globals, robots, sitemap
components/
  canvas/
    CommerceCanvas.tsx   React mount (owns <canvas> + engine lifecycle)
    commerce/            framework-agnostic engine
      config.ts          all tuning: palette, counts, forces, timings
      CommerceNetwork.ts particles, pulses, cursor field, scroll, render
      SpatialGrid.ts     allocation-free spatial hash
      FlowField.ts       procedural flow field
      glyphs.ts          abstract commerce icons
  layout/       Navbar, Footer
  sections/     Hero, About, Experience, Skills, Expertise,
                Achievements, Projects, Apps, Headless,
                Testimonials, Blog, Contact
  ui/           Reveal, MagneticButton, TiltCard, SectionHeading,
                Marquee, Icons
  mockups/      CSS/SVG Shopify UI previews
lib/data.ts     all copy & content (single source of truth)
```

## 🔧 Customizing

- **Content** — everything lives in `lib/data.ts` (profile, experience, projects, apps, metrics, testimonials, posts).
- **Portrait** — replace the placeholder block in `components/sections/Hero.tsx` with a real image.
- **Colors / tokens** — `tailwind.config.ts` (Shopify green + violet accents) and `app/globals.css`.
- **Domain** — update `siteUrl` in `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`.
