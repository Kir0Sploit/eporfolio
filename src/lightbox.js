// Minimal, accessible lightbox with prev/next + scrollable tall images.
let items = [];
let index = 0;
let lb, img, cap, scroll;

function show() {
  const it = items[index];
  img.src = it.src;
  img.alt = it.cap || '';
  cap.textContent = it.cap || '';
  scroll.scrollTop = 0;
}

export function openLightbox(list, i = 0) {
  items = list; index = i;
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.dispatchEvent(new CustomEvent('lightbox:open'));
  show();
}

function close() {
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.dispatchEvent(new CustomEvent('lightbox:close'));
  setTimeout(() => { img.src = ''; }, 300);
}
function next() { index = (index + 1) % items.length; show(); }
function prev() { index = (index - 1 + items.length) % items.length; show(); }

export function initLightbox() {
  lb = document.getElementById('lightbox');
  img = document.getElementById('lbImg');
  cap = document.getElementById('lbCap');
  scroll = document.getElementById('lbScroll');
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbNext').addEventListener('click', next);
  document.getElementById('lbPrev').addEventListener('click', prev);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
}
