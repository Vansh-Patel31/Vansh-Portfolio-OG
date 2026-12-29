# Vansh Patel — Personal Portfolio

> **Full-Stack Web, Mobile & Desktop Engineer** — A modern, high-craft personal portfolio built with **Next.js 15**, **Tailwind CSS v4**, **TypeScript**, and **Lenis** smooth scrolling.

**Live Site:** [vansh-portfolio-tau-brown.vercel.app](https://vansh-portfolio-tau-brown.vercel.app/)

---

## Highlights & Features

- **Minimal Poster Hero** — Seamless dark-mode radial portrait blend, crisp gallery card in light mode, giant parallax background typography, and scroll-depth motion.
- **Dark & Light Mode** — Instant theme switcher persisted in `localStorage` with zero flash on load.
- **Smooth Motion System**
  - GPU-accelerated live scroll progress bar (`transform: scaleX`)
  - Scroll-linked active section indicator sliding smoothly in the floating navbar
  - Sticky card-stacking deck scroll animation for featured projects (desktop & mobile)
  - 3D perspective tilt + radial cursor-glow cards
  - Dual-row infinite typographic marquee (pauses on hover)
  - Glyph-decode scramble section eyebrows & animated count-up metrics
  - Magnetic buttons, tactile film grain overlay, and `Lenis` smooth scrolling
- **Custom SEO & Social Previews** — Dynamic Next.js App Router favicon (`src/app/icon.tsx`) and `1200×630` Open Graph preview card (`src/app/opengraph-image.tsx`).
- **Fully Responsive** — Tuned specifically for both desktop and mobile viewports.

---

## Featured Sections

| Section | Description |
|---|---|
| **Hero & Intro** | Centered studio portrait, animated `VANSH PATEL` display heading, role overview, and social links. |
| **01 / Experience** | `Independent Builder` (`Present`) and `Software Developer Intern` at `MK SOFT. SERVICE` (`2 Months`). |
| **02 / Projects** | Interactive filterable sticky card deck featuring **Flick-A-Verse Mobile**, **BloodSync React**, and **Flick SnapCode**. |
| **03 / Collaborations** | Live production client websites delivered during internship at `MK SOFT. SERVICE`. |
| **04 / Snapshot** | Key engineering highlights (`15+ Platforms Shipped`, `100% Focus on UI`, `24/7 Always Building`). |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS Custom Properties
- **Typography:** Space Grotesk, Inter, JetBrains Mono (`next/font/google`)
- **Smooth Scroll:** Lenis
- **Icons:** Lucide React
- **Deployment:** Vercel (auto-deploys from `main`)

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, animations, typography styles
│   ├── icon.tsx             # Dynamic 32x32 favicon
│   ├── layout.tsx           # Root layout, fonts, theme init script
│   ├── opengraph-image.tsx  # Dynamic 1200x630 OG share card
│   └── page.tsx             # Main portfolio page
├── components/
│   ├── AnimatedCounter.tsx  # Count-up stats animation
│   ├── BootScreen.tsx       # Minimalist progress preloader
│   ├── Header.tsx           # Floating nav with active section indicator
│   ├── HeroSection.tsx      # Parallax hero & theme-aware portrait
│   ├── Magnetic.tsx         # Magnetic hover pull wrapper
│   ├── Marquee.tsx          # Dual-row infinite skill marquee
│   ├── ProjectsSection.tsx  # Filterable sticky stacking project deck
│   ├── ScrambleText.tsx     # Cipher-decode eyebrow animation
│   ├── ScrollProgress.tsx   # Live top scroll progress bar
│   ├── ScrollReveal.tsx     # IntersectionObserver reveal animation
│   ├── SmoothScroll.tsx     # Lenis smooth scrolling setup
│   ├── SpotlightCard.tsx    # 3D tilt + radial glow card
│   └── ThemeToggle.tsx      # Dark / Light mode toggle
└── data/
    └── portfolio.ts         # Centralized profile, experience, projects & stats
```

---

## Local Development

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Type check
npx tsc --noEmit

# Production build
npm run build
```

---

## Connect

- **GitHub:** [github.com/Vansh-Patel31](https://github.com/Vansh-Patel31)
- **X (Twitter):** [x.com/FlickForReal69](https://x.com/FlickForReal69)
- **Instagram:** [instagram.com/Vansh._.patel31](https://instagram.com/Vansh._.patel31)

---

## License

**All Rights Reserved — Copyright (c) 2026 Flick (Vansh Patel / Vansh-Patel31)**

This repository is public for **viewing and evaluation only**. You may not copy, modify, redistribute, or reuse any part of this codebase, design, or assets without prior written permission. See the [LICENSE](./LICENSE) file for full terms.
