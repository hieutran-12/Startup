'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import type { TemplateData } from './Fill';

type Vars = Record<string, string>;
export type InvitationCard = {
  theme: string;
  layout?: string;
  background: string;
  frame: Vars;
  cardStyle: Vars;
  seal: string;
  position: string;
  symbol: { path?: string; text?: string };
  floating: string[][]; // trái, màu, cỡ, độ lắc, hoạt ảnh
  art: [string, string, Vars?][];
  fly: number[];
  groom: string;
  bride: string;
  date: string;
  label: string;
  guest: string;
  message: string;
  button: string;
};

const CSS = '/templates/styles/invitation-card.css';
const heart = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const glyphs = ['❤', '❀', '❋', '囍', '✦', '✧'];
const colors = ['rgb(255, 193, 7)', 'rgb(255, 215, 0)', 'rgb(255, 224, 102)', 'rgb(255, 107, 107)'];
type Particle = { id: number; glyph: string; dx: number; dy: number; rotStart: number; rotEnd: number; delay: number; color: string; size: number };
const burst = (): Particle[] =>
  Array.from({ length: 32 }, (_, i) => {
    const angle = (2 * Math.PI * i) / 32 + (Math.random() - 0.5) * 0.28;
    const reach = 120 + 260 * Math.random();
    return { id: i, glyph: glyphs[i % glyphs.length], dx: Math.cos(angle) * reach, dy: Math.sin(angle) * reach, rotStart: (Math.random() - 0.5) * 30, rotEnd: (Math.random() - 0.5) * 360, delay: 0.14 * Math.random(), color: colors[Math.floor(Math.random() * colors.length)], size: 10 + 16 * Math.random() };
  });
// Ngày dạng "12 tháng 06, 2026" như bản gốc.
const dateText = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${m[3]} tháng ${m[2]}, ${m[1]}` : '';
};
// Khai báo CSS dạng chuỗi ("background-color") sang khoá của React.
const css = (vars: Vars) => Object.fromEntries(Object.entries(vars).map(([k, v]) => [k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()), v])) as CSSProperties;

export function InvitationCardIntro({ card, data, doc }: { card: InvitationCard; data: TemplateData | null; doc: Document }) {
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [styled, setStyled] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'opening' | 'away' | 'done'>('idle');
  const [particles, setParticles] = useState<Particle[]>([]);
  const done = phase === 'done';
  const groom = data ? data.groom.short || data.groom.full : card.groom;
  const bride = data ? data.bride.short || data.bride.full : card.bride;
  const date = data ? dateText(data.banquet.date ?? '') : card.date;

  useEffect(() => {
    let link = doc.getElementById('ivc-css') as HTMLLinkElement | null;
    const ready = () => setStyled(true);
    if (link?.sheet) return ready();
    if (!link) {
      link = doc.createElement('link');
      link.id = 'ivc-css';
      link.rel = 'stylesheet';
      link.href = CSS;
      doc.head.append(link);
    }
    link.addEventListener('load', ready, { once: true });
    link.addEventListener('error', ready, { once: true });
    return () => link.removeEventListener('load', ready);
  }, [doc]);
  useEffect(() => {
    if (done) return;
    const behind = Array.from(doc.body.children).filter((el) => el !== root.current && !el.hasAttribute('inert'));
    behind.forEach((el) => el.setAttribute('inert', ''));
    doc.documentElement.classList.add('vowsIntroLock');
    return () => {
      behind.forEach((el) => el.removeAttribute('inert'));
      doc.documentElement.classList.remove('vowsIntroLock');
    };
  }, [doc, done]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  if (done) return null;
  const open = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    setParticles(burst());
    timers.current.push(
      window.setTimeout(() => setPhase('away'), 500),
      window.setTimeout(() => setPhase('done'), 1300),
    );
  };
  const busy = phase !== 'idle';
  const fly: CSSProperties | undefined = busy ? { animation: 'ivc-dragon-fly-forward 1.2s ease-in forwards' } : undefined;
  // Trước khi CSS tải xong chỉ hiện nền, để mẫu thiệp phía sau không lộ ra.
  if (!styled) return <div ref={root} style={{ position: 'fixed', inset: 0, zIndex: 999999, background: card.background }} />;
  return (
    <div ref={root} className="ivc-root" style={{ background: card.background }}>
      {!busy && (
        <div className={`ivc-floating-layer ivc-floating-layer--${card.position}`} aria-hidden>
          {card.floating.map(([left, color, size, sway, animation], i) => (
            <div key={i} className="ivc-floating-symbol" style={{ left, color, fontSize: size, '--sway': sway, animation } as CSSProperties}>
              {card.symbol.path ? (
                <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
                  <path d={card.symbol.path} />
                </svg>
              ) : (
                card.symbol.text
              )}
            </div>
          ))}
        </div>
      )}
      {particles.length > 0 && (
        <div className="ivc-particle-layer" aria-hidden>
          {particles.map((e) => (
            <div
              key={e.id}
              className="ivc-particle"
              style={{ left: '50%', top: '50%', color: e.color, fontSize: `${e.size}px`, textShadow: `0 0 10px ${e.color}`, '--dx': `${e.dx}px`, '--dy': `${e.dy}px`, '--rot-start': `${e.rotStart}deg`, '--rot-end': `${e.rotEnd}deg`, animation: `ivc-particle-burst 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${e.delay}s forwards` } as CSSProperties}
            >
              {e.glyph}
            </div>
          ))}
        </div>
      )}
      <div className="ivc-content-layer">
        <div className="ivc-ui-frame ivc-ui-frame--responsive" data-ivc-theme={card.theme} data-ivc-layout={card.layout} style={css(card.frame)}>
          {busy && <div className="ivc-ui-seal-ring" aria-hidden />}
          <div className={`ivc-ui-seal ${busy ? 'ivc-ui-seal--break' : ''}`}>
            {card.seal === 'heart' ? (
              <svg viewBox="0 0 24 24" aria-hidden className="ivc-ui-seal-heart">
                <path d={heart} />
              </svg>
            ) : (
              <div className="ivc-ui-seal-icon" aria-hidden />
            )}
          </div>
          <div className="ivc-ui-card-shadow" style={phase === 'away' ? { animation: 'ivc-envelope-away 0.8s ease-in forwards' } : undefined}>
            <div className="ivc-ui-card" style={css(card.cardStyle)}>
              {card.art.map(([cls, src, vars], i) => (
                <img key={i} src={src} alt="" aria-hidden className={`ivc-ui-art ${cls}`} style={vars && css(vars)} />
              ))}
              <div className="ivc-ui-text-wrap">
                <h1 className="ivc-ui-couple-name">
                  <span>{groom}</span>
                  {groom && bride && <span className="ivc-ui-couple-and">&amp;</span>}
                  <span>{bride}</span>
                </h1>
                <div className="ivc-ui-divider">
                  <div className="ivc-ui-divider-line ivc-ui-divider-line--left" />
                  <span>❦</span>
                  <div className="ivc-ui-divider-line ivc-ui-divider-line--right" />
                </div>
                <div className="ivc-ui-date">
                  <span>{date}</span>
                </div>
                <div className="ivc-ui-invitation">
                  <p className="ivc-ui-invitation-label">
                    <span>{card.label}</span>
                  </p>
                  <div className="ivc-ui-guest-badge">
                    <h2>{card.guest}</h2>
                  </div>
                  <p className="ivc-ui-invitation-text">
                    <span className="ivc-ui-invitation-text-content">{card.message}</span>
                  </p>
                </div>
                <button type="button" className="ivc-ui-open-button" onClick={open} disabled={busy}>
                  <span>{card.button}</span>
                  <div className="ivc-ui-open-button-shine" aria-hidden />
                </button>
              </div>
            </div>
          </div>
          {busy &&
            card.fly.map((i) => {
              const [cls, src, vars] = card.art[i];
              return (
                <div key={i} className={`ivc-ui-art ivc-ui-art-fly ${cls}`} style={vars && css(vars)} aria-hidden>
                  <img src={src} alt="" className="ivc-ui-art-fly-img" style={fly} />
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
