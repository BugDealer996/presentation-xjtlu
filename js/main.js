/**
 * Composition root — wires independent modules to the DOM. Owns no logic.
 */
import { createPixelTemperature } from './core/pixel-temperature.js';
import { createProbe } from './ui/probe.js';
import { createCompareSlider } from './ui/compare.js';
import { createTimeline } from './ui/timeline.js';
import { createTwin3D } from './ui/twin3d.js';
import { createWorkGallery } from './ui/work-gallery.js';

const $ = (id) => document.getElementById(id);

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  items.forEach((el) => observer.observe(el));
  // Fallback: guarantee visibility if the observer never fires.
  setTimeout(() => items.forEach((el) => el.classList.add('in')), 1500);
}

function initNav() {
  const nav = $('nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initCursor() {
  const glow = $('cursorGlow');
  if (!glow || !window.matchMedia('(pointer: fine)').matches) return;
  let raf = 0;
  let x = 0;
  let y = 0;
  window.addEventListener('pointermove', (event) => {
    x = event.clientX;
    y = event.clientY;
    glow.classList.add('is-on');
    if (!raf) raf = requestAnimationFrame(() => {
      glow.style.transform = `translate(${x - 230}px, ${y - 230}px)`;
      raf = 0;
    });
  });
  document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window)) {
    counters.forEach(run);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        run(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((el) => observer.observe(el));
}

function initSteps() {
  document.querySelectorAll('.step').forEach((step) => {
    step.addEventListener('click', () => {
      const wasOpen = step.classList.contains('is-open');
      document.querySelectorAll('.step').forEach((s) => {
        s.classList.remove('is-open');
        s.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        step.classList.add('is-open');
        step.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function initProbe() {
  const stage = $('heroStage');
  if (!stage) return;
  const field = createPixelTemperature('assets/images/thermal.webp');
  createProbe({
    stage,
    crosshair: $('heroCrosshair'),
    bubble: $('heroReadout'),
    valueEl: $('heroReadout')?.querySelector('b'),
    field
  });
}

initReveal();
initNav();
initCursor();
initCounters();
initSteps();
createCompareSlider({
  root: $('compare'),
  overlay: $('compareOverlay'),
  divider: $('compareDivider'),
  handle: $('compareHandle')
});
createTimeline($('timeline'));
const twinViewer = createTwin3D({
  stage: $('twinStage'),
  loading: $('twinLoading'),
  controlsRoot: $('twinControls')
});
createWorkGallery({
  overlay: $('workOverlay'),
  dialog: $('workDialog'),
  twinViewer
});
initProbe();
