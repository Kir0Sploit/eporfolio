# Musaab Mustapha — Creative Portfolio

An interactive documentary-style portfolio for **Musaab bin Mustapha**, a self-taught graphic designer from Kota Bharu, Malaysia. Built as a single-page cinematic scroll experience.

## Stack
- **Vite** — static build, ideal for GitHub Pages
- **Lenis** — physical smooth scrolling
- **GSAP + ScrollTrigger** — scroll-choreographed reveals, pinned horizontal gallery, chapter colour transitions
- **Three.js** — one scoped WebGL moment on the Motion chapter (scroll-velocity displacement + hover distortion), lazy-loaded only when that chapter approaches

## Structure
```
site/
  index.html          # chapter shells + SEO content
  src/
    main.js           # scroll/animation orchestration
    render.js         # DOM builder + bilingual (EN/BM) system
    gl.js             # scoped Three.js film effect (code-split)
    data.js           # all content extracted from the real portfolio
    styles/           # base + chapters CSS
  public/media/       # 57 optimised WebP assets (~4 MB total)
```

## Develop
```bash
cd site
npm install
npm run dev
```

## Build
```bash
npm run build      # outputs to site/dist
npm run preview
```

## Deploy (GitHub Pages)
A workflow at `.github/workflows/deploy.yml` builds `site/` and publishes on every push to `main`.
1. Push this repo to GitHub.
2. Settings → Pages → Source: **GitHub Actions**.
3. Done — the site deploys automatically.

The build uses a **relative base** (`base: './'`), so it works on both `user.github.io` and project pages (`user.github.io/repo/`) with no config changes.

## Accessibility & performance
- Full `prefers-reduced-motion` fallback (no smooth-scroll, no pins, no WebGL — static reveals instead)
- Lazy-loaded imagery via IntersectionObserver
- Three.js code-split and only fetched near the Motion chapter
- Initial JS ~56 KB gzip; media re-encoded from 276 MB of source down to ~4 MB

## Content note
All copy, project names, clients, years and the four Instagram film links were extracted directly from Musaab's portfolio PDF and campaign files. Bilingual strings (English / Bahasa Melayu) drive the EN/BM toggle in the header.
