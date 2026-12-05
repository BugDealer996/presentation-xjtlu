/**
 * Work dialog — the real projects behind the CV.
 * Static cards show imagery; flood / RTU / motor cards mount the actual
 * three.js scenes from the CV (lazy imported on first open).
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

const SCENE_MODULES = {
  flood: () => import('../3d/oecusse.js'),
  rtu: () => import('../3d/rtu.js'),
  stepper: () => import('../3d/stepper.js'),
};
const sceneLoads = {};
function loadScene(name) {
  if (!SCENE_MODULES[name]) return Promise.resolve();
  if (!sceneLoads[name]) {
    sceneLoads[name] = SCENE_MODULES[name]().catch((e) => {
      delete sceneLoads[name];
      console.error('[work] 3D scene failed to load', name, e);
      throw e;
    });
  }
  return sceneLoads[name];
}

function visualMarkup(step) {
  if (step.image) return `<img src="${step.image}" alt="${step.label}">`;
  return `<div class="wg-visual wg-visual-${step.visual}">${VISUALS[step.visual] || ''}</div>`;
}

export function createWorkGallery({ overlay, dialog, twinViewer } = {}) {
  if (!overlay || !dialog) return;

  const kickerEl = dialog.querySelector('.wg-kicker');
  const titleEl = dialog.querySelector('.wg-title');
  const listEl = dialog.querySelector('.wg-list');
  const roleEl = dialog.querySelector('.wg-role');
  const textEl = dialog.querySelector('.wg-text');
  const stackEl = dialog.querySelector('.wg-tags');
  const staticEl = dialog.querySelector('#wgStatic');
  const countEl = dialog.querySelector('.wg-count');
  const closeBtn = dialog.querySelector('.wg-close');
  const sceneEls = {
    flood: dialog.querySelector('#sceneFlood'),
    rtu: dialog.querySelector('#sceneRtu'),
    stepper: dialog.querySelector('#sceneStepper'),
    twin: dialog.querySelector('#sceneTwin'),
  };
  const loadingEl = dialog.querySelector('#oec-loading');
  const rainInput = dialog.querySelector('#oec-rain');
  const rainValue = dialog.querySelector('#oec-rain-value');
  const cues = {
    rtu: dialog.querySelector('#rtu-cue'),
    stepper: dialog.querySelector('#stepper-cue'),
  };

  let active = null;
  let index = 0;
  let lastFocus = null;
  let activeScene = null;
  let cueRaf = 0;
  let loadTimer = 0;
  let lastAssembled = null;

  const byId = Object.fromEntries(workCards.map((card) => [card.id, card]));

  // Experience timeline entries open a specific case directly.
  document.querySelectorAll('[data-work-open]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const card = byId[link.dataset.workOpen];
      if (card) { e.preventDefault(); open(card); }
    });
  });

  /* ---------- 3D scene lifecycle ---------- */
  function stopScene() {
    if (cueRaf) { cancelAnimationFrame(cueRaf); cueRaf = 0; }
    if (loadTimer) { clearTimeout(loadTimer); loadTimer = 0; }
    if (activeScene === 'flood') window.oecusseActive = false;
    if (activeScene === 'rtu') window.rtuActive = false;
    if (activeScene === 'stepper') window.stepperActive = false;
    if (activeScene === 'twin') twinViewer?.deactivate();
    Object.values(sceneEls).forEach((el) => { if (el) el.hidden = true; });
    activeScene = null;
    lastAssembled = null;
  }

  function updateCue() {
    if (!activeScene || overlay.getAttribute('aria-hidden') !== 'false') { cueRaf = 0; return; }
    if (activeScene === 'rtu' || activeScene === 'stepper') {
      const get = activeScene === 'rtu' ? window.rtuAssembly : window.stepperAssembly;
      if (get) {
        const assembled = get() >= 0.90;
        if (assembled !== lastAssembled) {
          lastAssembled = assembled;
          const cue = cues[activeScene];
          if (cue) {
            cue.classList.toggle('done', assembled);
            cue.textContent = assembled
              ? '✓ ASSEMBLED · SCROLL UP TO EXPLODE'
              : (activeScene === 'rtu' ? '↓ SCROLL TO ASSEMBLE' : '↓ SCROLL TO ASSEMBLE · SCROLL UP TO EXPLODE');
          }
        }
      }
    }
    cueRaf = requestAnimationFrame(updateCue);
  }

  function mountScene(name) {
    stopScene();
    activeScene = name;
    if (loadingEl && name === 'flood') loadingEl.classList.remove('hidden');
    Object.entries(sceneEls).forEach(([key, el]) => { if (el) el.hidden = key !== name; });
    if (staticEl) staticEl.hidden = true;

    loadScene(name).then(() => requestAnimationFrame(() => {
      if (activeScene !== name || overlay.getAttribute('aria-hidden') !== 'false') return;
      window.__oecUserMoved = false;
      window.__rtuUserMoved = false;
      if (name === 'flood') {
        window.oecusseResize?.();
        window.oecusseStartLoop?.();
        loadTimer = setTimeout(() => loadingEl?.classList.add('hidden'), 9000);
      } else if (name === 'rtu') {
        window.rtuReset?.();
        window.rtuResize?.();
        window.rtuStartLoop?.();
      } else if (name === 'stepper') {
        window.stepperReset?.();
        window.stepperResize?.();
        window.stepperStartLoop?.();
      } else if (name === 'twin') {
        twinViewer?.activate();
        requestAnimationFrame(() => twinViewer?.resize());
      }
      if (!cueRaf) cueRaf = requestAnimationFrame(updateCue);
    })).catch(() => {
      if (loadingEl && activeScene === 'flood') loadingEl.textContent = '3D UNAVAILABLE';
    });
  }

  window.rtuCloseRequest = () => close();
  window.stepperCloseRequest = () => close();
  window.addEventListener('oecusse-ready', () => loadingEl?.classList.add('hidden'));

  dialog.querySelectorAll('[data-scene-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const setter = btn.dataset.scene === 'rtu' ? window.rtuSetAssembly : window.stepperSetAssembly;
      setter?.(btn.dataset.sceneAction === 'assemble' ? 1 : 0);
    });
  });

  /* ---------- dialog content ---------- */
  function showStep(i) {
    if (!active) return;
    index = Math.max(0, Math.min(active.steps.length - 1, i));
    const step = active.steps[index];
    roleEl.textContent = step.role;
    textEl.textContent = step.text;
    stackEl.innerHTML = step.stack.map((s) => `<span>${s}</span>`).join('');
    countEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(active.steps.length).padStart(2, '0')}`;
    listEl.querySelectorAll('button').forEach((b, n) => {
      b.classList.toggle('on', n === index);
      b.setAttribute('aria-pressed', String(n === index));
    });

    if (active.scene) {
      if (active.scene === 'flood') {
        // Step 3 is the simulation itself: raise the rainfall if still dry.
        if (index === 2 && rainInput && parseFloat(rainInput.value) < 20) {
          rainInput.value = '158.5';
          rainValue && (rainValue.textContent = '158.5');
          window.oecusseSimulate?.(158.5);
        }
      } else if (active.scene !== 'twin') {
        const setter = active.scene === 'rtu' ? window.rtuSetAssembly : window.stepperSetAssembly;
        // Exploded view first, assembled board / motor when the detail is discussed.
        setter?.(index === 0 ? 0 : 1);
      }
    } else if (staticEl) {
      staticEl.hidden = false;
      staticEl.innerHTML = visualMarkup(step);
    }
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
    if (card.scene) mountScene(card.scene);
    else { stopScene(); if (staticEl) staticEl.hidden = false; }
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    dialog.scrollTop = 0;
    closeBtn?.focus({ preventScroll: true });
  }

  function close() {
    if (overlay.getAttribute('aria-hidden') === 'true') return;
    stopScene();
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus?.({ preventScroll: true });
  }

  closeBtn?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.getAttribute('aria-hidden') === 'false') close();
  });
  // Down-scroll outside the 3D stage closes; inside the stage the scene owns it.
  window.addEventListener('wheel', (e) => {
    if (overlay.getAttribute('aria-hidden') !== 'false' || e.deltaY <= 2) return;
    const t = e.target;
    if (t?.closest?.('.wg-3d, input, textarea, select')) return;
    if (dialog.scrollHeight - dialog.scrollTop - dialog.clientHeight > 2) return;
    close();
  }, { passive: true });
}
