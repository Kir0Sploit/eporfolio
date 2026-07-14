// All content is extracted from Musaab's actual portfolio PDF + campaign assets.
// Bilingual strings: en / bm (Bahasa Melayu).

export const profile = {
  name: 'Musaab bin Mustapha',
  mark: 'MUS',
  year: '2026',
  role: { en: 'Self-taught Graphic Designer', bm: 'Pereka Grafik Autodidak' },
  location: 'Kg Baru Sg Buloh · Malaysia',
  bio: {
    en: "I'm Musaab bin Mustapha, a self-taught graphic designer based in Kg Baru Sg Buloh, Malaysia. I work across brand identity, posters, bilingual campaigns, film and photography. I've delivered real client work for Grab Finance, led multimedia teams at university, and won national and campus design competitions. My focus is simple: clear, on-brand work that gets results.",
    bm: "Saya Musaab bin Mustapha, pereka grafik autodidak dari Kg Baru Sg Buloh, Malaysia. Saya bekerja merentasi identiti jenama, poster, kempen dwibahasa, filem dan fotografi. Saya telah menghasilkan kerja klien sebenar untuk Grab Finance, mengetuai pasukan multimedia di universiti, dan memenangi pertandingan reka bentuk peringkat kebangsaan serta kampus. Fokus saya mudah: kerja yang jelas, menepati jenama dan memberi hasil.",
  },
  availability: {
    en: 'Available for new roles from 17 August 2026',
    bm: 'Tersedia untuk peranan baharu mulai 17 Ogos 2026',
  },
  contact: {
    email: 'musaabmustapha.photohub@gmail.com',
    instagram: 'https://instagram.com/mus.mph',
    linkedin: 'https://www.linkedin.com/in/musaab-m-b63674246',
  },
  skills: [
    { name: 'Adobe Photoshop', level: 92 },
    { name: 'Adobe Illustrator', level: 88 },
    { name: 'Canva', level: 90 },
    { name: 'Adobe Premiere Pro', level: 85 },
    { name: 'DaVinci Resolve', level: 78 },
    { name: 'Adobe Lightroom', level: 80 },
  ],
  disciplines: ['Brand Identity', 'Poster Design', 'Typography', 'Social Campaigns', 'Film & Motion', 'Photography'],
};

// Project categories used to differentiate the nature of each work.
export const categories = {
  uni:     { label: { en: 'University Project', bm: 'Projek Universiti' }, color: '#0090c0' },
  side:    { label: { en: 'Side Project',       bm: 'Projek Sampingan' }, color: '#c3a24a' },
  passion: { label: { en: 'Passion Project',    bm: 'Projek Minat' },     color: '#00a848' },
  work:    { label: { en: 'Work',               bm: 'Kerja' },           color: '#d0402a' },
};

export const timeline = [
  { year: '2016–2019', label: { en: 'SMK Panji', bm: 'SMK Panji' }, kind: 'education' },
  { year: '2020–2021', label: { en: 'CFS IIUM', bm: 'CFS IIUM' }, kind: 'education' },
  { year: '2021', label: { en: 'Publication & Promotion — Amethyss', bm: 'Penerbitan & Promosi — Amethyss' }, kind: 'org' },
  { year: '2022', label: { en: 'Asst. Head of Multimedia', bm: 'Penolong Ketua Multimedia' }, kind: 'org' },
  { year: '2023', label: { en: 'Publication & Promotion — KLMSS', bm: 'Penerbitan & Promosi — KLMSS' }, kind: 'org' },
  { year: '2024', label: { en: 'Co-chairperson of ITD — Castellan', bm: 'Naib Pengerusi ITD — Castellan' }, kind: 'org' },
  { year: '2021–2025', label: { en: "Bachelor's in Malay for International Communication — IIUM Pagoh", bm: 'Ijazah Sarjana Muda Bahasa Melayu untuk Komunikasi Antarabangsa — IIUM Pagoh' }, kind: 'education' },
  { year: 'Aug–Nov 2025', label: { en: 'Graduate Protégé — Petroliam Nasional Berhad (PETRONAS)', bm: 'Protégé Graduan — Petroliam Nasional Berhad (PETRONAS)' }, kind: 'work' },
  { year: 'Dec 2025–Aug 2026', label: { en: 'Communications Specialist (Contract) — Grab Finance Malaysia', bm: 'Pakar Komunikasi (Kontrak) — Grab Finance Malaysia' }, kind: 'work' },
];

// Chapter 2 — Identity / Branding, Logo & Merch (grouped by project)
export const branding = [
  {
    title: 'Totebag & Identity', client: 'Office of MCOM · KLMSS', year: '2023', cat: 'uni',
    tag: { en: 'Merchandise', bm: 'Cenderahati' },
    imgs: ['brand/tote-klmss.webp', 'brand/tote-klmss-2.webp', 'brand/tote-klmss-3.webp'],
    alt: 'Totebag brand design for KLMSS',
  },
  {
    title: 'Apparel Design', client: 'PERKIM IIUM Pagoh', year: '2023', cat: 'uni',
    tag: { en: 'Apparel', bm: 'Pakaian' },
    imgs: ['brand/shirt-perkim.webp', 'brand/shirt-perkim-a.webp', 'brand/shirt-perkim-b.webp'],
    alt: 'Apparel design for PERKIM IIUM Pagoh',
  },
  {
    title: 'Apparel Design', client: 'IIUMSU Pagoh — Student Union', year: '2023', cat: 'uni',
    tag: { en: 'Apparel', bm: 'Pakaian' },
    imgs: ['brand/shirt-iiumsu.webp', 'brand/shirt-iiumsu-a.webp', 'brand/shirt-iiumsu-b.webp'],
    alt: 'Apparel design for IIUM Pagoh Student Union',
  },
  {
    title: 'Logo & Apparel', client: 'Office of MCOM', year: '2024', cat: 'uni',
    tag: { en: 'Logo · Apparel', bm: 'Logo · Pakaian' },
    imgs: ['brand/logo-mcom.webp', 'brand/shirt-mcom.webp', 'brand/shirt-mcom-a.webp'],
    alt: 'Shirt and logo identity for Office of MCOM',
  },
];

// Chapter — Social media design (student societies)
export const social = [
  { title: 'Social Campaign', client: 'Castellan', cat: 'uni', imgs: ['social/castellan-hero.webp', 'social/castellan-a.webp', 'social/castellan-b.webp', 'social/castellan-c.webp'] },
  { title: 'Social Grid', client: 'Office of MCOM · KLMSS', cat: 'uni', imgs: ['social/mcom-hero.webp', 'social/mcom-1.webp', 'social/mcom-2.webp', 'social/mcom-3.webp', 'social/mcom-4.webp', 'social/mcom-5.webp', 'social/mcom-6.webp'] },
];

// Chapter 3 — The Signal / bilingual promotional-comms SKU campaign.
// Each SKU is a distinct deliverable, shipped in English + Bahasa Melayu.
export const campaign = {
  client: 'Grab Finance',
  note: {
    en: 'Client work for Grab Finance. I designed a complete promotional campaign delivered in two languages — English and Bahasa Melayu — so every asset works for both audiences. It includes web banners, long-scroll marketing emails (EDMs), key visuals, social posts and contest winner announcements. Tap any piece to view it full-size.',
    bm: 'Kerja klien untuk Grab Finance. Saya mereka bentuk kempen promosi lengkap dalam dua bahasa — Inggeris dan Bahasa Melayu — supaya setiap aset sesuai untuk kedua-dua audiens. Ia merangkumi sepanduk web, e-mel pemasaran panjang (EDM), visual utama, siaran sosial dan hebahan pemenang peraduan. Ketik mana-mana karya untuk paparan penuh.',
  },
  skus: [
    { name: { en: 'Web Banner', bm: 'Sepanduk Web' }, ratio: 'wide', en: 'campaign/banner-en.webp', bm: 'campaign/banner-bm.webp' },
    { name: { en: 'Key Visual', bm: 'Visual Utama' }, ratio: 'tall', en: 'campaign/keyvisual-en.webp', bm: 'campaign/keyvisual-bm.webp' },
    { name: { en: 'Marketing Email (EDM)', bm: 'E-mel Pemasaran (EDM)' }, ratio: 'strip', en: 'campaign/edm-en.webp', bm: 'campaign/edm-bm.webp' },
    { name: { en: 'Marketing Email — V3', bm: 'E-mel Pemasaran — V3' }, ratio: 'strip', en: 'campaign/edmv3-en.webp', bm: 'campaign/edmv3-bm.webp' },
    { name: { en: 'Product Page (Long-form)', bm: 'Halaman Produk (Panjang)' }, ratio: 'strip', en: 'campaign/pci-en.webp', bm: 'campaign/pci-bm.webp' },
    { name: { en: 'Info Card', bm: 'Kad Info' }, ratio: 'tall', en: 'campaign/card-en.webp', bm: 'campaign/card-bm.webp' },
  ],
  social: ['campaign/social-1.webp', 'campaign/social-2.webp'],
  winners: ['campaign/winner-1.webp', 'campaign/winner-2.webp', 'campaign/winner-3.webp'],
};

// Chapter 5 — Motion / Film. Real Instagram reels resolved from the PDF links.
export const motion = [
  { title: 'Aku Dah Muak', kind: { en: 'Short Film', bm: 'Filem Pendek' }, tool: 'DaVinci Resolve', img: 'motion/akudahmuak.webp', stills: ['motion/akudahmuak.webp', 'motion/akudahmuak-b.webp'], url: 'https://www.instagram.com/mus.mph/reel/DKKAKRVzx2JJglsKjJ3FrHFOnXajNrbxydhbfk0/', accent: '#6a0d0d', alt: 'Film still from short film Aku Dah Muak' },
  { title: 'Tunggu', kind: { en: 'Short Film', bm: 'Filem Pendek' }, tool: 'DaVinci Resolve', img: 'motion/tunggu.webp', stills: ['motion/tunggu.webp', 'motion/tunggu-b.webp'], url: 'https://www.instagram.com/mus.mph/reel/DJg-hpFTprLe4tPjCChShweSeufd9mb52z8Xkk0/', accent: '#0090c0', alt: 'Film still from short film Tunggu' },
  { title: 'Illusion', kind: { en: 'Short Film', bm: 'Filem Pendek' }, tool: 'Adobe Premiere Pro', img: 'motion/illusion.webp', stills: ['motion/illusion.webp', 'motion/illusion-b.webp'], url: 'https://www.instagram.com/mus.mph/reel/DE2Jrd0Ttxkao1-209so6DFtMy5BJUiSaPXWHw0/', accent: '#00a848', alt: 'Film still from short film Illusion' },
  { title: 'Kereta Api Sarong 2024', kind: { en: 'Event Montage', bm: 'Montaj Acara' }, tool: 'Adobe Premiere Pro', img: 'motion/ksk.webp', stills: ['motion/ksk.webp', 'motion/ksk-b.webp'], url: 'https://www.instagram.com/mus.mph/reel/C_9zdMsIzi87EPbVfIgdWQr14Il1TJYiagFUBE0/', accent: '#c3a24a', alt: 'Event montage still, Kereta Api Sarong Kelate 2024' },
];

// Competition record — the spine of the story (from the PDF poster chapter).
export const accolades = [
  { result: { en: 'Winner', bm: 'Johan' }, title: 'Ramadhan Poster Competition' },
  { result: { en: 'No.1', bm: 'No.1' }, title: 'IIUM Short Film Competition' },
  { result: { en: 'Finalist', bm: 'Finalis' }, title: 'Festival Filem Anak Muda 3' },
  { result: { en: 'Champion', bm: 'Johan' }, title: 'Short Film Competition — IKRAM Malaysia' },
];

// Chapter — Poster gallery (full)
export const posters = [
  { title: 'Ramadhan Poster', cat: 'passion', tag: { en: 'Competition Winner', bm: 'Johan Peraduan' }, img: 'poster/ramadhan.webp' },
  { title: 'IIUM Short Film', cat: 'passion', tag: { en: 'No.1 Competition', bm: 'No.1 Peraduan' }, img: 'poster/iium-shortfilm.webp' },
  { title: 'Festival Filem Anak Muda 3', cat: 'passion', tag: { en: 'Finalist', bm: 'Finalis' }, img: 'poster/ffam3.webp' },
  { title: '3108 CTF', cat: 'uni', tag: { en: 'Cybersecurity Event', bm: 'Acara Keselamatan Siber' }, img: 'poster/ctf-a.webp' },
  { title: 'Short Film Workshop', cat: 'uni', tag: { en: 'Event', bm: 'Acara' }, img: 'poster/workshop.webp' },
  { title: 'IKRAM Malaysia', cat: 'passion', tag: { en: 'Champion Short Film', bm: 'Filem Pendek Johan' }, img: 'poster/ikram.webp' },
  { title: 'Mimpi Hutang', cat: 'passion', tag: { en: 'Short Film Project', bm: 'Projek Filem Pendek' }, img: 'poster/mimpi-a.webp' },
];

// Chapter 5 — Photography (convocation season)
export const photography = [
  'photo/p01.webp', 'photo/p02.webp', 'photo/p03.webp', 'photo/p04.webp',
  'photo/p05.webp', 'photo/p06.webp', 'photo/p07.webp', 'photo/p08.webp',
  'photo/p09.webp', 'photo/p10.webp', 'photo/p11.webp', 'photo/p12.webp',
].map((img) => ({ img, alt: 'Convocation photoshoot by Musaab Mustapha' }));

export const chapters = [
  { id: 'hero', index: '00', label: { en: 'Prologue', bm: 'Prolog' } },
  { id: 'about', index: '01', label: { en: 'The Self-Taught', bm: 'Sang Autodidak' } },
  { id: 'identity', index: '02', label: { en: 'Identity', bm: 'Identiti' } },
  { id: 'wins', index: '03', label: { en: 'The Wins', bm: 'Kemenangan' } },
  { id: 'signal', index: '04', label: { en: 'The Signal', bm: 'Isyarat' } },
  { id: 'motion', index: '05', label: { en: 'Motion', bm: 'Gerakan' } },
  { id: 'frame', index: '06', label: { en: 'The Frame', bm: 'Bingkai' } },
  { id: 'outro', index: '07', label: { en: 'More to Come', bm: 'Bersambung' } },
];
