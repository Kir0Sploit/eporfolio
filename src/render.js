import {
  profile, timeline, branding, social, campaign, motion,
  posters, accolades, photography, chapters, categories,
} from './data.js';
import { openLightbox } from './lightbox.js';

let lang = 'en';
export const getLang = () => lang;
const t = (v) => (v && typeof v === 'object' ? (v[lang] ?? v.en) : v);
const media = (p) => `media/${p}`;

const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

// language-bound nodes
const bind = [];
function reg(node, get, attr = 'text') { bind.push({ node, get, attr }); apply({ node, get, attr }); }
function apply(b) {
  const val = b.get();
  if (b.attr === 'text') b.node.textContent = val;
  else b.node.setAttribute(b.attr, val);
}

export function setLang(next) {
  lang = next;
  bind.forEach(apply);
  document.querySelectorAll('.lang span[data-on]').forEach((s) => {
    s.classList.toggle('is-active', s.dataset.on === lang);
  });
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

// helper: make an element open a lightbox gallery
function zoomable(node, list, i = 0) {
  node.classList.add('zoomable');
  node.addEventListener('click', (e) => { e.preventDefault(); openLightbox(list, i); });
}

// category badge (colour-coded, language-bound)
function catBadge(catKey) {
  const c = categories[catKey];
  if (!c) return document.createComment('no-cat');
  const span = el('span', 'catbadge');
  span.style.setProperty('--cat', c.color);
  reg(span, () => t(c.label));
  return span;
}
function addChapterBadge(chapterId, catKey) {
  const head = document.querySelector(`#${chapterId} .chapter__head`);
  if (head) head.appendChild(catBadge(catKey));
}

export function buildContent() {
  reg(document.querySelector('[data-i18n="role"]'), () => t(profile.role));
  reg(document.querySelector('[data-i18n="bio"]'), () => t(profile.bio));

  // availability status pill in hero
  const heroInner = document.querySelector('.hero__inner');
  const heroMeta = document.querySelector('.hero__meta');
  if (heroInner && heroMeta && profile.availability) {
    const avail = el('p', 'hero__avail');
    avail.appendChild(el('span', 'hero__avail-dot'));
    const txt = el('span', 'hero__avail-text');
    reg(txt, () => t(profile.availability));
    avail.appendChild(txt);
    heroInner.insertBefore(avail, heroMeta);
  }

  const skills = document.getElementById('skills');
  profile.skills.forEach((s) => {
    const li = el('li', 'skillbar');
    li.innerHTML = `
      <div class="skillbar__top"><span>${s.name}</span><span class="skillbar__pct">${s.level}%</span></div>
      <div class="skillbar__track"><span class="skillbar__fill" style="--lvl:${s.level}%"></span></div>`;
    skills.appendChild(li);
  });
  const disc = document.getElementById('disciplines');
  profile.disciplines.forEach((d) => disc.appendChild(el('li', null, d)));

  const tl = document.getElementById('timeline');
  timeline.forEach((row) => {
    const r = el('div', 'timeline__row');
    r.appendChild(el('span', 'timeline__year', row.year));
    const lbl = el('span', 'timeline__label');
    reg(lbl, () => t(row.label));
    r.appendChild(lbl);
    r.appendChild(el('span', 'timeline__kind', row.kind));
    r.setAttribute('data-reveal', 'up');
    tl.appendChild(r);
  });

  // ---- Identity gallery (multi-image projects) ----
  const bt = document.getElementById('brandTrack');
  branding.forEach((b) => {
    const gallery = b.imgs.map((im) => ({ src: media(im), cap: `${b.title} — ${b.client}` }));
    const c = el('article', 'card');
    const thumbs = b.imgs.slice(1, 3).map((im) => `<span class="card__thumb"><img data-src="${media(im)}" alt=""></span>`).join('');
    c.innerHTML = `
      <div class="card__media"><img data-src="${media(b.imgs[0])}" alt="${b.alt}">
        <span class="card__count">${b.imgs.length} ✕</span>
      </div>
      <div class="card__thumbs">${thumbs}</div>
      <div class="card__meta">
        <div><div class="card__title">${b.title}</div><div class="card__client">${b.client}</div></div>
        <div class="card__year">${b.year}</div>
      </div>`;
    c.querySelector('.card__media').appendChild(catBadge(b.cat));
    zoomable(c.querySelector('.card__media'), gallery, 0);
    bt.appendChild(c);
  });

  // ---- The Wins: accolade ticker + poster grid ----
  const ticker = document.getElementById('winsTicker');
  if (ticker) {
    const line = accolades.map((a) => `<span class="wins__item"><em id="acc-${a.title.replace(/\W/g,'')}"></em> ${a.title}</span>`).join('<span class="wins__dot">◆</span>');
    ticker.innerHTML = `<div class="wins__row">${line}${line}</div>`;
    accolades.forEach((a) => {
      document.querySelectorAll(`#acc-${a.title.replace(/\W/g,'')}`).forEach((n) => reg(n, () => t(a.result)));
    });
  }
  const pg = document.getElementById('posterGrid');
  const posterGallery = posters.map((p) => ({ src: media(p.img), cap: `${p.title} — ${t(p.tag)}` }));
  posters.forEach((p, i) => {
    const fig = el('figure', 'poster');
    const kindNode = () => t(p.tag);
    fig.innerHTML = `
      <div class="poster__media"><img data-src="${media(p.img)}" alt="${p.title} poster"></div>
      <div class="poster__meta"><span class="poster__title">${p.title}</span><span class="poster__tag"></span></div>`;
    reg(fig.querySelector('.poster__tag'), kindNode);
    fig.querySelector('.poster__media').appendChild(catBadge(p.cat));
    zoomable(fig.querySelector('.poster__media'), posterGallery, i);
    pg.appendChild(fig);
  });

  // ---- The Signal: Grab Finance promo-comms SKUs (bilingual) ----
  reg(document.getElementById('campaignNote'), () => t(campaign.note));
  const signalHead = document.querySelector('#signal .chapter__head');
  if (signalHead && campaign.client) {
    const clientTag = el('span', 'client-tag', `Client · <strong>${campaign.client}</strong>`);
    signalHead.insertBefore(clientTag, signalHead.querySelector('.section-title').nextSibling);
  }
  const stage = document.getElementById('signalStage');
  campaign.skus.forEach((sku) => {
    const card = el('article', `sku sku--${sku.ratio}`);
    const img = el('img');
    img.alt = t(sku.name);
    reg(img, () => media(sku[lang]), 'data-src');
    const media__ = el('div', 'sku__media');
    media__.appendChild(img);
    card.appendChild(media__);
    const meta = el('div', 'sku__meta');
    const nameEl = el('span', 'sku__name');
    reg(nameEl, () => t(sku.name));
    meta.appendChild(nameEl);
    meta.appendChild(el('span', 'sku__lang', 'EN · BM'));
    card.appendChild(meta);
    // lightbox shows current language full-size
    media__.classList.add('zoomable');
    media__.addEventListener('click', () => openLightbox([{ src: media(sku[lang]), cap: `${t(sku.name)} · ${lang.toUpperCase()}` }], 0));
    stage.appendChild(card);
  });
  // social + winners row
  const extras = el('div', 'sku sku--wide sku--group');
  extras.innerHTML = `<div class="sku__meta"><span class="sku__name">Social Posts &amp; Contest Winner Announcements</span><span class="sku__lang">Grab Finance</span></div>`;
  const grid = el('div', 'campaign-extra');
  [...campaign.social, ...campaign.winners].forEach((im, i, arr) => {
    const a = el('div', 'campaign-extra__item');
    a.innerHTML = `<img data-src="${media(im)}" alt="Campaign asset">`;
    zoomable(a, arr.map((s) => ({ src: media(s), cap: 'Campaign asset' })), i);
    grid.appendChild(a);
  });
  extras.appendChild(grid);
  stage.appendChild(extras);

  // ---- Social media (societies) ----
  const socialStage = document.getElementById('socialStage');
  social.forEach((s) => {
    const gallery = s.imgs.map((im) => ({ src: media(im), cap: `${s.title} — ${s.client}` }));
    const block = el('div', 'social-block');
    const head = el('div', 'social-block__head', `<span>${s.title}</span><span class="social-block__client">${s.client}</span>`);
    head.appendChild(catBadge(s.cat));
    block.appendChild(head);
    const g = el('div', 'social-block__grid');
    s.imgs.forEach((im, i) => {
      const cell = el('div', 'social-block__cell');
      cell.innerHTML = `<img data-src="${media(im)}" alt="${s.title}">`;
      zoomable(cell, gallery, i);
      g.appendChild(cell);
    });
    block.appendChild(g);
    socialStage.appendChild(block);
  });

  // ---- Motion reel ----
  const reel = document.getElementById('motionReel');
  motion.forEach((m) => {
    const f = el('article', 'film');
    f.style.setProperty('--accent', m.accent);
    f.innerHTML = `
      <a class="film__media" href="${m.url}" target="_blank" rel="noopener" aria-label="Watch ${m.title} on Instagram" data-gl="${media(m.img)}">
        <img data-src="${media(m.img)}" alt="${m.alt}">
        <span class="film__play"><span></span></span>
      </a>
      <div class="film__text">
        <div class="film__kind"></div>
        <h3 class="film__title">${m.title}</h3>
        <div class="film__tool">Directed &amp; edited · ${m.tool}</div>
        <a class="film__link" href="${m.url}" target="_blank" rel="noopener">Watch the full reel on Instagram ↗</a>
      </div>`;
    reel.appendChild(f);
    reg(f.querySelector('.film__kind'), () => t(m.kind));
  });

  // ---- Photography ----
  const photo = document.getElementById('photoGallery');
  const photoGallery = photography.map((p) => ({ src: media(p.img), cap: p.alt }));
  photography.forEach((p, i) => {
    const fig = el('figure');
    fig.innerHTML = `<img data-src="${media(p.img)}" alt="${p.alt}">`;
    zoomable(fig, photoGallery, i);
    photo.appendChild(fig);
  });

  // ---- Contact ----
  const c = document.getElementById('contact');
  c.innerHTML = `
    <a href="mailto:${profile.contact.email}">Email</a>
    <a href="${profile.contact.instagram}" target="_blank" rel="noopener">Instagram</a>
    <a href="${profile.contact.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`;

  // chapter-level category tags
  addChapterBadge('signal', 'work');      // client promo-comms campaign
  addChapterBadge('motion', 'passion');   // short films
  addChapterBadge('frame', 'side');       // convocation photography (side gigs)

  // legend in the About section
  const legendHost = document.querySelector('.about__body');
  if (legendHost) {
    const legend = el('div', 'legend');
    legend.innerHTML = '<span class="micro">Project types — the colour tag on each work shows its context</span>';
    const row = el('div', 'legend__row');
    Object.entries(categories).forEach(([, c]) => {
      const item = el('span', 'legend__item');
      item.style.setProperty('--cat', c.color);
      const label = el('span');
      reg(label, () => t(c.label));
      item.appendChild(label);
      row.appendChild(item);
    });
    legend.appendChild(row);
    legendHost.appendChild(legend);
  }

  window.__chapters = chapters.map((ch) => ({ ...ch }));
}
