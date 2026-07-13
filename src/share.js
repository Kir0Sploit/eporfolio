export const SHARE = {
  live: 'https://kir0sploit.github.io/eporfolio/',
  short: 'https://tinyurl.com/2ar24hon',
  pdf: 'Musaab-Mustapha-Portfolio.pdf',
  name: 'Musaab bin Mustapha',
  role: 'Self-taught Graphic Designer',
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Build the downloadable branded QR card (portrait 1080x1350).
async function buildCard() {
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  // background
  ctx.fillStyle = '#001830';
  ctx.fillRect(0, 0, W, H);
  // accent top bar
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, '#00a848');
  grad.addColorStop(1, '#c3f03c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 12);

  const cx = W / 2;
  ctx.textAlign = 'center';

  // eyebrow
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '600 26px "Space Grotesk", sans-serif';
  ctx.fillText('MUS © 2026  ·  CREATIVE PORTFOLIO', cx, 110);

  // name
  ctx.fillStyle = '#f4f4f2';
  ctx.font = '700 66px "Space Grotesk", sans-serif';
  ctx.fillText(SHARE.name, cx, 205);

  // role
  ctx.fillStyle = '#c3f03c';
  ctx.font = '500 32px "Inter", sans-serif';
  ctx.fillText(SHARE.role, cx, 258);

  // white QR panel
  const panel = 560, px = (W - panel) / 2, py = 320;
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, px, py, panel, panel, 32);
  ctx.fill();

  // QR (library loaded on demand)
  const QRCode = (await import('qrcode')).default;
  const qr = document.createElement('canvas');
  await QRCode.toCanvas(qr, SHARE.live, {
    width: 460, margin: 0,
    color: { dark: '#001830', light: '#ffffff' },
    errorCorrectionLevel: 'M',
  });
  ctx.drawImage(qr, cx - 230, py + (panel - 460) / 2, 460, 460);

  // scan prompt
  ctx.fillStyle = '#f4f4f2';
  ctx.font = '600 40px "Space Grotesk", sans-serif';
  ctx.fillText('Scan to view my portfolio', cx, py + panel + 90);

  // url
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '500 30px "Inter", sans-serif';
  ctx.fillText(SHARE.short, cx, py + panel + 145);

  // footer
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.font = '500 24px "Space Grotesk", sans-serif';
  ctx.fillText('Kg Baru Sg Buloh · Malaysia · 2026', cx, H - 60);

  return c;
}

function download(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function copy(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent;
    btn.textContent = 'Copied ✓';
    setTimeout(() => { btn.textContent = old; }, 1600);
  } catch {
    // fallback
    const t = document.createElement('textarea');
    t.value = text; document.body.appendChild(t); t.select();
    document.execCommand('copy'); t.remove();
    btn.textContent = 'Copied ✓';
  }
}

export function initShare() {
  const modal = document.getElementById('share');
  const openBtn = document.getElementById('shareToggle');
  const closeBtn = document.getElementById('shareClose');
  const preview = document.getElementById('sharePreview');
  const linkInput = document.getElementById('shareLink');
  const copyBtn = document.getElementById('shareCopy');
  const dlQr = document.getElementById('shareDownloadQr');
  const dlPdf = document.getElementById('shareDownloadPdf');
  const nativeBtn = document.getElementById('shareNative');
  if (!modal) return;

  let cardCanvas = null;
  let built = false;

  async function ensureCard() {
    if (built) return;
    try {
      await (document.fonts ? document.fonts.ready : Promise.resolve());
      cardCanvas = await buildCard();
      preview.src = cardCanvas.toDataURL('image/png');
      built = true;
    } catch (e) {
      preview.alt = 'QR preview unavailable';
    }
  }

  function open() {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.dispatchEvent(new CustomEvent('lightbox:open'));
    ensureCard();
  }
  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.dispatchEvent(new CustomEvent('lightbox:close'));
  }

  linkInput.value = SHARE.short;
  openBtn && openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });

  copyBtn.addEventListener('click', () => copy(SHARE.short, copyBtn));

  dlQr.addEventListener('click', async () => {
    await ensureCard();
    if (cardCanvas) download(cardCanvas.toDataURL('image/png'), 'Musaab-Mustapha-QR.png');
  });

  const base = import.meta.env.BASE_URL || './';
  dlPdf.href = base + SHARE.pdf;

  // Native share (mobile) — hide if unsupported
  if (navigator.share) {
    nativeBtn.addEventListener('click', () => {
      navigator.share({ title: 'Musaab Mustapha — Portfolio', text: 'Check out my creative portfolio', url: SHARE.live }).catch(() => {});
    });
  } else {
    nativeBtn.style.display = 'none';
  }
}
