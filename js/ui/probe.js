/**
 * Click / move probe: crosshair follows the pointer over a thermal frame and
 * shows the palette-derived temperature at that exact pixel.
 */
export function createProbe({ stage, crosshair, bubble, valueEl, field }) {
  if (!stage || !crosshair || !bubble || !valueEl || !field) return;

  let raf = 0;
  let pending = null;

  function render() {
    raf = 0;
    if (!pending) return;
    const { x, y, nx, ny } = pending;
    crosshair.style.left = `${x}px`;
    crosshair.style.top = `${y}px`;
    bubble.style.left = `${x}px`;
    bubble.style.top = `${y}px`;
    valueEl.textContent = `${field.at(nx, ny).toFixed(1)} °C`;
  }

  function update(event) {
    const rect = stage.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const nx = Math.min(1, Math.max(0, x / rect.width));
    const ny = Math.min(1, Math.max(0, y / rect.height));
    pending = { x, y, nx, ny };
    stage.classList.add('is-active');
    if (!raf) raf = requestAnimationFrame(render);
  }

  stage.addEventListener('pointermove', update);
  stage.addEventListener('pointerdown', update);
  stage.addEventListener('pointerleave', () => {
    stage.classList.remove('is-active');
    pending = null;
  });
}
