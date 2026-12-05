/**
 * Palette-derived temperature sampling from a rendered thermal image.
 * A rendered WebP does not carry a radiometric matrix, so this reads the real
 * RGB at the clicked pixel and inverts the ironbow palette into an ESTIMATE.
 * The UI labels the value as palette-derived — never as a decoded °C truth.
 */
const TEMP_MIN = 14.0;
const TEMP_MAX = 38.0;

export function createPixelTemperature(imageSrc) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let data = null;
  let width = 0;
  let height = 0;

  const ready = new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      width = img.naturalWidth;
      height = img.naturalHeight;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0);
      data = ctx.getImageData(0, 0, width, height).data;
      resolve();
    };
    img.onerror = () => reject(new Error('pixel-temperature: image failed to load'));
    img.src = imageSrc;
  });

  function at(x, y) {
    if (!data) return TEMP_MIN + (TEMP_MAX - TEMP_MIN) * 0.5;
    const px = Math.min(width - 1, Math.max(0, Math.round(x * (width - 1))));
    const py = Math.min(height - 1, Math.max(0, Math.round(y * (height - 1))));
    const i = (py * width + px) * 4;
    const heat = paletteToHeat(data[i], data[i + 1], data[i + 2]);
    return TEMP_MIN + heat * (TEMP_MAX - TEMP_MIN);
  }

  function paletteToHeat(r, g, b) {
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const warm = (r - b) / 255;
    return Math.min(1, Math.max(0, 0.62 * lum + 0.38 * Math.max(0, warm)));
  }

  return Object.freeze({ at, ready, source: 'palette-derived' });
}
