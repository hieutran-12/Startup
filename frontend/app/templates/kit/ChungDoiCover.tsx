'use client';
import { useEffect, useRef, useState } from 'react';
import type { TemplateData } from './Fill';
export type ParticleType = 'heart' | 'petal' | 'leaf' | 'happiness' | 'confetti' | 'flower' | 'sparkle';
export type DateKind = 'vi' | 'zh' | 'ko' | 'en' | 'other';
export type CoverSpec = {
  bg: string;
  html: string;
  ring: string;
  glow: string;
  fly: string[];
  particle: { type: ParticleType; colors: string[] };
  dates: DateKind[];
  nameAutoFit: boolean;
};
type Phase = 'idle' | 'opening' | 'away' | 'done';
const CSS = '/templates/styles/motion-chungdoi.css';
const enMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SCROLL_START = 3600 - 1300;
const SCROLL_SPEED = 50;
const heart = '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
const leaf = '<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/></svg>';
const petals = [0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="12" cy="5" rx="2.2" ry="4.5"${r ? ` transform="rotate(${r} 12 12)"` : ''}/>`).join('');
const flower = `<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><g>${petals}</g><circle cx="12" cy="12" r="1.8" fill-opacity="0.45"/></svg>`;
const rect = '<span style="display:inline-block;width:0.4em;height:0.7em;background-color:currentColor;border-radius:1px"></span>';
const triangle = '<span style="display:inline-block;width:0;height:0;border-left:0.3em solid transparent;border-right:0.3em solid transparent;border-bottom:0.6em solid currentColor"></span>';
const glyph = (type: ParticleType) => {
  switch (type) {
    case 'heart':
      return heart;
    case 'leaf':
      return leaf;
    case 'flower':
      return flower;
    case 'petal':
      return '🌸';
    case 'happiness':
      return '囍';
    case 'confetti':
      return Math.random() < 0.5 ? rect : triangle;
    default:
      return '✦';
  }
};
const reduced = (win: Window) => win.matchMedia('(prefers-reduced-motion: reduce)').matches;
function formatDate(kind: DateKind, y: number, m: number, d: number) {
  if (kind === 'zh') return `${y}年${m}月${d}日`;
  if (kind === 'ko') return `${y}년 ${m}월 ${d}일`;
  if (kind === 'en') return `${enMonths[m - 1]} ${d}, ${y}`;
  return `${d} tháng ${String(m).padStart(2, '0')}, ${y}`;
}
function fitNames(spans: HTMLElement[]) {
  if (!spans.length) return;
  spans.forEach((s) => (s.style.whiteSpace = 'nowrap'));
  let size = parseFloat(getComputedStyle(spans[0]).fontSize) || 36;
  while (size > 30 && spans.some((s) => s.scrollWidth > s.clientWidth + 1)) {
    size -= 1;
    spans.forEach((s) => (s.style.fontSize = `${size}px`));
  }
  spans.forEach((s) => (s.style.whiteSpace = ''));
}
function autoScroll(win: Window) {
  const doc = win.document;
  const events = ['wheel', 'touchstart', 'mousedown', 'keydown', 'pointerdown'];
  let raf = 0;
  let alive = true;
  let y = win.scrollY;
  let last = 0;
  const stop = () => {
    if (!alive) return;
    alive = false;
    win.cancelAnimationFrame(raf);
    events.forEach((e) => win.removeEventListener(e, stop));
  };
  const step = (now: number) => {
    if (!alive) return;
    const max = doc.documentElement.scrollHeight - win.innerHeight;
    if (Math.abs(win.scrollY - y) > 3 || y >= max) return stop();
    y = Math.min(max, y + (SCROLL_SPEED * (now - last)) / 1000);
    last = now;
    win.scrollTo(0, y);
    raf = win.requestAnimationFrame(step);
  };
  events.forEach((e) => win.addEventListener(e, stop, { passive: true }));
  raf = win.requestAnimationFrame((now) => {
    last = now;
    raf = win.requestAnimationFrame(step);
  });
  return stop;
}
export function ChungDoiCover({ spec, data, doc }: { spec: CoverSpec; data: TemplateData | null; doc: Document }) {
  const host = useRef<HTMLDivElement>(null);
  const [styled, setStyled] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const win = doc.defaultView;
  useEffect(() => {
    let link = doc.getElementById('cd-motion-css') as HTMLLinkElement | null;
    const ready = () => setStyled(true);
    if (link?.sheet) return ready();
    if (!link) {
      link = doc.createElement('link');
      link.id = 'cd-motion-css';
      link.rel = 'stylesheet';
      link.href = CSS;
      doc.head.append(link);
    }
    link.addEventListener('load', ready, { once: true });
    link.addEventListener('error', ready, { once: true });
    return () => link.removeEventListener('load', ready);
  }, [doc]);
  useEffect(() => {
    const root = doc.documentElement;
    if (phase === 'done') return;
    root.classList.add('vowsIntroLock');
    return () => root.classList.remove('vowsIntroLock');
  }, [doc, phase]);
  useEffect(() => {
    const el = host.current;
    if (!styled || !el || phase !== 'idle') return;
    const part = (name: string) => el.querySelector<HTMLElement>(`[data-cd="${name}"]`);
    const groom = part('groom');
    const bride = part('bride');
    const baseDate = data?.banquet.date ? /^(\d{4})-(\d{2})-(\d{2})/.exec(data.banquet.date) : null;
    const at = (name: string) => part(name);
    part('root')?.style.setProperty('z-index', '999999');
    at('guest')?.remove();
    at('invite')?.remove();
    if (data) {
      const g = data.groom.short || data.groom.full;
      const b = data.bride.short || data.bride.full;
      if (groom && g) groom.textContent = g;
      if (bride && b) bride.textContent = b;
      if (!b) {
        bride?.remove();
        part('amp')?.remove();
      }
    }
    if (baseDate) {
      const [, y, m, d] = baseDate;
      el.querySelectorAll<HTMLElement>('[data-cd-line]').forEach((line) => {
        line.textContent = formatDate((line.getAttribute('data-cd-kind') ?? 'vi') as DateKind, Number(y), Number(m), Number(d));
      });
    } else if (data) {
      part('date')?.replaceChildren();
    }
    if (spec.nameAutoFit) {
      const spans = [groom, bride].filter((s): s is HTMLElement => !!s);
      void doc.fonts.ready.then(() => fitNames(spans));
    }
  }, [styled, phase, data, spec, doc]);
  useEffect(() => {
    const el = host.current;
    if (!styled || !el) return;
    const btn = el.querySelector<HTMLElement>('[data-cd="open"]');
    if (!btn) return;
    const go = (e: Event) => {
      e.preventDefault();
      setPhase((p) => (p === 'idle' ? 'opening' : p));
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Spacebar') go(e);
    };
    btn.addEventListener('click', go);
    btn.addEventListener('keydown', key);
    return () => {
      btn.removeEventListener('click', go);
      btn.removeEventListener('keydown', key);
    };
  }, [styled]);
  useEffect(() => {
    const el = host.current;
    if (!el || !win || (phase !== 'opening' && phase !== 'away')) return;
    const part = (name: string) => el.querySelector<HTMLElement>(`[data-cd="${name}"]`);
    const html = (markup: string) => {
      const t = doc.createElement('template');
      t.innerHTML = markup.trim();
      return t.content.firstElementChild as HTMLElement | null;
    };
    const timers: number[] = [];
    if (phase === 'opening') {
      const root = part('root');
      root?.classList.remove('overflow-y-auto', 'overflow-x-hidden');
      root?.classList.add('overflow-hidden');
      const seal = part('seal');
      const frame = part('frame');
      if (seal) seal.style.animation = 'cd-seal-break 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards';
      const sealImg = part('seal-img');
      if (sealImg) sealImg.style.animation = 'cd-seal-flower-bloom 0.36s ease-out forwards';
      const ring = html(spec.ring);
      if (ring && seal) {
        ring.style.animation = 'cd-seal-ring 0.6s ease-out forwards';
        seal.after(ring);
      }
      const glow = html(spec.glow);
      if (glow) part('card-bg')?.append(glow);
      for (const markup of spec.fly) {
        const fly = html(markup);
        if (!fly) continue;
        fly.style.animation = 'cd-dragon-fly-forward 1.2s ease-in forwards';
        frame?.append(fly);
      }
      timers.push(window.setTimeout(() => setPhase('away'), 500));
    } else {
      const root = part('root');
      const layer = doc.createElement('div');
      layer.className = 'absolute inset-0 pointer-events-none';
      layer.style.zIndex = '100';
      const { type, colors } = spec.particle;
      for (let i = 0; i < 32; i++) {
        const angle = (2 * Math.PI * i) / 32 + (Math.random() - 0.5) * 0.4;
        const reach = 25 + 60 * Math.random();
        const x = 50 + Math.cos(angle) * reach;
        const y = 50 + Math.sin(angle) * reach;
        const color = colors[Math.floor(Math.random() * colors.length)] ?? '#ffc107';
        const p = doc.createElement('div');
        p.className = 'absolute left-1/2 top-1/2';
        p.style.cssText = `color:${color};font-size:${10 + 16 * Math.random()}px;text-shadow:0 0 10px ${color};--dx:${(x - 50) * 5}px;--dy:${(y - 50) * 5}px;--rot-start:${(Math.random() - 0.5) * 30}deg;--rot-end:${(Math.random() - 0.5) * 360}deg;animation:cd-particle-burst 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.15 * Math.random()}s forwards`;
        p.innerHTML = glyph(type);
        layer.append(p);
      }
      root?.append(layer);
      const away = part('away');
      if (away) away.style.animation = 'cd-envelope-away 0.8s ease-in forwards';
      timers.push(window.setTimeout(() => setPhase('done'), 800));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [phase, spec, doc, win]);
  useEffect(() => {
    if (phase !== 'done' || !win || reduced(win)) return;
    let stop = () => {};
    const t = window.setTimeout(() => {
      stop = autoScroll(win);
    }, SCROLL_START);
    return () => {
      window.clearTimeout(t);
      stop();
    };
  }, [phase, win]);
  if (phase === 'done') return null;
  return (
    <>
      {!styled && <div aria-hidden style={{ position: 'fixed', inset: 0, zIndex: 999999, background: spec.bg }} />}
      <div ref={host} className="cd-cover" style={{ display: styled ? 'contents' : 'none' }} dangerouslySetInnerHTML={{ __html: spec.html }} />
    </>
  );
}
