export const openLabel = 'Mở thiệp';
export const greeting = 'Thân Mời';
export function formatDate(iso: string | null | undefined): string {
  const m = iso ? /^(\d{4})-(\d{2})-(\d{2})/.exec(iso) : null;
  if (!m) return '';
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return '';
  return `${d} tháng ${String(mo).padStart(2, '0')}, ${y}`;
}
const hex6 = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;
export function alpha(color: string, a: number): string {
  const m = hex6.exec(color);
  if (m) return `rgba(${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}, ${a})`;
  return `color-mix(in srgb, ${color} ${a * 100}%, transparent)`;
}
export function darken(color: string): string {
  const m = hex6.exec(color);
  if (!m) return color;
  const c = (i: number) => Math.max(0, parseInt(m[i], 16) - 30);
  return `rgb(${c(1)}, ${c(2)}, ${c(3)})`;
}
