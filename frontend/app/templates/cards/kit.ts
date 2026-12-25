import type { ProductKey } from '@/app/products';
import type { Event, Item } from '../kit/Fill';
type Celebrant = { full: string; short: string; age: number | null; host: string };
// Ảnh trong album kèm ID để giữ đúng chú thích khi đổi thứ tự
export type Shot = { ID: string; src: string; caption: string };
// trial: chủ thiệp xem thử, mật khẩu nào cũng mở
export type CardLock = { hint: string; trial?: boolean; open: (answer: string) => Promise<boolean | string> };
export type CardData = {
  product: ProductKey;
  celebrant: Celebrant;
  sender: string;
  recipient: string;
  message: string;
  togetherSince: string | null;
  events: Event[];
  cover: string;
  photos: string[];
  shots: Shot[];
  schedule: Item[];
  dressColors: string[];
  texts: Record<string, string>;
  countdown: boolean;
  hue: number | null;
  edit?: boolean;
  // Chỉ có khi khách thật mở thiệp đã đăng; bản mẫu, xem thử & trình sửa để trống
  guestSlug?: string;
  // Trò chơi tùy chọn đang bật; để trống là dùng mọi trò của mẫu
  modules?: string[] | null;
  // Ổ khóa bên trong thiệp: open trả về true khi đúng, false khi sai, hoặc lời báo lỗi
  lock?: CardLock;
};
export type CardMeta = { css: string; bodyClass: string; product: ProductKey; texts: Record<string, string>; labels: Record<string, string>; sample: () => CardData; modules?: CardModuleInfo[]; lock?: boolean };
export type CardModuleInfo = { key: string; label: string; note: string };
const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const two = (v: number) => String(v).padStart(2, '0');
function parseDay(ISO: string) {
  const [y, m, d] = ISO.split('-').map(Number);
  return { y, m, d, weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
export function formatDay(ISO: string) {
  const { y, m, d, weekday } = parseDay(ISO);
  return `${weekdays[weekday]} · ${two(d)}.${two(m)}.${y}`;
}
export const shortDay = (ISO: string) => {
  const { y, m, d } = parseDay(ISO);
  return `${two(d)}.${two(m)}.${y}`;
};
export const startOf = (e: Event) => (e.date ? new Date(`${e.date}T${e.time || '00:00'}:00+07:00`).getTime() : NaN);
export const place = (e: Event) => [e.venue, e.address].filter(Boolean).join(', ');
export function mapLink(e: Event) {
  const where = place(e);
  return e.mapsURL || (where ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(where)}` : '');
}
export function calendarLink(e: Event, title: string) {
  const start = startOf(e);
  if (Number.isNaN(start)) return '';
  const fmt = (t: number) => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const query = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${fmt(start)}/${fmt(start + 3 * 3600 * 1000)}`, ctz: 'Asia/Ho_Chi_Minh', details: title, location: place(e) });
  return `https://www.google.com/calendar/render?${query.toString()}`;
}
export function timeLeft(target: number, now: number) {
  if (Number.isNaN(target)) return null;
  const left = Math.max(0, Math.floor((target - now) / 1000));
  return { done: left === 0, days: Math.floor(left / 86400), hours: Math.floor(left / 3600) % 24, minutes: Math.floor(left / 60) % 60, seconds: left % 60 };
}
export function daysSince(ISO: string, now: number) {
  const { y, m, d } = parseDay(ISO);
  return Math.max(0, Math.floor((now - Date.UTC(y, m - 1, d) + 7 * 3600 * 1000) / 86400000));
}
export const paragraphs = (text: string) => text.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
export function nextDate(month: number, day: number) {
  const now = new Date();
  const year = now.getMonth() + 1 > month || (now.getMonth() + 1 === month && now.getDate() > day) ? now.getFullYear() + 1 : now.getFullYear();
  return `${year}-${two(month)}-${two(day)}`;
}
export function daysAhead(days: number) {
  const at = new Date(Date.now() + days * 86400000);
  return `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`;
}
const blankEvent: Event = { name: '', date: null, time: '', venue: '', address: '', mapsURL: '', lunar: null };
export const sampleEvent = (patch: Partial<Event>): Event => ({ ...blankEvent, ...patch });
export function sampleCard(product: ProductKey, patch: Partial<CardData>): CardData {
  return {
    product,
    celebrant: { full: '', short: '', age: null, host: '' },
    sender: '',
    recipient: '',
    message: '',
    togetherSince: null,
    events: [],
    cover: '',
    photos: [],
    shots: [],
    schedule: [],
    dressColors: [],
    texts: {},
    countdown: true,
    hue: null,
    ...patch,
  };
}