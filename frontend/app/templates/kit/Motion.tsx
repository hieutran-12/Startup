'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import type { TemplateData } from './Fill';
import { ChungDoiCover, type CoverSpec } from './ChungDoiCover';
import { type Door, DoorIntro } from './DoorIntro';
import { type Envelope, SplitEnvelopeIntro } from './SplitEnvelopeIntro';
import { type PhotoStrip, PhotoStripIntro } from './PhotoStripIntro';
import { type PhotoCover, PhotoCoverIntro } from './PhotoCoverIntro';
import { type Curtain, CurtainIntro } from './CurtainIntro';
import { type InvitationCard, InvitationCardIntro } from './InvitationCardIntro';
import { type OldEnvelope, OldEnvelopeIntro } from './OldEnvelopeIntro';
type Palette = { from: string; via: string; to: string; card: string; text: string; buttonText: string; glow: string; font: string };
type Theme = 'songHyRed' | 'songlongRed' | 'songlongLam';
export type Motion = { reveal?: 'slide' | 'rise' | 'fx'; intro?: { theme: Theme; palette: Palette; groom: string; bride: string; date: string }; cover?: CoverSpec; door?: Door; envelope?: Envelope; photoStrip?: PhotoStrip; photoCover?: PhotoCover; curtain?: Curtain; card?: InvitationCard; oldEnvelope?: OldEnvelope };
const qellia = '"Fz Qellia", "Cormorant Garamond", serif';
const aghita = '"Fz Aghita", "Cormorant Garamond", "Baskerville", "Times New Roman", serif';
export const palettes = {
  thanhNgoc: { from: 'rgb(10, 31, 14)', via: 'rgb(18, 36, 24)', to: 'rgb(31, 58, 37)', card: 'rgb(31, 58, 37)', text: '#e8f0e4', buttonText: '#1f3a25', glow: '78, 100, 57', font: qellia },
  hongLien: { from: 'rgb(90, 0, 0)', via: 'rgb(64, 0, 0)', to: 'rgb(42, 0, 0)', card: 'rgb(128, 0, 0)', text: '#ffeed2', buttonText: '#800000', glow: '78, 100, 57', font: qellia },
  chuSa: { from: 'rgb(74, 18, 18)', via: 'rgb(58, 14, 14)', to: 'rgb(42, 8, 8)', card: 'rgb(163, 29, 22)', text: '#f0d497', buttonText: '#4a1212', glow: '240, 212, 151', font: aghita },
  bichNgoc: { from: 'rgb(15, 26, 46)', via: 'rgb(21, 40, 72)', to: 'rgb(26, 48, 96)', card: 'rgb(26, 48, 96)', text: '#f0d497', buttonText: '#0f1a2e', glow: '240, 212, 151', font: aghita },
} satisfies Record<string, Palette>;
const asset = (name: string) => `/templates/assets/opening/${name}`;
const songHy = asset('song-hy-red/song-hy.webp');
const songlong = (name: string) => asset(`songlong-red/${name}.webp`);
const themes: Record<Theme, { id: string; art: [string, string][] }> = {
  songHyRed: { id: 'song-hy-red', art: [['slr-ui-sh-deco-bottom-right', songHy], ['slr-ui-sh-deco-top-left', songHy]] },
  songlongRed: {
    id: 'songlong-red',
    art: [['slr-ui-dragon-left', songlong('dragon_left')], ['slr-ui-dragon-right', songlong('dragon_right')], ['slr-ui-cloud-top', songlong('cloud_small')], ['slr-ui-cloud-bottom', songlong('cloud_big')], ['slr-ui-wave', songlong('wave')]],
  },
  songlongLam: {
    id: 'songlong-lam',
    art: [['slr-ui-sl-lam-dragon-left', songlong('dragon_left')], ['slr-ui-sl-lam-dragon-right', songlong('dragon_right')], ['slr-ui-sl-lam-center', songlong('chinese_happiness')], ['slr-ui-sl-lam-cloud-top', songlong('cloud_small')], ['slr-ui-sl-lam-cloud-bottom', songlong('cloud_big')], ['slr-ui-sl-lam-wave', songlong('wave')]],
  },
};
const floating: [string, string, string, string, string][] = [
  ['29.0318%', 'rgb(255, 193, 7)', '10.4945px', '14.6151px', '12.3933s ease-in-out -2.5s infinite ambient-rise'],
  ['40.4105%', 'rgb(255, 193, 7)', '15.2178px', '0.7711px', '17.258s ease-in-out -2.2s infinite ambient-rise'],
  ['62.3539%', 'rgb(255, 215, 0)', '12.9533px', '-4.5127px', '12.2138s ease-in-out -1.9s infinite ambient-rise'],
  ['58.5176%', 'rgb(255, 215, 0)', '12.0958px', '-7.5454px', '14.2745s ease-in-out -1.6s infinite ambient-rise'],
  ['21.2178%', 'rgb(255, 193, 7)', '15.7111px', '18.7097px', '18.2817s ease-in-out -1.3s infinite ambient-rise'],
  ['49.4994%', 'rgb(255, 215, 0)', '17.687px', '-4.778px', '16.9206s ease-in-out -1s infinite ambient-rise'],
  ['10.1181%', 'rgb(255, 107, 107)', '19.6038px', '2.9281px', '20.0456s ease-in-out -0.7s infinite ambient-rise'],
  ['19.879%', 'rgb(255, 107, 107)', '20.5409px', '-25.5909px', '20.0737s ease-in-out -0.4s infinite ambient-rise'],
  ['64.8679%', 'rgb(255, 107, 107)', '13.509px', '20.9986px', '21.7806s ease-in-out -0.1s infinite ambient-rise'],
  ['13.423%', 'rgb(255, 107, 107)', '22.3905px', '14.1615px', '19.6522s ease-in-out 0.2s infinite ambient-rise'],
  ['55.6376%', 'rgb(255, 193, 7)', '18.5154px', '18.2974px', '16.8704s ease-in-out 0.5s infinite ambient-rise'],
  ['14.3642%', 'rgb(255, 193, 7)', '23.6123px', '0.3592px', '18.2179s ease-in-out 0.8s infinite ambient-rise'],
];
const particleGlyphs = ['❤', '❀', '❋', '囍', '✦', '✧'];
const particleColors = ['rgb(255, 193, 7)', 'rgb(255, 215, 0)', 'rgb(255, 224, 102)', 'rgb(255, 107, 107)'];
type Particle = { id: number; glyph: string; dx: number; dy: number; rotStart: number; rotEnd: number; delay: number; color: string; size: number };
const burst = (): Particle[] =>
  Array.from({ length: 32 }, (_, i) => {
    const angle = (2 * Math.PI * i) / 32 + (Math.random() - 0.5) * 0.28;
    const reach = 120 + 260 * Math.random();
    return { id: i, glyph: particleGlyphs[i % particleGlyphs.length], dx: Math.cos(angle) * reach, dy: Math.sin(angle) * reach, rotStart: (Math.random() - 0.5) * 30, rotEnd: (Math.random() - 0.5) * 360, delay: 0.14 * Math.random(), color: particleColors[Math.floor(Math.random() * particleColors.length)], size: 10 + 16 * Math.random() };
  });
const shortName = (p: { short: string; full: string }) => p.short || p.full;
const dateText = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${Number(m[3])} tháng ${Number(m[2])}, ${m[1]}` : '';
};
const reduced = (win: Window) => win.matchMedia('(prefers-reduced-motion: reduce)').matches;
const visible = (el: Element, win: Window) => {
  const s = win.getComputedStyle(el);
  return el.getBoundingClientRect().height > 0 && s.position !== 'absolute' && s.position !== 'fixed' && s.transform === 'none' && el.tagName !== 'DIALOG';
};
const descend = (el: Element) => {
  let e = el;
  while (e.children.length === 1) e = e.children[0];
  return e;
};
function sections(doc: Document) {
  const main = doc.querySelector('main');
  return main ? Array.from(descend(main).children) : [];
}
function slideTargets(doc: Document, win: Window) {
  const out: [Element, string][] = [];
  for (const section of sections(doc)) {
    if (!visible(section, win)) continue;
    const kids = Array.from(descend(section).children).filter((k) => visible(k, win));
    if (!kids.length) {
      out.push([section, 'slideInUp']);
      continue;
    }
    for (const kid of kids) {
      const row = Array.from(kid.children).filter((k) => visible(k, win));
      const boxes = row.map((k) => k.getBoundingClientRect());
      if (row.length >= 2 && row.length <= 3 && boxes.every((r, i) => i === 0 || r.left >= boxes[i - 1].right - 2)) {
        row.forEach((k, i) => out.push([k, i === 0 ? 'slideInLeft' : i === row.length - 1 ? 'slideInRight' : 'slideInUp']));
      } else out.push([kid, 'slideInUp']);
    }
  }
  return out;
}
function useReveal(anchor: HTMLElement | null, kind: Motion['reveal']) {
  useEffect(() => {
    const doc = anchor?.ownerDocument;
    const win = doc?.defaultView;
    if (!kind || !doc || !win || !('IntersectionObserver' in win) || reduced(win)) return;
    const slide = kind === 'slide';
    const fx = kind === 'fx';
    const armed = fx ? 'vowsFxArmed' : slide ? 'vowsSlideArmed' : 'vowsRiseArmed';
    const targets: [Element, string][] = fx ? Array.from(doc.querySelectorAll('[data-fx]'), (el) => [el, el.getAttribute('data-fx') ?? '']) : slide ? slideTargets(doc, win) : sections(doc).filter((s) => visible(s, win)).map((s) => [s, '']);
    const names = new Map(targets);
    const timers: number[] = [];
    const finish = (el: Element) => {
      el.classList.remove(armed, 'vowsSlide', 'vowsRiseShown');
      (el as HTMLElement).style.removeProperty('--vowsSlide');
      if (fx) (el as HTMLElement).style.removeProperty('animation');
    };
    const show = (el: Element) => {
      if (fx) {
        (el as HTMLElement).style.animation = `${names.get(el)} both`;
        el.classList.remove(armed);
        el.addEventListener('animationend', () => finish(el), { once: true });
        const span = (names.get(el)?.match(/[\d.]+s/g) ?? []).reduce((t, v) => t + parseFloat(v), 0);
        timers.push(win.setTimeout(() => finish(el), span * 1000 + 300));
      } else if (slide) {
        (el as HTMLElement).style.setProperty('--vowsSlide', names.get(el) ?? 'slideInUp');
        el.classList.remove(armed);
        el.classList.add('vowsSlide');
        el.addEventListener('animationend', () => finish(el), { once: true });
        timers.push(win.setTimeout(() => finish(el), 2000));
      } else {
        el.classList.add('vowsRiseShown');
        el.addEventListener('transitionend', () => finish(el), { once: true });
        timers.push(win.setTimeout(() => finish(el), 1200));
      }
    };
    const pending = new Set(targets.map(([el]) => el));
    const reveal = (el: Element) => {
      if (!pending.delete(el)) return;
      seen.unobserve(el);
      show(el);
    };
    const sweep = () => {
      const end = win.scrollY + win.innerHeight >= doc.documentElement.scrollHeight - 2;
      pending.forEach((el) => (end || el.getBoundingClientRect().bottom < 0) && reveal(el));
    };
    const seen = new win.IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) reveal(e.target);
      },
      slide || fx ? { threshold: 0.1, rootMargin: '0px 0px -50px 0px' } : { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    );
    for (const [el] of targets) {
      el.classList.add(armed);
      seen.observe(el);
    }
    win.addEventListener('scroll', sweep, { passive: true });
    return () => {
      win.removeEventListener('scroll', sweep);
      seen.disconnect();
      timers.forEach((t) => win.clearTimeout(t));
      targets.forEach(([el]) => finish(el));
    };
  }, [anchor, kind]);
}
function SealIntro({ intro, data, doc }: { intro: NonNullable<Motion['intro']>; data: TemplateData | null; doc: Document }) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'away' | 'done'>('idle');
  const [particles, setParticles] = useState<Particle[]>([]);
  const timers = useRef<number[]>([]);
  const theme = themes[intro.theme];
  const p = intro.palette;
  const groom = data ? shortName(data.groom) : intro.groom;
  const bride = data ? shortName(data.bride) : intro.bride;
  const date = dateText(data ? (data.banquet.date ?? '') : intro.date);
  useEffect(() => {
    const root = doc.documentElement;
    if (phase === 'done') return;
    root.classList.add('vowsIntroLock');
    return () => root.classList.remove('vowsIntroLock');
  }, [doc, phase]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const open = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    setParticles(burst());
    timers.current.push(
      window.setTimeout(() => setPhase('away'), 500),
      window.setTimeout(() => setPhase('done'), 1300),
      window.setTimeout(() => setParticles([]), 1500),
    );
  };
  if (phase === 'done') return null;
  const fly: CSSProperties | undefined = phase === 'idle' ? undefined : { animation: 'dragon-fly-forward 1.2s ease-in forwards' };
  const frame = { '--slr-font-display': p.font, '--slr-card-glow-rgb': p.glow, '--slr-open-button-shadow-rgb': p.glow, '--slr-text-color': p.text, '--slr-open-button-bg': p.text, '--slr-open-button-text-color': p.buttonText } as CSSProperties;
  return (
    <div className="slr-root" style={{ background: `linear-gradient(to right bottom, ${p.from}, ${p.via}, ${p.to})` }}>
      {phase === 'idle' && (
        <div className="slr-floating-layer slr-floating-layer--bottom" aria-hidden>
          {floating.map(([left, color, size, sway, animation], i) => (
            <div key={i} className="slr-floating-symbol" style={{ left, color, fontSize: size, '--sway': sway, animation } as CSSProperties}>
              囍
            </div>
          ))}
        </div>
      )}
      {particles.length > 0 && (
        <div className="slr-particle-layer" aria-hidden>
          {particles.map((e) => (
            <div
              key={e.id}
              className="slr-particle"
              style={{ left: '50%', top: '50%', color: e.color, fontSize: `${e.size}px`, textShadow: `0 0 10px ${e.color}`, '--dx': `${e.dx}px`, '--dy': `${e.dy}px`, '--rot-start': `${e.rotStart}deg`, '--rot-end': `${e.rotEnd}deg`, animation: `particle-burst 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${e.delay}s forwards` } as CSSProperties}
            >
              {e.glyph}
            </div>
          ))}
        </div>
      )}
      <div className="slr-content-layer">
        <div className="slr-ui-frame" data-slr-theme={theme.id} style={frame}>
          {phase !== 'idle' && <div className="slr-ui-seal-ring" aria-hidden />}
          <div className={`slr-ui-seal ${phase !== 'idle' ? 'slr-ui-seal--break' : ''}`}>
            <div className="slr-ui-seal-icon" aria-hidden />
          </div>
          <div className="slr-ui-card-shadow" style={phase === 'away' ? { animation: 'envelope-away 0.8s ease-in forwards' } : undefined}>
            <div className="slr-ui-card" style={{ backgroundColor: p.card }}>
              {theme.art.map(([cls, src]) => (
                <img key={cls} src={src} alt="" aria-hidden className={`slr-ui-art ${cls}`} />
              ))}
              <div className="slr-ui-text-wrap">
                <h1 className="slr-ui-couple-name">
                  <span>{groom}</span>
                  {groom && bride && <span className="slr-ui-couple-and">&amp;</span>}
                  <span>{bride}</span>
                </h1>
                <div className="slr-ui-divider">
                  <div className="slr-ui-divider-line slr-ui-divider-line--left" />
                  <span>❦</span>
                  <div className="slr-ui-divider-line slr-ui-divider-line--right" />
                </div>
                <div className="slr-ui-date">
                  <span>{date}</span>
                </div>
                <div className="slr-ui-invitation">
                  <p className="slr-ui-invitation-label">
                    <span>Trân trọng kính mời</span>
                  </p>
                  <p className="slr-ui-invitation-text">đến dự buổi tiệc chung vui cùng gia đình</p>
                </div>
                <button type="button" className="slr-ui-open-button" onClick={open} disabled={phase !== 'idle'}>
                  <span>Mở thiệp</span>
                  <div className="slr-ui-open-button-shine" aria-hidden />
                </button>
              </div>
            </div>
          </div>
          {fly &&
            theme.art.slice(0, 2).map(([cls, src]) => (
              <div key={cls} className={`slr-ui-art slr-ui-art-fly ${cls}`} aria-hidden>
                <img src={src} alt="" className="slr-ui-art-fly-img" style={fly} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
export function MotionLayer({ motion, data }: { motion: Motion; data: TemplateData | null }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  useReveal(anchor, motion.reveal);
  const doc = anchor?.ownerDocument;
  const intro = motion.intro && doc?.defaultView && !reduced(doc.defaultView) ? motion.intro : null;
  const cover = motion.cover && doc?.defaultView && !reduced(doc.defaultView) ? motion.cover : null;
  const door = motion.door && doc?.defaultView && !reduced(doc.defaultView) ? motion.door : null;
  const envelope = motion.envelope && doc?.defaultView && !reduced(doc.defaultView) ? motion.envelope : null;
  // Giảm chuyển động: bản gốc vẫn hiện màn này (CSS tắt hoạt ảnh, chạm là gỡ), nên không lọc ở đây.
  const curtain = motion.curtain && doc?.defaultView && !reduced(doc.defaultView) ? motion.curtain : null;
  const card = motion.card && doc?.defaultView && !reduced(doc.defaultView) ? motion.card : null;
  const oldEnvelope = motion.oldEnvelope && doc?.defaultView && !reduced(doc.defaultView) ? motion.oldEnvelope : null;
  const photoStrip = motion.photoStrip;
  const photoCover = motion.photoCover;
  return (
    <>
      <span ref={setAnchor} hidden />
      {curtain && doc && <CurtainIntro curtain={curtain} />}
      {card && doc && <InvitationCardIntro card={card} data={data} doc={doc} />}
      {oldEnvelope && doc && <OldEnvelopeIntro envelope={oldEnvelope} data={data} doc={doc} />}
      {photoCover && doc && <PhotoCoverIntro cover={photoCover} data={data} doc={doc} />}
      {photoStrip && doc && <PhotoStripIntro strip={photoStrip} data={data} doc={doc} />}
      {envelope && doc && <SplitEnvelopeIntro envelope={envelope} data={data} doc={doc} />}
      {door && doc && <DoorIntro door={door} doc={doc} />}
      {intro && doc && <SealIntro intro={intro} data={data} doc={doc} />}
      {cover && doc && <ChungDoiCover spec={cover} data={data} doc={doc} />}
    </>
  );
}
