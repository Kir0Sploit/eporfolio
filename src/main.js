import './styles/base.css';
import './styles/chapters.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { buildContent, setLang, getLang } from './render.js';
import { initLightbox } from './lightbox.js';
import { initShare } from './share.js';

gsap.registerPlugin(ScrollTrigger);
let lenisRef = null;

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_TOUCH = window.matchMedia('(max-width: 780px)').matches;

// ---------------------------------------------------------------- build
buildContent();
initLightbox();
initShare();
if (REDUCED) document.body.classList.add('no-motion');

// Pause smooth-scroll while the lightbox is open
document.addEventListener('lightbox:open', () => { document.body.style.overflow = 'hidden'; lenisRef && lenisRef.stop(); });
document.addEventListener('lightbox:close', () => { document.body.style.overflow = ''; lenisRef && lenisRef.start(); });

// ---------------------------------------------------------------- lazy images
const lazyIO = new IntersectionObserver((entries, obs) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const img = e.target;
    const src = img.getAttribute('data-src');
    if (src) { img.src = src; img.removeAttribute('data-src'); }
    obs.unobserve(img);
  });
}, { rootMargin: '400px 0px' });
function refreshLazy() {
  document.querySelectorAll('img[data-src]').forEach((i) => lazyIO.observe(i));
}
refreshLazy();
document.addEventListener('langchange', () => setTimeout(refreshLazy, 10));
// Safety net: force-load any image the observer missed after the page settles.
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('img[data-src]').forEach((img) => {
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    });
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }, 1800);
});

// ---------------------------------------------------------------- split text
function splitChars(node) {
  const text = node.textContent.trim();
  node.setAttribute('aria-label', text);
  node.textContent = '';
  const frag = document.createDocumentFragment();
  [...text].forEach((ch) => {
    const s = document.createElement('span');
    s.className = 'char';
    s.style.display = 'inline-block';
    s.style.willChange = 'transform';
    s.textContent = ch === ' ' ? '\u00A0' : ch;
    frag.appendChild(s);
  });
  node.appendChild(frag);
  return node.querySelectorAll('.char');
}

// ---------------------------------------------------------------- language
document.getElementById('langToggle').addEventListener('click', () => {
  setLang(getLang() === 'en' ? 'bm' : 'en');
});

// ---------------------------------------------------------------- preloader
function runPreloader() {
  const pre = document.getElementById('preloader');
  const bar = document.getElementById('preBar');
  return new Promise((resolve) => {
    const tl = gsap.timeline();
    tl.set('#preWord', { opacity: 0, letterSpacing: '0.8em' })
      .to('#preWord', { opacity: 1, letterSpacing: '0.4em', duration: 1, ease: 'power3.out' })
      .to(bar, { width: '100%', duration: 1.1, ease: 'power2.inOut' }, 0.2)
      .to(pre, {
        yPercent: -100, duration: 1, ease: 'power4.inOut',
        onStart: resolve,
        onComplete: () => { pre.style.display = 'none'; },
      }, '+=0.15');
  });
}

// ---------------------------------------------------------------- hero intro
function heroIntro() {
  const lines = document.querySelectorAll('.hero__title .line');
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  lines.forEach((l) => {
    const chars = splitChars(l);
    tl.from(chars, { yPercent: 120, opacity: 0, duration: 1, stagger: 0.03 }, l.classList.contains('line--out') ? '-=0.85' : 0);
  });
  tl.from('.hero__eyebrow', { opacity: 0, y: 20, duration: 0.8 }, 0.2)
    .from('.hero__meta', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
    .from('.hero__scroll', { opacity: 0, duration: 0.6 }, '-=0.4');
}

// ---------------------------------------------------------------- section titles
function titleReveals() {
  document.querySelectorAll('.section-title span[data-split], .outro__title span[data-split]').forEach((node) => {
    const chars = splitChars(node);
    gsap.from(chars, {
      scrollTrigger: { trigger: node, start: 'top 85%' },
      yPercent: 110, opacity: 0, duration: 0.9, ease: 'power4.out', stagger: 0.025,
    });
  });
}

// ---------------------------------------------------------------- generic reveals
function reveals() {
  gsap.utils.toArray('[data-reveal]').forEach((n) => {
    gsap.fromTo(n, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: n, start: 'top 88%' },
    });
  });
  // skill bars fill on scroll
  gsap.utils.toArray('.skillbar__fill').forEach((n) => {
    gsap.from(n, {
      scaleX: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: n, start: 'top 92%' },
    });
  });
  // fade-up for cards, films, figures, posters, skus, social cells
  gsap.utils.toArray('.card, .film, .frame__gallery figure, .poster, .sku, .social-block, .campaign-extra__item').forEach((n) => {
    gsap.fromTo(n, { opacity: 0, y: 60 }, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: n, start: 'top 90%' },
    });
  });
}

// ---------------------------------------------------------------- parallax
function parallax() {
  gsap.utils.toArray('[data-parallax]').forEach((n) => {
    const depth = parseFloat(n.dataset.parallax) || 0.1;
    gsap.fromTo(n.querySelector('img') || n, { yPercent: -depth * 100 }, {
      yPercent: depth * 100, ease: 'none',
      scrollTrigger: { trigger: n, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

// ---------------------------------------------------------------- horizontal gallery
function horizontalGallery() {
  const gallery = document.getElementById('brandGallery');
  const track = document.getElementById('brandTrack');
  if (!gallery || !track) return;
  const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth * 0.9);
  if (getDist() <= 0) return;
  gsap.to(track, {
    x: () => -getDist(),
    ease: 'none',
    scrollTrigger: {
      trigger: '#identity',
      start: 'top top',
      end: () => '+=' + getDist(),
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });
}

// ---------------------------------------------------------------- EDM device scroll
function deviceScroll() {
  const device = document.querySelector('.device');
  if (!device) return;
  const img = device.querySelector('.device__scroll img');
  const inner = () => {
    if (!img.naturalWidth) return 0;
    const renderedH = device.clientWidth * (img.naturalHeight / img.naturalWidth);
    return Math.max(0, renderedH - device.clientHeight);
  };
  gsap.to(img, {
    y: () => -inner(),
    ease: 'none',
    scrollTrigger: { trigger: '#signal', start: 'top 40%', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true },
  });
}

// ---------------------------------------------------------------- chapter bg + HUD
function chapterSystem() {
  const hudChapter = document.getElementById('hudChapter');
  const hudProgress = document.getElementById('hudProgress');
  const sections = gsap.utils.toArray('.chapter');

  sections.forEach((sec) => {
    const bg = sec.dataset.bg;
    const fg = sec.dataset.fg || '#f4f4f2';
    const name = sec.dataset.name || '';
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => {
        if (!self.isActive) return;
        gsap.to(document.body, { backgroundColor: bg, color: fg, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
        hudChapter.textContent = name;
      },
    });
  });

  // overall progress
  gsap.to(hudProgress, {
    width: '100%', ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true },
  });
}

// ---------------------------------------------------------------- init
async function init() {
  titleReveals();
  reveals();

  if (!REDUCED) {
    // Lenis smooth scroll
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    lenisRef = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    parallax();
    if (!IS_TOUCH) horizontalGallery();
    deviceScroll();
    chapterSystem();
    // Lazy-load the Three.js moment only when the Motion chapter is near.
    const motionSec = document.getElementById('motion');
    if (motionSec) {
      const glGate = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          glGate.disconnect();
          import('./gl.js').then((m) => m.initFilmGL({ reduced: REDUCED })).catch(() => {});
        }
      }, { rootMargin: '600px 0px' });
      glGate.observe(motionSec);
    }
  } else {
    // still show chapter names + set section bg statically via first paint
    chapterSystem();
  }

  ScrollTrigger.refresh();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

// boot
document.fonts.ready.finally(async () => {
  if (!REDUCED) await runPreloader();
  else document.getElementById('preloader').style.display = 'none';
  heroIntro();
  init();
});
