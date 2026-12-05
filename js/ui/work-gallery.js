/**
 * Glass card gallery for the work behind the CV.
 * Renders the card grid and one reusable frosted-glass detail dialog.
 */
import { workCards } from '../data/work.js';

const VISUALS = {
  orbit: `<div class="wg-orbit">${Array.from({ length: 8 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>`,
  wave: `<div class="wg-wave">${Array.from({ length: 5 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>`,
  petal: `<svg class="wg-svg" viewBox="0 0 64 64" aria-hidden="true">
    <g transform="rotate(0 32 32)"><path d="M32 32 C24 26 24 14 32 10 C40 14 40 26 32 32 Z" fill="#e8552f"/></g>
    <g transform="rotate(120 32 32)"><path d="M32 32 C24 26 24 14 32 10 C40 14 40 26 32 32 Z" fill="#f2f0ee"/></g>
    <g transform="rotate(240 32 32)"><path d="M32 32 C24 26 24 14 32 10 C40 14 40 26 32 32 Z" fill="#f2f0ee" opacity=".35"/></g>
  </svg>`,
  folder: `<div class="wg-folder"><div class="wg-folder-tray"><span class="wg-doc"></span></div></div>`,
  stack: `<svg class="wg-svg" viewBox="0 0 64 64" aria-hidden="true">
    <rect x="12" y="14" width="34" height="12" rx="3" fill="none" stroke="#f2f0ee" stroke-opacity=".25" stroke-width="1.5"/>
    <rect x="17" y="38" width="34" height="12" rx="3" fill="none" stroke="#f2f0ee" stroke-opacity=".25" stroke-width="1.5"/>
    <rect x="12" y="26" width="34" height="12" rx="3" fill="#f2f0ee" stroke="#f2f0ee" stroke-width="1.5"/>
    <path d="M53 28v10m0 0-3-3m3 3 3-3" fill="none" stroke="#e8552f" stroke-width="1.8"/>
  </svg>`,
  motor: `<svg class="wg-svg wg-motor" viewBox="0 0 220 140" aria-hidden="true">
    <g fill="none" stroke="#f2f0ee" stroke-width="1.6">
      <rect x="16" y="46" width="30" height="48" rx="4" stroke-opacity=".55"/>
      <rect x="52" y="34" width="34" height="72" rx="5" stroke-opacity=".8"/>
      <circle cx="112" cy="70" r="27" stroke="#e8552f"/>
      <circle cx="112" cy="70" r="9" stroke-opacity=".9"/>
      <rect x="148" y="40" width="26" height="60" rx="4" stroke-opacity=".55"/>
      <rect x="180" y="48" width="24" height="44" rx="4" stroke-opacity=".4"/>
    </g>
    <g fill="#9b98a3" font-family="sans-serif" font-size="8" letter-spacing="1">
      <text x="12" y="110">END CAP</text><text x="50" y="118">STATOR</text>
      <text x="96" y="110">ROTOR</text><text x="144" y="112">BEARING</text>
      <text x="176" y="108">CAP</text>
    </g>
    <g stroke="#6c6975" stroke-width="1" stroke-dasharray="3 4">
      <line x1="46" y1="70" x2="52" y2="70"/><line x1="86" y1="70" x2="85" y2="70"/>
      <line x1="139" y1="70" x2="148" y2="70"/><line x1="174" y1="70" x2="180" y2="70"/>
    </g>
  </svg>`
};

function visualMarkup(step) {
  if (step.image) return `<img src="${step.image}" alt="${step.label}">`;
  return `<div class="wg-visual wg-visual-${step.visual}">${VISUALS[step.visual] || ''}</div>`;
}

export function createWorkGallery({ grid, overlay, dialog } = {}) {
  if (!grid || !overlay || !dialog) return;

  const kickerEl = dialog.querySelector('.wg-kicker');
  const titleEl = dialog.querySelector('.wg-title');
  const listEl = dialog.querySelector('.wg-list');
  const roleEl = dialog.querySelector('.wg-role');
  const textEl = dialog.querySelector('.wg-text');
  const stackEl = dialog.querySelector('.wg-tags');
  const stageEl = dialog.querySelector('.wg-stage');
  const countEl = dialog.querySelector('.wg-count');
  const closeBtn = dialog.querySelector('.wg-close');

  let active = null;
  let index = 0;
  let lastFocus = null;

  const byId = Object.fromEntries(workCards.map((card) => [card.id, card]));

  // Timeline entries can open a specific case directly.
  document.querySelectorAll('[data-work-open]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const card = byId[link.dataset.workOpen];
      if (card) { e.preventDefault(); open(card); }
    });
  });

  workCards.forEach((card) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'wg-card';
    el.setAttribute('aria-haspopup', 'dialog');
    const media = card.cover
      ? `<img src="${card.cover}" alt="" loading="lazy">`
      : `<div class="wg-visual wg-visual-${card.steps[0].visual}">${VISUALS[card.steps[0].visual] || ''}</div>`;
    el.innerHTML = `
      <span class="wg-card-media">${media}<span class="wg-card-count">${String(card.steps.length).padStart(2, '0')} VIEWS</span></span>
      <span class="wg-card-body">
        <span class="wg-card-kicker">${card.kicker}</span>
        <span class="wg-card-title">${card.title}</span>
        <span class="wg-card-blurb">${card.blurb}</span>
        <span class="wg-card-tags">${card.tags.map((t) => `<span>${t}</span>`).join('')}</span>
        <span class="wg-card-open">OPEN CASE <span aria-hidden="true">↗</span></span>
      </span>`;
    el.addEventListener('click', () => open(card));
    grid.appendChild(el);
  });

  function showStep(i) {
    if (!active) return;
    index = Math.max(0, Math.min(active.steps.length - 1, i));
    const step = active.steps[index];
    stageEl.innerHTML = visualMarkup(step);
    roleEl.textContent = step.role;
    textEl.textContent = step.text;
    stackEl.innerHTML = step.stack.map((s) => `<span>${s}</span>`).join('');
    countEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(active.steps.length).padStart(2, '0')}`;
    listEl.querySelectorAll('button').forEach((b, n) => {
      b.classList.toggle('on', n === index);
      b.setAttribute('aria-pressed', String(n === index));
    });
  }

  function open(card) {
    active = card;
    lastFocus = document.activeElement;
    kickerEl.textContent = card.kicker;
    titleEl.textContent = card.title;
    listEl.innerHTML = card.steps.map((step, i) =>
      `<li><button type="button" data-step="${i}" aria-pressed="false"><span>${String(i + 1).padStart(2, '0')}</span>${step.label}</button></li>`
    ).join('');
    listEl.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => showStep(parseInt(b.dataset.step, 10)));
    });
    showStep(0);
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus({ preventScroll: true });
  }

  function close() {
    if (overlay.getAttribute('aria-hidden') === 'true') return;
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus?.({ preventScroll: true });
  }

  closeBtn?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.getAttribute('aria-hidden') === 'false') close();
  });
}
