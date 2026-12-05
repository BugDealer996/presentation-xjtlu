/**
 * Draggable before/after compare: pointer + keyboard (arrow keys) support.
 */
export function createCompareSlider({ root, overlay, divider, handle }) {
  if (!root || !overlay || !divider || !handle) return;
  let value = 50;
  let dragging = false;

  function apply(next) {
    value = Math.min(100, Math.max(0, next));
    overlay.style.clipPath = `inset(0 0 0 ${value}%)`;
    divider.style.left = `${value}%`;
    handle.style.left = `${value}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(value)));
  }

  function fromPointer(event) {
    const rect = root.getBoundingClientRect();
    apply(((event.clientX - rect.left) / rect.width) * 100);
  }

  handle.addEventListener('pointerdown', (event) => {
    dragging = true;
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  handle.addEventListener('pointermove', (event) => {
    if (dragging) fromPointer(event);
  });
  handle.addEventListener('pointerup', (event) => {
    dragging = false;
    handle.releasePointerCapture(event.pointerId);
  });
  root.addEventListener('pointerdown', (event) => {
    if (event.target === handle) return;
    fromPointer(event);
  });
  handle.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { apply(value - 3); event.preventDefault(); }
    if (event.key === 'ArrowRight') { apply(value + 3); event.preventDefault(); }
  });

  apply(value);
}
