type RGB = [number, number, number];
export const themeChoices = [
  { hue: 0, label: 'Hồng' },
  { hue: 28, label: 'Đỏ' },
  { hue: 58, label: 'Cam' },
  { hue: 95, label: 'Vàng' },
  { hue: 145, label: 'Xanh Lá' },
  { hue: 195, label: 'Xanh Ngọc' },
  { hue: 258, label: 'Xanh Dương' },
  { hue: 305, label: 'Tím' },
];
const neutralChroma = 0.04;
const colorPattern = /([:\s,(])(#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\))/g;
const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function toLab(rgb: RGB) {
  const [r, g, b] = rgb.map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return { L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s };
}
function linearFromLab(L: number, a: number, b: number): RGB {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
const luminance = (linear: RGB) => 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
const fits = (linear: RGB) => linear.every((c) => c >= -0.0001 && c <= 1.0001);
function shift(rgb: RGB, delta: number): RGB {
  const target = luminance(rgb.map(toLinear) as RGB);
  const { a, b } = toLab(rgb);
  const chroma = Math.hypot(a, b);
  if (chroma < 0.02) return rgb;
  const angle = Math.atan2(b, a) + (delta * Math.PI) / 180;
  const solve = (c: number) => {
    let low = 0;
    let high = 1;
    for (let i = 0; i < 32; i++) {
      const middle = (low + high) / 2;
      if (luminance(linearFromLab(middle, c * Math.cos(angle), c * Math.sin(angle))) < target) low = middle;
      else high = middle;
    }
    return linearFromLab((low + high) / 2, c * Math.cos(angle), c * Math.sin(angle));
  };
  let best = solve(chroma);
  if (!fits(best)) {
    let low = 0;
    let high = chroma;
    best = solve(0);
    for (let i = 0; i < 20; i++) {
      const middle = (low + high) / 2;
      const candidate = solve(middle);
      if (fits(candidate)) {
        low = middle;
        best = candidate;
      } else high = middle;
    }
  }
  return best.map((c) => toGamma(Math.min(1, Math.max(0, c)))) as RGB;
}
type Parsed = { rgb: RGB; format: 'hex' | 'rgba'; alpha: string };
function parse(color: string): Parsed | null {
  if (color.startsWith('#')) {
    const raw = color.slice(1);
    const full = raw.length <= 4 ? [...raw].map((c) => c + c).join('') : raw;
    const rgb = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255) as RGB;
    return { rgb, format: 'hex', alpha: full.slice(6) };
  }
  const parts = color.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return null;
  return { rgb: parts.slice(0, 3).map((p) => Number(p) / 255) as RGB, format: 'rgba', alpha: parts[3] ?? '' };
}
function format({ rgb, format: kind, alpha }: Parsed) {
  const bytes = rgb.map((c) => Math.round(c * 255));
  if (kind === 'hex') return `#${bytes.map((v) => v.toString(16).padStart(2, '0')).join('')}${alpha}`;
  return alpha ? `rgba(${bytes.join(',')},${alpha})` : `rgb(${bytes.join(',')})`;
}
function hueOfRGB(rgb: RGB) {
  const { a, b } = toLab(rgb);
  return { hue: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360, chroma: Math.hypot(a, b) };
}
function hueOf(color: string) {
  const parsed = parse(color);
  return parsed ? hueOfRGB(parsed.rgb) : null;
}
const rainbow = (value: number): RGB => {
  const channel = (n: number) => {
    const k = (n + value / 60) % 6;
    return 1 - Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [channel(5), channel(3), channel(1)];
};
export const hueFromSlider = (value: number) => Math.round(hueOfRGB(rainbow(value)).hue) % 360;
const distance = (x: number, y: number) => Math.min(Math.abs(x - y), 360 - Math.abs(x - y));
export function sliderFromHue(hue: number) {
  let best = 0;
  for (let value = 0; value < 360; value++) if (distance(hueFromSlider(value), hue) < distance(hueFromSlider(best), hue)) best = value;
  return best;
}
export const accentOf = (css: string) => /--accent:\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))/.exec(css)?.[1] ?? null;
export function canTheme(css: string) {
  const accent = accentOf(css);
  const info = accent ? hueOf(accent) : null;
  return !!info && info.chroma >= neutralChroma;
}
export function shiftColor(color: string, targetHue: number) {
  const parsed = parse(color);
  const info = hueOf(color);
  if (!parsed || !info) return color;
  return format({ ...parsed, rgb: shift(parsed.rgb, targetHue - info.hue) });
}
export function retheme(css: string, targetHue: number) {
  const accent = accentOf(css);
  const info = accent ? hueOf(accent) : null;
  if (!info || info.chroma < neutralChroma) return '';
  const delta = targetHue - info.hue;
  return css.replace(/^@import[^;]*;\s*/m, '').replace(colorPattern, (_match, lead: string, color: string) => {
    const parsed = parse(color);
    return lead + (parsed ? format({ ...parsed, rgb: shift(parsed.rgb, delta) }) : color);
  });
}
const sheets = new Map<string, Promise<string>>();
export function loadSheet(href: string) {
  let sheet = sheets.get(href);
  if (!sheet) {
    sheet = fetch(href)
      .then((response) => (response.ok ? response.text() : Promise.reject(new Error(`${response.status}`))))
      .catch(() => {
        sheets.delete(href);
        return '';
      });
    sheets.set(href, sheet);
  }
  return sheet;
}
export const sheetOf = (templateKey: string) => `/templates/styles/${templateKey}.css`;