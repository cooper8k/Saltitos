const toRgb = (hex: string) => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  const n = parseInt(h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const toHex = (rgb: number[]) =>
  '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

/**
 * Mezcla dos colores como `color-mix(in srgb, a pct%, b)`.
 * @param pct porcentaje (0–100) del color `a`.
 */
export function mixColors(a: string, b: string, pct: number) {
  const p = Math.max(0, Math.min(100, pct)) / 100;
  const ca = toRgb(a);
  const cb = toRgb(b);
  return toHex(ca.map((v, i) => v * p + cb[i] * (1 - p)));
}

/** Color con transparencia: `withAlpha('#ff0000', 0.5)` → `rgba(255,0,0,0.5)`. */
export function withAlpha(hex: string, alpha: number) {
  const [r, g, b] = toRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}
