'use client';
import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { type TemplateData, photoOf } from './Fill';

export type PhotoStrip = { frame: 'gold' | 'silver' | 'wood'; background: string; text: string; names: string; photos: [string, string, string] };

const asset = (name: string) => `/templates/assets/opening/photo-strip/${name}`;
const frames = {
  silver: { ratio: 734 / 1100, slot: { top: '23%', height: '58%', width: '29%' } },
  gold: { ratio: 794 / 1100, slot: { top: '22%', height: '62%', width: '34%' } },
  wood: { ratio: 797 / 1076, slot: { top: '16%', height: '68%', width: '36%' } },
};
// Hai font của bản gốc đã có sẵn trong repo, trỏ tới đó, không chép thêm.
// BLOCKED FOR PRODUCTION: chưa xác minh được giấy phép của 'EdwardianScriptRegular' (SFU Edwardian Script).
// Ảnh cưới mẫu và khung tranh lấy từ bản gốc cũng chưa xác minh được quyền dùng. Xem ZENLOVE_PHOTO_STRIP_FULL_REPORT.md.
const namesFont = "'EdwardianScriptRegular'";
const serifFont = "'Ebgaramond Regular'";

// Khối đầu thay cho phần reset của trang gốc và chặn CSS của mẫu thiệp; phần sau chép nguyên văn từ bản gốc.
const css = `@font-face{font-family:${serifFont};src:url('/templates/assets/700f3973c4bf928c1701.woff2') format('woff2');font-display:swap}
@font-face{font-family:${namesFont};src:url('/templates/assets/d348379d015f1a7b102b.woff2') format('woff2');font-display:swap}
.photo-strip-root,.photo-strip-root *{box-sizing:border-box}
.photo-strip-root{font-weight:400;font-style:normal;line-height:1.5;letter-spacing:normal;text-transform:none}
.photo-strip-root p{margin:0;padding:0}
.photo-strip-root img{display:block;max-width:100%;height:auto}
.photo-strip-root button{margin:0;font:inherit;line-height:inherit;text-align:center}
.photo-strip-root{position:fixed;inset:0;z-index:999999;overflow:hidden;container-type:size;background:var(--strip-bg);color:var(--strip-text);-webkit-tap-highlight-color:transparent}
.photo-strip-root .strip-body{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:2cqh;height:100%;padding:6cqh 5cqw 5cqh}
.photo-strip-root.contained{position:absolute}
.photo-strip-root.preview{position:absolute;z-index:1;pointer-events:none}
.photo-strip-root .strip-header{display:flex;flex-direction:column;align-items:center;gap:1.4cqh;width:100%;text-align:center;animation:photo-strip-fade-down .7s ease .15s both}
.photo-strip-root .strip-headline,.photo-strip-root .strip-names{width:100%;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.photo-strip-root .strip-headline{font-family:var(--strip-serif-font),"Times New Roman",serif;font-size:calc(min(3.8cqw, 2.1cqh) * var(--fit, 1));letter-spacing:.28em;text-transform:uppercase}
.photo-strip-root .strip-names{font-family:var(--strip-names-font),cursive;font-size:calc(min(9.5cqw, 5.4cqh) * var(--fit, 1));line-height:1.2}
.photo-strip-root .strip-stage{position:relative;flex:0 1 auto;height:min(64cqh,calc(86cqw / var(--frame-ratio)));aspect-ratio:var(--frame-ratio);container-type:size;cursor:pointer}
.photo-strip-root .strip-frame{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2.6cqh 4cqh rgba(0,0,0,.35));pointer-events:none;user-select:none}
.photo-strip-root .strip-slot,.photo-strip-root .strip-slot-layer{position:absolute;left:50%;transform:translateX(-50%)}
.photo-strip-root .strip-slot{top:0;z-index:4;width:96%;height:2.2cqh;border-radius:999px;border:1px solid hsla(36,28%,65%,.55);background:linear-gradient(180deg,#1a1210,#0a0706 42%,#2a221c 58%,#5a4a3a);box-shadow:inset 0 .6cqh 1.2cqh rgba(0,0,0,.65),0 1px 0 rgba(255,240,210,.25)}
.photo-strip-root .strip-clip{position:absolute;top:1.2cqh;left:50%;z-index:2;width:88%;height:calc(100% - 1.2cqh);overflow:hidden;transform:translateX(-50%)}
.photo-strip-root .strip-paper{display:flex;flex-direction:column;gap:1.4cqw;padding:3.4cqw 1.8cqw 2.4cqw;background:#f7f3ec;border:1px solid rgba(0,0,0,.08);box-shadow:0 1.6cqh 3.6cqh rgba(0,0,0,.28),0 .3cqh .6cqh rgba(0,0,0,.12);animation:photo-strip-print 3.2s cubic-bezier(.22,.75,.28,1) .6s both,photo-strip-jitter .45s ease-out 3.8s}
.photo-strip-root .strip-photo,.photo-strip-root .strip-photo-empty{display:block;width:100%;aspect-ratio:1/.9;background:#1a1a1a;object-fit:cover}
.photo-strip-root .strip-photo-empty{display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#2a2a2a,#111);color:hsla(0,0%,100%,.4);font-family:var(--strip-serif-font),serif;font-size:3.4cqw;letter-spacing:.12em;text-transform:uppercase}
.photo-strip-root .strip-footer{margin:.6cqw 0 0;overflow:hidden;text-align:center;white-space:nowrap;text-overflow:ellipsis;color:#1f1a17;font-family:var(--strip-names-font),cursive;font-size:calc(5cqw * var(--fit, 1));transform:rotate(-4deg)}
.photo-strip-root .strip-flash{position:absolute;inset:-6%;z-index:6;pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,hsla(0,0%,100%,.95),hsla(0,0%,100%,0));animation:photo-strip-flash .5s ease-out .45s both}
.photo-strip-root .strip-cta{flex:0 0 auto;padding:1.6cqh 2cqw;border:0;background:transparent;color:inherit;font-family:var(--strip-serif-font),"Times New Roman",serif;font-size:min(4.2cqw,2.4cqh);letter-spacing:.32em;text-transform:uppercase;cursor:pointer;animation:photo-strip-fade-up .7s ease 2.8s both,photo-strip-breathe 1.6s ease-in-out 3.5s infinite}
.photo-strip-root.is-exiting{pointer-events:none;animation:photo-strip-fade-out .7s ease both}
@keyframes photo-strip-fade-down{0%{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
@keyframes photo-strip-fade-up{0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes photo-strip-breathe{0%,to{opacity:1}50%{opacity:.6}}
@keyframes photo-strip-print{0%{transform:translateY(-108%)}to{transform:translateY(0)}}
@keyframes photo-strip-jitter{0%{translate:0 0}30%{translate:0 .5cqh}55%{translate:0 -.2cqh}to{translate:0 0}}
@keyframes photo-strip-flash{0%{opacity:0}25%{opacity:1}to{opacity:0}}
@keyframes photo-strip-fade-out{to{opacity:0;transform:scale(.98)}}
@supports not (width:1cqw){.photo-strip-root .strip-body{gap:2vh;padding:6vh 5vw 5vh}
.photo-strip-root .strip-headline{font-size:calc(min(3.8vw, 2.1vh) * var(--fit, 1))}
.photo-strip-root .strip-names{font-size:calc(min(9.5vw, 5.4vh) * var(--fit, 1))}
.photo-strip-root .strip-stage{height:min(64vh,calc(86vw / var(--frame-ratio)))}
.photo-strip-root .strip-slot{height:1.4vh}
.photo-strip-root .strip-clip{top:.8vh;height:calc(100% - .8vh)}
.photo-strip-root .strip-photo-empty{font-size:1.6vh}
.photo-strip-root .strip-paper{gap:.6vh;padding:1.5vh .8vh 1vh}
.photo-strip-root .strip-footer{margin-top:.3vh;font-size:calc(2.4vh * var(--fit, 1))}
.photo-strip-root .strip-cta{font-size:min(4.2vw,2.4vh)}}
@media (prefers-reduced-motion:reduce){.photo-strip-root,.photo-strip-root *{animation:none!important}
.photo-strip-root .strip-flash{display:none}}`;

// Chữ dài hơn khung thì thu nhỏ (tối thiểu một nửa), như bản gốc.
function useFit(text: string) {
  const ref = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const win = el?.ownerDocument.defaultView;
    if (!el || !win) return;
    let alive = true;
    const fit = () => {
      if (!alive) return;
      el.style.setProperty('--fit', '1');
      const { scrollWidth, clientWidth } = el;
      if (!clientWidth || scrollWidth <= clientWidth) return;
      const style = win.getComputedStyle(el);
      const pad = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      el.style.setProperty('--fit', Math.max(0.5, ((clientWidth - pad) / (scrollWidth - pad)) * 0.98).toFixed(3));
    };
    fit();
    const observer = new win.ResizeObserver(fit);
    observer.observe(el);
    const fonts = el.ownerDocument.fonts;
    fonts.addEventListener('loadingdone', fit);
    void fonts.ready.then(fit);
    return () => {
      alive = false;
      observer.disconnect();
      fonts.removeEventListener('loadingdone', fit);
    };
  }, [text]);
  return ref;
}

export function PhotoStripIntro({ strip, data, doc }: { strip: PhotoStrip; data: TemplateData | null; doc: Document }) {
  const win = doc.defaultView!;
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'idle' | 'exiting' | 'done'>('idle');
  const done = phase === 'done';
  const couple = data && [data.groom.short || data.groom.full, data.bride.short || data.bride.full].filter(Boolean).join(' & ');
  const names = couple || strip.names;
  // Bản demo dùng ảnh gốc; thiệp thật dùng 3 ảnh đầu của cô dâu chú rể, thiếu thì dùng ảnh bìa, chưa có ảnh nào thì dùng ảnh hoa.
  const photos = data ? [0, 1, 2].map((i) => data.photos[i] || data.cover || photoOf(data, i)) : strip.photos;
  const headline = useFit('OUR WEDDING DAY');
  const namesRef = useFit(names);
  const footer = useFit('Save the date');
  const open = useCallback(() => {
    const still = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhase((p) => (p === 'idle' ? (still ? 'done' : 'exiting') : p));
  }, [win]);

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
    if (phase !== 'exiting') return;
    const timer = window.setTimeout(() => setPhase('done'), 1100);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (done) return null;
  const frame = frames[strip.frame];
  const style = {
    '--strip-bg': strip.background,
    '--strip-text': strip.text,
    '--strip-names-font': namesFont,
    '--strip-serif-font': serifFont,
    '--frame-ratio': String(frame.ratio),
  } as CSSProperties;
  return (
    <div
      ref={root}
      className={`photo-strip-root ${phase === 'exiting' ? 'is-exiting' : ''}`}
      style={style}
      onAnimationEnd={(e) => {
        if (phase === 'exiting' && e.target === e.currentTarget && e.animationName === 'photo-strip-fade-out') setPhase('done');
      }}
    >
      <style>{css}</style>
      <div className="strip-body">
        <header className="strip-header">
          <p ref={headline} className="strip-headline">
            OUR WEDDING DAY
          </p>
          <p ref={namesRef} className="strip-names">
            {names}
          </p>
        </header>
        <div className="strip-stage" aria-hidden onClick={open}>
          <img className="strip-frame" src={asset(`${strip.frame}.webp`)} alt="" draggable={false} />
          <div className="strip-slot-layer" style={frame.slot}>
            <div className="strip-slot" />
            <div className="strip-clip">
              <div className="strip-paper">
                {photos.map((src, i) =>
                  src ? (
                    <img key={i} className="strip-photo" src={src} alt="" draggable={false} />
                  ) : (
                    <div key={i} className="strip-photo-empty">
                      Ảnh {i + 1}
                    </div>
                  ),
                )}
                <p ref={footer} className="strip-footer">
                  Save the date
                </p>
              </div>
            </div>
          </div>
          <div className="strip-flash" />
        </div>
        <button type="button" className="strip-cta" onClick={open}>
          MỞ THIỆP
        </button>
      </div>
    </div>
  );
}
