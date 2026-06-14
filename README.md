# Scriptae Consult — Landing Page

A modern landing page for Scriptae Consult, a policy & research writing consultancy.
**Clarity, Strategy, Results** — strategic writing for admissions, research & impact.

## Stack

- **Vue 3** + Vite
- **GSAP** (ScrollTrigger) — line reveals, scroll-scrubbed statement, staggered section entrances
- **Three.js** — lazy-loaded particle field in the hero (custom shaders, mouse parallax)
- Fonts: Fraunces (display serif) + Inter (sans)

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  components/
    NavBar.vue        # fixed nav, mobile hamburger menu
    HeroSection.vue   # Three.js canvas + GSAP intro timeline
    MarqueeStrip.vue  # infinite service ticker
    AboutSection.vue  # scroll-scrubbed word reveal + values
    ServicesSection.vue
    ProcessSection.vue
    CtaSection.vue    # WhatsApp + email contact
    FooterSection.vue
  styles/base.css     # design tokens, shared helpers
```

Respects `prefers-reduced-motion`. Contact: WhatsApp 024 225 7095 · scriptaeconsult@gmail.com
