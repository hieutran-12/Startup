'use client';
import { type CSSProperties, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { TemplateData } from './Fill';

export type Envelope = { paper: 'burgundy' | 'navy' | 'ivory'; names: string; tapHint?: boolean; duration: number };

const asset = (name: string) => `/templates/assets/opening/envelope/${name}`;
const papers = {
  burgundy: { background: '#3f0d10', text: '#ecdeca', stitch: 'rgba(236,222,202,0.35)' },
  navy: { background: '#1b2438', text: '#e9dcc0', stitch: 'rgba(233,220,192,0.35)' },
  ivory: { background: '#efe7d8', text: '#6b4a2b', stitch: 'rgba(107,74,43,0.3)' },
};
// Hai font của bản gốc đã có sẵn trong repo (các mẫu khác đang dùng), trỏ tới đó, không chép thêm.
// BLOCKED FOR PRODUCTION: chưa xác minh được giấy phép của 'EdwardianScriptRegular' (SFU Edwardian Script).
// Xem ZENLOVE_SPLIT_ENVELOPE_PILOT_REPORT.md.
const namesFont = "'EdwardianScriptRegular'";
const serifFont = "'Ebgaramond Regular'";

// CSS lấy từ bản gốc; khối đầu tiên chỉ để CSS của mẫu thiệp không lọt vào phong bì.
const css = `@font-face{font-family:${serifFont};src:url('/templates/assets/700f3973c4bf928c1701.woff2') format('woff2');font-display:swap}
@font-face{font-family:${namesFont};src:url('/templates/assets/d348379d015f1a7b102b.woff2') format('woff2');font-display:swap}
.split-envelope-opening,.split-envelope-opening *{box-sizing:border-box}
.split-envelope-opening{font-weight:400;font-style:normal;letter-spacing:normal;text-transform:none}
.split-envelope-opening{position:fixed;inset:0;z-index:999999;overflow:hidden;container-type:size;background:var(--se-bg);cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity var(--se-fade-duration) ease var(--se-fade-start)}
.split-envelope-opening:focus{outline:none}
.split-envelope-opening:focus-visible{outline:2px solid hsla(0,0%,100%,.7);outline-offset:-4px}
.split-envelope-opening.is-opening{background:transparent;opacity:0;pointer-events:none}
.split-envelope-opening .se-flap,.split-envelope-opening .se-pocket{position:absolute;inset:0;transform:translateZ(0);transition:transform var(--se-total) cubic-bezier(.65,0,.35,1);will-change:transform}
.split-envelope-opening .se-paper{position:absolute;inset:0;display:block;width:100%;height:100%;overflow:visible}
.split-envelope-opening.is-opening .se-flap{transform:translate3d(0,var(--se-flap-shift),0)}
.split-envelope-opening.is-opening .se-pocket{transform:translate3d(0,var(--se-pocket-shift),0)}
.split-envelope-opening .se-flap-shadow{opacity:0}
.split-envelope-opening.is-opening .se-flap-shadow{animation:se-shadow-pulse var(--se-shadow-out) ease-in-out both}
.split-envelope-opening .se-flap-content{position:absolute;left:0;right:0;top:22%;height:18%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:0 8%;color:var(--se-text);text-align:center;animation:se-rise-in .9s ease-out .3s both}
.split-envelope-opening .se-flap-content>p,.split-envelope-opening .se-invite-inner>p{margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.split-envelope-opening .se-headline{font-family:var(--se-serif-font),"Times New Roman",serif;font-size:calc(14px * var(--fit, 1));font-size:calc(clamp(10px, 3.6cqw, 14px) * var(--fit, 1));line-height:1.4;letter-spacing:.32em;text-transform:uppercase;padding-left:.32em}
.split-envelope-opening .se-names{font-family:var(--se-names-font),var(--se-serif-font),cursive;font-size:calc(38px * var(--fit, 1));font-size:calc(clamp(24px, 9.8cqw, 38px) * var(--fit, 1));line-height:1.3;padding:.12em .2em}
.split-envelope-opening .se-seal-wrap{position:absolute;left:var(--se-tip-x);top:var(--se-tip-y);width:var(--se-seal-size);height:var(--se-seal-size);margin-left:calc(var(--se-seal-size) / -2);margin-top:calc(var(--se-seal-size) / -2)}
.split-envelope-opening .se-seal{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35));pointer-events:none;animation:se-seal-pulse .67s ease-in-out infinite}
.split-envelope-opening.is-opening .se-seal{animation:none}
.split-envelope-opening .se-invite{position:absolute;left:0;right:0;top:var(--se-invite-top);padding:0 8%;color:var(--se-text);text-align:center;transition:opacity var(--se-guest-fade) ease}
.split-envelope-opening.is-opening .se-invite{opacity:0}
.split-envelope-opening .se-invite-inner{display:flex;flex-direction:column;align-items:center;gap:6px;animation:se-rise-in .9s ease-out .45s both}
.split-envelope-opening .se-invite-line{font-family:var(--se-serif-font),"Times New Roman",serif;font-size:13px;font-size:clamp(10px,3.3cqw,13px);line-height:1.4;letter-spacing:.24em;text-transform:uppercase;padding-left:.24em;opacity:.85}
.split-envelope-opening .se-guest-name{font-family:var(--se-names-font),var(--se-serif-font),cursive;font-size:calc(28px * var(--fit, 1));font-size:calc(clamp(18px, 7.2cqw, 28px) * var(--fit, 1));line-height:1.3;padding:.1em .2em}
.split-envelope-opening .se-tap-hint{position:absolute;left:0;right:0;bottom:calc(8% + env(safe-area-inset-bottom, 0px));padding:0 8%;color:var(--se-text);text-align:center;transition:opacity var(--se-guest-fade) ease}
.split-envelope-opening.is-opening .se-tap-hint{opacity:0}
.split-envelope-opening .se-tap-hint-text{margin:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:var(--se-serif-font),"Times New Roman",serif;font-size:14px;font-size:clamp(11px,3.6cqw,14px);line-height:1.4;letter-spacing:.08em;animation:se-rise-in .9s ease-out .6s both,se-hint-breathe 1.8s ease-in-out 1.5s infinite}
.split-envelope-opening.is-opening .se-tap-hint-text{animation:none}
@keyframes se-rise-in{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes se-seal-pulse{0%,to{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes se-hint-breathe{0%,to{opacity:1}50%{opacity:.45}}
@keyframes se-shadow-pulse{0%{opacity:0}27%{opacity:1}to{opacity:0}}`;

// Đường cong nắp phong bì, công thức của bản gốc.
function wave(width: number, height: number) {
  const n = (v: number) => Math.round(10 * v) / 10;
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const mid = w / 2;
  const side = 0.42 * h;
  const tip = side + Math.min(0.08 * h, 0.22 * w);
  const left = mid - 0.3 * w;
  const right = mid + 0.3 * w;
  const a = 0.12 * w;
  const b = 0.14 * w;
  const forward = (y: number, t: number) => `L${n(left)},${n(y)} C${n(left + a)},${n(y)} ${n(mid - b)},${n(t)} ${n(mid)},${n(t)} C${n(mid + b)},${n(t)} ${n(right - a)},${n(y)} ${n(right)},${n(y)} L${n(w)},${n(y)}`;
  const back = `L${n(right)},${n(side)} C${n(right - a)},${n(side)} ${n(mid + b)},${n(tip)} ${n(mid)},${n(tip)} C${n(mid - b)},${n(tip)} ${n(left + a)},${n(side)} ${n(left)},${n(side)} L0,${n(side)}`;
  return {
    edge: `M0,${n(side)} ${forward(side, tip)}`,
    flap: `M0,0 L${n(w)},0 L${n(w)},${n(side)} ${back} Z`,
    pocket: `M0,${n(h)} L0,${n(side - 1.5)} ${forward(side - 1.5, tip - 1.5)} L${n(w)},${n(h)} Z`,
    tipX: n(mid),
    tipY: n(tip),
  };
}

// Chữ dài hơn khung thì thu nhỏ (tối thiểu một nửa), như bản gốc.
function useFit(text: string, width: number) {
  const ref = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const fit = () => {
      if (!alive) return;
      el.style.setProperty('--fit', '1');
      const { scrollWidth, clientWidth } = el;
      if (!clientWidth || scrollWidth <= clientWidth) return;
      const style = el.ownerDocument.defaultView!.getComputedStyle(el);
      const pad = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      el.style.setProperty('--fit', Math.max(0.5, ((clientWidth - pad) / (scrollWidth - pad)) * 0.98).toFixed(3));
    };
    fit();
    const fonts = el.ownerDocument.fonts;
    fonts.addEventListener('loadingdone', fit);
    void fonts.ready.then(fit);
    return () => {
      alive = false;
      fonts.removeEventListener('loadingdone', fit);
    };
  }, [text, width]);
  return ref;
}

function Paper({ part, shape, width, height, paper, id }: { part: 'flap' | 'pocket'; shape: ReturnType<typeof wave>; width: number; height: number; paper: Envelope['paper']; id: string }) {
  const clip = `${id}-${part}-clip`;
  const blur = `${id}-${part}-blur`;
  const flap = part === 'flap';
  const { background, stitch } = papers[paper];
  return (
    <svg className={`se-paper se-paper-${part}`} width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden focusable="false">
      <defs>
        <clipPath id={clip}>
          <path d={flap ? shape.flap : shape.pocket} />
        </clipPath>
        {flap && (
          <filter id={blur} filterUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
            <feGaussianBlur stdDeviation="7" />
          </filter>
        )}
      </defs>
      {flap && <path className="se-flap-shadow" d={shape.edge} transform="translate(0 8)" fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth={18} filter={`url(#${blur})`} />}
      <g clipPath={`url(#${clip})`}>
        <rect x={0} y={0} width={width} height={height} fill={background} />
        <image href={asset(`${paper}.webp`)} x={0} y={0} width={width} height={height} preserveAspectRatio="xMidYMid slice" />
        {flap && (
          <>
            <path className="se-stitch" d={shape.edge} transform="translate(0 -6)" fill="none" stroke={stitch} strokeWidth={1.2} strokeDasharray="5 4" strokeLinecap="round" />
            <path d={shape.edge} transform="translate(0 -1.5)" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
          </>
        )}
      </g>
      {flap && <path d={shape.edge} transform="translate(0 0.6)" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth={1} />}
    </svg>
  );
}

export function SplitEnvelopeIntro({ envelope, data, doc }: { envelope: Envelope; data: TemplateData | null; doc: Document }) {
  const win = doc.defaultView!;
  const root = useRef<HTMLDivElement>(null);
  const id = `se${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle');
  const [size, setSize] = useState(() => ({ width: win.innerWidth, height: win.innerHeight }));
  const done = phase === 'done';
  const couple = data && [data.groom.short || data.groom.full, data.bride.short || data.bride.full].filter(Boolean).join(' & ');
  const names = couple || envelope.names;
  const headline = useFit('A LOVE LETTER FROM', size.width);
  const namesRef = useFit(names, size.width);
  const guest = useFit('Quý Khách', size.width);
  const open = useCallback(() => setPhase((p) => (p === 'idle' ? 'opening' : p)), []);

  useEffect(() => {
    const resize = () => setSize({ width: win.innerWidth, height: win.innerHeight });
    resize();
    win.addEventListener('resize', resize);
    return () => win.removeEventListener('resize', resize);
  }, [win]);
  useEffect(() => {
    new win.Image().src = asset(`${envelope.paper}.webp`);
  }, [win, envelope.paper]);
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
  useEffect(() => {
    if (phase !== 'opening') return;
    const timer = window.setTimeout(() => setPhase('done'), envelope.duration);
    return () => window.clearTimeout(timer);
  }, [phase, envelope.duration]);

  if (done) return null;
  const { width, height } = size;
  const shape = wave(width, height);
  const seal = Math.min(120, Math.max(80, 0.26 * width));
  const fadeStart = Math.round(0.63 * envelope.duration);
  const paper = papers[envelope.paper];
  const style = {
    '--se-bg': paper.background,
    '--se-text': paper.text,
    '--se-names-font': namesFont,
    '--se-serif-font': serifFont,
    '--se-tip-x': `${shape.tipX}px`,
    '--se-tip-y': `${shape.tipY}px`,
    '--se-seal-size': `${seal}px`,
    '--se-invite-top': `${shape.tipY + seal / 2 + 14}px`,
    '--se-flap-shift': `${-(shape.tipY + 0.3 * height)}px`,
    '--se-pocket-shift': `${0.55 * height}px`,
    '--se-total': `${envelope.duration}ms`,
    '--se-shadow-out': `${Math.round(0.48 * envelope.duration)}ms`,
    '--se-fade-start': `${fadeStart}ms`,
    '--se-fade-duration': `${envelope.duration - fadeStart}ms`,
    '--se-guest-fade': `${Math.round(0.5 * envelope.duration)}ms`,
  } as CSSProperties;
  const svg = { shape, width, height, paper: envelope.paper, id };
  return (
    <div
      ref={root}
      className={`split-envelope-opening ${phase === 'opening' ? 'is-opening' : ''}`}
      style={style}
      role="button"
      tabIndex={0}
      aria-label="Mở thiệp"
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      }}
    >
      <style>{css}</style>
      <div className="se-pocket">
        <Paper part="pocket" {...svg} />
        <div className="se-invite">
          <div className="se-invite-inner">
            <p className="se-invite-line">Trân trọng kính mời</p>
            <p ref={guest} className="se-guest-name">
              Quý Khách
            </p>
          </div>
        </div>
        {envelope.tapHint && (
          <div className="se-tap-hint">
            <p className="se-tap-hint-text">Chạm để mở thiệp</p>
          </div>
        )}
      </div>
      <div className="se-flap">
        <Paper part="flap" {...svg} />
        <div className="se-flap-content">
          <p ref={headline} className="se-headline">
            A LOVE LETTER FROM
          </p>
          <p ref={namesRef} className="se-names">
            {names}
          </p>
        </div>
        <div className="se-seal-wrap">
          <img className="se-seal" src="/templates/assets/opening/door/seal-10.png" alt="" draggable={false} />
        </div>
      </div>
    </div>
  );
}
