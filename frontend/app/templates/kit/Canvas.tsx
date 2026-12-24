'use client';
import { type ReactNode, cloneElement, isValidElement, useEffect, useRef } from 'react';
import type { X } from './Fill';
export function Canvas({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const win = el?.ownerDocument.defaultView;
    if (!el || !win) return;
    const fit = () => {
      el.style.zoom = String(Math.min(win.innerWidth, 430) / 390);
    };
    fit();
    win.addEventListener('resize', fit);
    return () => win.removeEventListener('resize', fit);
  }, []);
  return (
    <div ref={ref} className="zcFit">
      {children}
    </div>
  );
}
// Ở màn chỉnh sửa, x.f / x.countdown trả về thẻ <span data-edit> bọc chữ thay vì chuỗi: đọc & sửa chữ bên trong mà vẫn giữ dấu chạm để sửa
const textOf = (v: ReactNode) => (typeof v === 'string' ? v : isValidElement<{ children?: ReactNode }>(v) && typeof v.props.children === 'string' ? v.props.children : null);
function mapText(v: ReactNode, change: (text: string) => string): ReactNode {
  const text = textOf(v);
  if (text === null) return v;
  return isValidElement(v) ? cloneElement(v, undefined, change(text)) : change(text);
}
export const hm = (v: ReactNode, fmt: string) =>
  mapText(v, (text) =>
    text.replace(/(\d{1,2}):(\d{2})/, (_, h: string, m: string) =>
      (fmt.includes('{M}') || m === '00' ? fmt : `${fmt}{M}`).replace('{H}', h.padStart(2, '0')).replace('{h}', String(Number(h))).replace('{M}', m),
    ),
  );
export const lunarLine = (v: ReactNode, orig: string) => mapText(v, (text) => lunarText(text, orig));
function lunarText(v: string, orig: string) {
  if (v === orig) return v;
  const [, open = '', body = '', close = ''] = /^(\s*\(\s*)?(.*?)(\s*\)\s*)?$/su.exec(orig) ?? [];
  const text = body === body.toUpperCase() ? v.toUpperCase() : /^\p{Ll}/u.test(body) ? v.charAt(0).toLowerCase() + v.slice(1) : v;
  return `${open}${text}${close}`;
}
export function countParts(x: X, sample: string[]) {
  const v = x.countdown('');
  const text = textOf(v) ?? '';
  if (!text && typeof v !== 'string') return sample;
  const m = text.match(/\d+/g);
  return m?.length === 4 ? m : ['0', '0', '0', '0'];
}
export function monthOf(x: X, sample: string): [number, number] {
  let out = sample;
  x.f('CalendarTitle', '2000-01', '2000-01-15', (v) => {
    const text = textOf(v);
    if (text && text !== '2000-01' && /^\d{4}-\d{2}$/.test(text)) out = text;
    return null;
  });
  const [y, m] = out.split('-').map(Number);
  return [y, m];
}
const julian = (d: number, m: number, y: number) => {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
};
function newMoonDay(k: number) {
  const t = k / 1236.85;
  const t2 = t * t;
  const t3 = t2 * t;
  const dr = Math.PI / 180;
  const sin = (v: number) => Math.sin(v * dr);
  const m = 359.2242 + 29.10535608 * k - 0.0000333 * t2 - 0.00000347 * t3;
  const mpr = 306.0253 + 385.81691806 * k + 0.0107306 * t2 + 0.00001236 * t3;
  const f = 21.2964 + 390.67050646 * k - 0.0016528 * t2 - 0.00000239 * t3;
  const c =
    (0.1734 - 0.000393 * t) * sin(m) + 0.0021 * sin(2 * m) - 0.4068 * sin(mpr) + 0.0161 * sin(2 * mpr) - 0.0004 * sin(3 * mpr) + 0.0104 * sin(2 * f) - 0.0051 * sin(m + mpr) - 0.0074 * sin(m - mpr) + 0.0004 * sin(2 * f + m) - 0.0004 * sin(2 * f - m) - 0.0006 * sin(2 * f + mpr) + 0.001 * sin(2 * f - mpr) + 0.0005 * sin(2 * mpr + m);
  const delta = t < -11 ? 0.001 + 0.000839 * t + 0.0002261 * t2 - 0.00000845 * t3 - 0.000000081 * t * t3 : -0.000278 + 0.000265 * t + 0.000262 * t2;
  const jd = 2415020.75933 + 29.53058868 * k + 0.0001178 * t2 - 0.000000155 * t3 + 0.00033 * sin(166.56 + 132.87 * t - 0.009173 * t2) + c - delta;
  return Math.floor(jd + 0.5 + 7 / 24);
}
function sunSector(day: number) {
  const t = (day - 0.5 - 7 / 24 - 2451545) / 36525;
  const t2 = t * t;
  const dr = Math.PI / 180;
  const m = 357.5291 + 35999.0503 * t - 0.0001559 * t2 - 0.00000048 * t * t2;
  const l0 = 280.46645 + 36000.76983 * t + 0.0003032 * t2;
  const dl = (1.9146 - 0.004817 * t - 0.000014 * t2) * Math.sin(dr * m) + (0.019993 - 0.000101 * t) * Math.sin(dr * 2 * m) + 0.00029 * Math.sin(dr * 3 * m);
  let l = (l0 + dl) * dr;
  l -= Math.PI * 2 * Math.floor(l / (Math.PI * 2));
  return Math.floor((l / Math.PI) * 6);
}
function month11(y: number) {
  const k = Math.floor((julian(31, 12, y) - 2415021) / 29.530588853);
  const nm = newMoonDay(k);
  return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm;
}
function leapAt(a11: number) {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let i = 1;
  let arc = sunSector(newMoonDay(k + i));
  let last;
  do {
    last = arc;
    i++;
    arc = sunSector(newMoonDay(k + i));
  } while (arc !== last && i < 14);
  return i - 1;
}
export function lunarDay(y: number, m: number, d: number) {
  const day = julian(d, m, y);
  const k = Math.floor((day - 2415021.076998695) / 29.530588853);
  let start = newMoonDay(k + 1);
  if (start > day) start = newMoonDay(k);
  let a11 = month11(y);
  let b11 = a11;
  if (a11 >= start) a11 = month11(y - 1);
  else b11 = month11(y + 1);
  const diff = Math.floor((start - a11) / 29);
  let month = diff + 11;
  if (b11 - a11 > 365 && diff >= leapAt(a11)) month = diff + 10;
  if (month > 12) month -= 12;
  const date = day - start + 1;
  return date === 1 ? `1/${month}` : String(date);
}
