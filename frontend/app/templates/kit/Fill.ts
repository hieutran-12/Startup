'use client';
import { type AnchorHTMLAttributes, type ReactNode, Fragment, cloneElement, createElement, isValidElement, useEffect, useMemo, useState } from 'react';
import type { GuestCard } from '../guest/book';
import { bankName } from '../guest/VietQR';
import { WeddingLocationMap, mapSource } from './LocationMap';
type Order = 'eldest' | 'middle' | 'youngest';
type Lunar = { day: number; month: number; leap: boolean; yearName: string };
export type Person = { full: string; short: string; father: string; mother: string; fatherDeceased: boolean; motherDeceased: boolean; home: string; order: Order | null };
export type Event = { ID?: string; name: string; date: string | null; time: string; venue: string; address: string; mapsURL: string; lunar: Lunar | null; host?: string };
export type Item = { time: string; title: string };
export type TemplateData = {
  groom: Person;
  bride: Person;
  ceremonies: Event[];
  banquet: Event;
  cover: string;
  groomPhoto: string;
  bridePhoto: string;
  photos: string[];
  schedule: Item[];
  dressColors: string[];
  texts: Record<string, string>;
  countdown: boolean;
  edit?: boolean;
  guestCard?: GuestCard;
};
export type Meta = { css: string; bodyClass: string; photos: string[]; schedule: Item[]; colors: string[]; texts: Record<string, string>; linked?: string[] };
const viDays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const enDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const zhDays = ['日', '一', '二', '三', '四', '五', '六'];
const enMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const viDayRe = /thứ\s+(hai|ba|tư|năm|sáu|bảy|[2-7](?!\d))|chủ\s+nhật/giu;
const enDayRe = /\b(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/gi;
const enMonthRe = /\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/gi;
const orderTitle: Record<Order, [string, string]> = { eldest: ['Trưởng Nam', 'Trưởng Nữ'], middle: ['Thứ Nam', 'Thứ Nữ'], youngest: ['Út Nam', 'Út Nữ'] };
const orderPlain: Record<Order, [string, string]> = {
  eldest: ['con trai trưởng', 'con gái đầu lòng'],
  middle: ['con trai thứ', 'con gái thứ'],
  youngest: ['con trai út', 'con gái út'],
};
const hasLetters = (s: string) => /\p{L}/u.test(s);
function styleLike(orig: string, value: string) {
  if (hasLetters(orig) && orig === orig.toUpperCase()) return value.toUpperCase();
  if (hasLetters(orig) && orig === orig.toLowerCase()) return value.toLowerCase();
  return value;
}
function parseISO(ISO: string) {
  const [y, m, d] = ISO.split('-').map(Number);
  return { y, m, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
const subDay = (text: string, wd: number) =>
  text.replace(viDayRe, (w) => styleLike(w, /\d/.test(w) && wd ? `Thứ ${wd + 1}` : viDays[wd])).replace(enDayRe, (w) => styleLike(w, enDays[wd]));
function subDate(text: string, sampleISO: string, ISO: string) {
  const s = parseISO(sampleISO);
  const n = parseISO(ISO);
  const pad = (v: number, like: string) => String(v).padStart(like.length, '0');
  const month = (num: string) => (Number(num) === s.m ? pad(n.m, num) : num);
  const weekday = (at: number) => /thứ\s+$/iu.test(text.slice(0, at));
  const blocked = (at: number) => at > 0 && /[\d:]/.test(text[at - 1]);
  const named = /(tháng\s*)(\d{1,2})(?!\d)/iu.test(text) || [...text.matchAll(/(\d{1,2})(\s*[月월])/giu)].some((hit) => !blocked(hit.index ?? 0));
  let dayDone = false;
  let monthDone = named;
  const out = text.replace(
    /(tháng\s*)(\d{1,2})(?!\d)|(\d{1,2})(\s*[月월])|(\d+)(?![\d:])/giu,
    (m, pre?: string, a?: string, b?: string, post?: string, num?: string, at?: number) => {
      if (pre !== undefined && a !== undefined) return pre + month(a);
      if (blocked(at ?? 0)) return m;
      if (b !== undefined && post !== undefined) return month(b) + post;
      if (num === undefined || weekday(at ?? 0)) return m;
      const v = Number(num);
      if (num.length === 4) return v === s.y ? String(n.y) : num;
      if (text.trim() === num && v === s.y % 100 && v !== s.d && v !== s.m) return pad(n.y % 100, num);
      if (v === s.d && !dayDone) {
        dayDone = true;
        return pad(n.d, num);
      }
      if (v === s.m && !monthDone) {
        monthDone = true;
        return pad(n.m, num);
      }
      return num;
    },
  );
  return subDay(out, n.wd)
    .replace(/星期[一二三四五六日天]/g, `星期${zhDays[n.wd]}`)
    .replace(enMonthRe, (w) => styleLike(w, enMonths[n.m - 1]));
}
const nextISO = (ISO: string, days: number) => new Date(Date.parse(`${ISO.slice(0, 10)}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);
const subTime = (text: string, time: string) => text.replace(/\d{1,2}:\d{2}/, time);
function shiftTime(time: string, minutes: number) {
  const [h, m] = time.split(':').map(Number);
  const total = (((h * 60 + m + minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
const place = (e: globalThis.Pick<Event, 'venue' | 'address'>) => [e.venue, e.address].filter(Boolean).join(', ');
const startOf = (e: globalThis.Pick<Event, 'date' | 'time'>) => (e.date ? new Date(`${e.date}T${e.time || '00:00'}:00+07:00`).getTime() : NaN);
function countdownText(target: number, now: number) {
  if (Number.isNaN(target)) return '';
  const left = Math.floor((target - now) / 1000);
  if (left <= 0) return 'Ngày Vui Đã Đến';
  const two = (v: number) => String(v).padStart(2, '0');
  return `${Math.floor(left / 86400)} Ngày · ${two(Math.floor(left / 3600) % 24)} Giờ · ${two(Math.floor(left / 60) % 60)} Phút · ${two(left % 60)} Giây`;
}
const lunarText = (l: Lunar) => `Tức ngày ${l.day} tháng ${l.month}${l.leap ? ' nhuận' : ''} năm ${l.yearName}`;
function orderText(orig: string, order: Order | null, female: boolean) {
  if (!order) return '';
  const plain = /^con\s/i.test(orig.trim());
  const value = (plain ? orderPlain : orderTitle)[order][female ? 1 : 0];
  const extra = orig.match(/\s\/\s.*$/)?.[0] ?? '';
  return styleLike(orig.replace(/\s\/\s.*$/, ''), value) + extra;
}
const homeRe = /^(.*?tại\s+)?(?:nhà\s+)?(tư gia)(\s+nhà\s+(?:trai|gái))?$/iu;
function hostText(orig: string, e: Event) {
  const [, lead = '', home = '', side = ''] = homeRe.exec(orig.trim()) ?? [];
  if (!home) return orig;
  if (!e.venue && (e.host === 'groom' || e.host === 'bride')) return lead + home + side.replace(/trai|gái/iu, (word) => styleLike(word, e.host === 'groom' ? 'Trai' : 'Gái'));
  const spot = e.venue || (lead ? e.address : '');
  return spot && lead + (orig === orig.toUpperCase() ? spot.toUpperCase() : spot);
}
function headText(orig: string, e: Event) {
  const [first = '', ...rest] = orig.split('\n');
  if (!/^(lễ|tiệc)/iu.test(first.trim())) return orig;
  const suffix = /được cử hành tại/iu.test(first) ? ' được cử hành tại' : '';
  const line = styleLike(first, (e.name || first.replace(/\s*được cử hành tại.*$/iu, '')) + suffix);
  const second = rest.join(' ').trim();
  if (!e.venue && suffix) return `${line}\n${styleLike(first, hostText('Tại Tư Gia Nhà Trai', e).slice(4))}`.trimEnd();
  return e.venue ? `${line}\n${second ? styleLike(second, e.venue) : e.venue}` : line;
}
function calendarCells(ISO: string) {
  const n = parseISO(ISO);
  const lead = (new Date(Date.UTC(n.y, n.m - 1, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(n.y, n.m, 0)).getUTCDate();
  return [...Array<null>(lead).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
}
function calendarLink(data: { banquet: globalThis.Pick<Event, 'date' | 'time' | 'venue' | 'address'>; groom: globalThis.Pick<Person, 'full' | 'short'>; bride: globalThis.Pick<Person, 'full' | 'short'> }) {
  const e = data.banquet;
  const start = startOf(e);
  if (Number.isNaN(start)) return '';
  const fmt = (t: number) => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Đám cưới ${data.groom.full || data.groom.short} & ${data.bride.full || data.bride.short}`,
    dates: `${fmt(start)}/${fmt(start + 2 * 3600 * 1000)}`,
    ctz: 'Asia/Ho_Chi_Minh',
    details: `Tiệc cưới của ${data.groom.full} & ${data.bride.full}${place(e) ? ` tại ${place(e)}` : ''}`,
    location: place(e),
  });
  return `https://www.google.com/calendar/render?${q.toString()}`;
}
function personValue(p: Person, part: string, female: boolean, orig: string) {
  switch (part) {
    case 'Full':
      return p.full || p.short;
    case 'Short':
      return p.short || p.full;
    case 'Father':
      return p.father ? `${p.fatherDeceased ? 'Cố ' : ''}${p.father}` : '';
    case 'Mother':
      return p.mother ? `${p.motherDeceased ? 'Cố ' : ''}${p.mother}` : '';
    case 'Home':
      return p.home;
    case 'Order':
      return orderText(orig, p.order, female);
    default:
      return '';
  }
}
export type Pick = 'first' | 'middle' | 'last' | 'lead' | 'initial' | 'none';
function pickWords(v: string, part: Pick) {
  const words = v.trim().split(/\s+/).filter(Boolean);
  if (part === 'none' || !words.length) return '';
  if (part === 'first') return words.length > 1 ? words[0] : '';
  if (part === 'middle') return words.slice(1, -1).join(' ');
  if (part === 'lead') return words.slice(0, -1).join(' ');
  const last = words[words.length - 1];
  return part === 'initial' ? [...last][0].toUpperCase() : last;
}
function isLight(color: string) {
  const m = /^#?([0-9a-f]{6})/i.exec(color.trim());
  if (!m) return false;
  const v = parseInt(m[1], 16);
  const r = (v >> 16) & 255;
  const g = (v >> 8) & 255;
  const b = v & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 215;
}
const flowers = ['/media/heroRoseEnd.jpg', '/media/heroRoseStart.jpg'];
export function photoOf(data: TemplateData, i: number) {
  const own = data.photos.length ? data.photos : [data.cover, data.groomPhoto, data.bridePhoto].filter(Boolean);
  const list = own.length ? own : flowers;
  return list[((i % list.length) + list.length) % list.length];
}
export type MarkState = 'missing' | 'empty';
export const mark = (target: string, children: ReactNode, state?: MarkState) => createElement('span', { 'data-edit': target, 'data-missing': state === 'missing' ? '' : undefined, 'data-empty': state === 'empty' ? '' : undefined }, children);
const personParts: Record<string, string> = { Full: 'fullName', Short: 'displayName', Father: 'father', Mother: 'mother', Home: 'familyAddress', Order: 'birthOrder' };
const eventParts: Record<string, string> = { Head: 'name', Time: 'time', Start: 'time', Reception: 'time', Date: 'date', Lunar: 'date', LunarDay: 'date', LunarMonth: 'date', LunarShort: 'date', Place: 'address', Address: 'address', Venue: 'address', Host: 'address', LunarYear: 'date', Before: 'date', After: 'date' };
const requiredParts = new Set(['fullName', 'date', 'time', 'address']);
export type X = ReturnType<typeof useX>;
const mapID = 'vowsLocationMap';
const mapHref = `about:srcdoc#${mapID}`;
function mapButton(render: (href: string) => ReactNode) {
  const link = render(mapHref);
  if (!isValidElement<AnchorHTMLAttributes<HTMLAnchorElement>>(link)) return link;
  return cloneElement(link, {
    target: undefined,
    onClick: (event) => {
      event.preventDefault();
      event.currentTarget.ownerDocument.getElementById(mapID)?.scrollIntoView({ block: 'center' });
    },
  });
}
function samplePlace(samples: Map<string, string>) {
  const venue = samples.get('BanquetVenue') || '';
  const address = samples.get('BanquetAddress') || '';
  return samples.get('BanquetPlace') || place({ venue, address }) || samples.get('Ceremony0Place') || '';
}
function WeddingMap({ samples, banquet }: { samples: Map<string, string>; banquet?: Event }) {
  const address = banquet ? place(banquet) : samplePlace(samples);
  if (!mapSource(address, banquet?.mapsURL)) return null;
  return createElement('div', { style: { boxSizing: 'border-box', width: '100%', padding: '28px 16px 36px', background: '#fcf8f4', color: '#4b3730' } },
    createElement(WeddingLocationMap, { address, mapsURL: banquet?.mapsURL, id: mapID }),
  );
}
function mapAtVenue(render: (href: string) => ReactNode, address: string, mapsURL?: string) {
  const label = render(mapHref);
  const props = isValidElement<AnchorHTMLAttributes<HTMLAnchorElement>>(label) ? label.props : undefined;
  return createElement(WeddingLocationMap, { address, mapsURL, label: props?.children, labelStyle: props?.style });
}
function SampleLink({ samples, kind, render, inlineMap }: { samples: Map<string, string>; kind: 'calendar' | 'map'; render: (href: string) => ReactNode; inlineMap: boolean }) {
  const where = samplePlace(samples);
  if (kind === 'map') return inlineMap ? mapAtVenue(render, where) : where ? mapButton(render) : null;
  const banquet = { date: samples.get('BanquetDate') ?? null, time: samples.get('BanquetTime') || samples.get('BanquetStart') || '', venue: '', address: where };
  return render(calendarLink({ banquet, groom: { full: 'Chú Rể', short: '' }, bride: { full: 'Cô Dâu', short: '' } }) || 'https://calendar.google.com/calendar/');
}
export function useX(data: TemplateData | null, meta: Meta) {
  const demo = data === null;
  const edit = !!data?.edit;
  const inlineMap = meta.bodyClass === 'font-sans';
  const photos = demo || (edit && !data.photos.length) ? meta.photos : data.photos;
  const n = photos.length;
  const [opened, setOpened] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [demoTarget] = useState(() => Date.now() + 100 * 86400 * 1000);
  const samples = new Map<string, string>();
  const noteSample = (key: string, orig: string, sample: string) => {
    if (/^(Banquet(Place|Address|Venue)|Ceremony0Place)$/.test(key)) samples.set(key, orig.replace(/\s+/g, ' ').trim());
    if (key === 'BanquetDate' && sample) samples.set(key, sample);
    const clock = /^Banquet(Time|Start)$/.test(key) ? /(\d{1,2})\s*[:h]\s*(\d{2})/.exec(orig) : null;
    if (clock) samples.set(key, `${clock[1].padStart(2, '0')}:${clock[2]}`);
    return orig;
  };
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const events = useMemo(() => {
    const map: Record<string, Event | undefined> = {};
    if (!data) return map;
    map.Banquet = data.banquet;
    (data.ceremonies.length ? data.ceremonies : [data.banquet]).forEach((e, i) => (map[`Ceremony${i}`] = e));
    return map;
  }, [data]);
  const value = (key: string, orig: string, sample: string): string => {
    if (!data) return noteSample(key, orig, sample);
    const person = /^(Groom|Bride)(Full|Short|Father|Mother|Home|Order)$/.exec(key);
    if (person) {
      const v = personValue(person[1] === 'Groom' ? data.groom : data.bride, person[2], person[1] === 'Bride', orig);
      return person[2] === 'Order' ? v : v && styleLike(orig, v);
    }
    const parents = /^(Groom|Bride)Parents$/.exec(key);
    if (parents) {
      const p = parents[1] === 'Groom' ? data.groom : data.bride;
      const father = personValue(p, 'Father', false, orig);
      const mother = personValue(p, 'Mother', false, orig);
      return [father && `Ông. ${father}`, mother && `Bà. ${mother}`, p.home].filter(Boolean).join('\n');
    }
    if (key === 'CalendarTitle') return data.banquet.date && sample ? subDate(orig, sample, data.banquet.date) : '';
    const ev = /^(Banquet|Ceremony\d)(Head|Time|Date|LunarYear|LunarDay|LunarMonth|LunarShort|Lunar|Place|Address|Venue|Host|Reception|Start|Before|After)$/.exec(key);
    const e = ev ? events[ev[1]] : undefined;
    if (!ev || !e) return '';
    switch (ev[2]) {
      case 'Head':
        return headText(orig, e);
      case 'Time':
      case 'Start':
        return e.time ? subTime(e.date ? subDay(orig, parseISO(e.date).wd) : orig, e.time) : '';
      case 'Reception':
        return e.time ? subTime(orig, shiftTime(e.time, -60)) : '';
      case 'Date':
        return e.date && sample ? subDate(orig, sample, e.date) : '';
      case 'Before':
      case 'After':
        return e.date && sample ? subDate(orig, nextISO(sample, ev[2] === 'After' ? 1 : -1), nextISO(e.date, ev[2] === 'After' ? 1 : -1)) : '';
      case 'Lunar':
        return e.lunar ? `${lunarText(e.lunar)}${e.time && /\d\s*(?::|h:?)\s*\d{2}/i.test(orig) ? ` · ${e.time}` : ''}` : '';
      case 'LunarDay':
        return e.lunar ? orig.replace(/\d+/, String(e.lunar.day)) : '';
      case 'LunarMonth':
        return e.lunar ? orig.replace(/\d+/, String(e.lunar.month)) : '';
      case 'LunarShort':
        return e.lunar ? orig.replace(/\d+\/\d+/, `${e.lunar.day}/${e.lunar.month}`) : '';
      case 'LunarYear':
        return e.lunar ? styleLike(orig, `Năm ${e.lunar.yearName}`) : '';
      case 'Host':
        return hostText(orig, e);
      case 'Venue':
        return e.venue && styleLike(orig, e.venue);
      case 'Place':
        return place(e) && styleLike(orig, place(e));
      case 'Address':
        return (e.address || e.venue) && styleLike(orig, e.address || e.venue);
      default:
        return '';
    }
  };
  const targetOf = (key: string) => {
    const person = /^(Groom|Bride)(Full|Short|Father|Mother|Home|Order)$/.exec(key);
    if (person) return `person:${person[1].toLowerCase()}:${personParts[person[2]]}`;
    const parents = /^(Groom|Bride)Parents$/.exec(key);
    if (parents) return `person:${parents[1].toLowerCase()}:parents`;
    if (key === 'CalendarTitle') return `event:${data?.banquet.ID || 'new'}:date`;
    const ev = /^(Banquet|Ceremony\d)(Head|Time|Start|Reception|Date|LunarYear|LunarDay|LunarMonth|LunarShort|Lunar|Place|Address|Venue|Host|Before|After)$/.exec(key);
    return ev ? `event:${events[ev[1]]?.ID || 'new'}:${eventParts[ev[2]]}` : '';
  };
  const marked = (target: string, value: string, orig: string) => mark(target, value || orig, value ? undefined : requiredParts.has(target.split(':')[2]) ? 'missing' : 'empty');
  const wrap = (i: number) => (n ? ((i % n) + n) % n : 0);
  return {
    demo,
    replies: data?.guestCard?.showReplies !== false,
    f: (key: string, orig: string, sample: string, render: (v: string) => ReactNode): ReactNode => {
      const v = value(key, orig, sample);
      const target = edit ? targetOf(key) : '';
      if (target) return render(marked(target, v, orig) as unknown as string);
      return v ? render(v) : null;
    },
    t: (key: string, orig: string): ReactNode => {
      if (!data) return orig;
      const v = key === 'GroomOrder' || key === 'BrideOrder' ? value(key, orig, '') : (data.texts[key] ?? '');
      if (!edit) return v;
      return mark(key.endsWith('Order') ? targetOf(key) : `text:${key}`, v || orig, v ? undefined : 'empty');
    },
    s: (key: string, orig: string): ReactNode => {
      const v = data?.texts[key] ?? orig;
      return edit ? mark(`text:${key}`, v) : v;
    },
    bank: (key: string, side: 'groom' | 'bride', part: 'bank' | 'number' | 'line', orig: string): ReactNode => {
      if (!data) return orig;
      const own = data.texts[key];
      if (own !== undefined && own !== orig) return edit ? mark(`text:${key}`, own) : own;
      const account = data.guestCard?.gifts[side];
      const v = !account ? '' : part === 'bank' ? bankName(account.BIN) : part === 'number' ? account.number : `${bankName(account.BIN)} - ${account.number}`;
      return edit ? mark('guestbook:gifts', v || orig, v ? undefined : 'empty') : v || null;
    },
    tag: (label: string, name: ReactNode): ReactNode => (name ? createElement(Fragment, null, label, name) : null),
    parents: (key: string, orig: string, side: 'Groom' | 'Bride'): ReactNode => {
      const p = data && (side === 'Groom' ? data.groom : data.bride);
      if (p && !edit && !p.father && !p.mother) return null;
      const v = data?.texts[key] ?? orig;
      return edit ? mark(`text:${key}`, v) : v;
    },
    lit: (key: string, orig: string): ReactNode => (edit ? mark(`text:${key}`, orig) : orig),
    own: (key: string): ReactNode | undefined => {
      const v = data?.texts[key];
      return v === undefined ? undefined : edit ? mark(`text:${key}`, v) : v;
    },
    n: (key: string, from: string, orig: string, part?: Pick, sample = ''): ReactNode => {
      if (!data) return noteSample(from, orig, sample);
      const own = data.texts[key];
      if (own !== undefined) return edit ? mark(`text:${key}`, own) : own;
      const v = value(from, orig, sample);
      const shown = part ? styleLike(orig, pickWords(v, part)) : v;
      if (!edit) return shown;
      if (v && !shown) return '';
      return marked(targetOf(from), shown, part === 'none' ? '' : orig);
    },
    sec: (name: string) => {
      if (!data) return true;
      if (edit && ['Gallery', 'Timeline', 'DressCode', 'Map', 'Countdown'].includes(name)) return true;
      if (name === 'Gallery') return n > 0;
      if (name === 'Timeline') return data.schedule.length > 0;
      if (name === 'DressCode') return data.dressColors.length > 0 || !!data.texts.DressNote;
      if (name === 'Map') return !!mapSource(place(data.banquet), data.banquet.mapsURL);
      if (name === 'Countdown') return data.countdown && !!data.banquet.date;
      const c = /^Ceremony(\d)$/.exec(name);
      return c ? Number(c[1]) < data.ceremonies.length : true;
    },
    img: (key: string, orig: string) => {
      if (!data) return orig;
      const fallback = (i: number) => (edit ? data.photos[i % Math.max(n, 1)] || data.cover || orig : photoOf(data, i));
      const src = key === 'Cover' ? data.cover || fallback(0) : key === 'GroomPhoto' ? data.groomPhoto || fallback(1) : key === 'BridePhoto' ? data.bridePhoto || fallback(2) : orig;
      return edit ? `${src}#vows${key}` : src;
    },
    photos: () => photos,
    slot: (k: number) => (n ? photos[wrap(k)] : data ? photoOf(data, k) : ''),
    opened,
    open: (k: number) => setOpened(wrap(k)),
    shut: () => setOpened(null),
    countdown: (orig: string): ReactNode => {
      const v = countdownText(data ? startOf(data.banquet) : demoTarget, now) || orig;
      return edit ? mark('countdown', v, data?.countdown ? undefined : 'empty') : v;
    },
    num: (v: ReactNode): ReactNode => (edit ? mark('countdown', v, data?.countdown ? undefined : 'empty') : v),
    cal: (sample: string) => calendarCells(data?.banquet.date ?? sample),
    markDay: (sample: string) => parseISO(data?.banquet.date ?? sample).d,
    map: () => inlineMap ? null : createElement(WeddingMap, { samples, banquet: data?.banquet }),
    link: (kind: 'calendar' | 'map', render: (href: string) => ReactNode): ReactNode => {
      if (!data) return createElement(SampleLink, { samples, kind, render, inlineMap });
      if (kind === 'map') {
        const address = place(data.banquet);
        const { mapsURL } = data.banquet;
        if (inlineMap) return mapAtVenue(render, address, mapsURL);
        return mapSource(address, mapsURL) ? mapButton(render) : null;
      }
      const href = calendarLink(data);
      return href ? render(href) : null;
    },
    more: (shown: number, orig: number) => (data ? Math.max(0, n - shown) : orig),
    items: (): Item[] => {
      if (!edit || !data) return data ? data.schedule : meta.schedule;
      const empty = !data.schedule.length;
      return (empty ? meta.schedule : data.schedule).map((it) => ({ time: mark('schedule', it.time, empty ? 'empty' : undefined) as unknown as string, title: mark('schedule', it.title, empty ? 'empty' : undefined) as unknown as string }));
    },
    colors: () => (data && !(edit && !data.dressColors.length) ? data.dressColors : meta.colors),
    swatch: () => (edit ? { 'data-edit': 'dress:colors', 'data-empty': data?.dressColors.length ? undefined : '' } : {}),
    light: isLight,
  };
}