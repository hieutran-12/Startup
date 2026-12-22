'use client';
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import type { TemplateData } from './Fill';

export type PhotoCover = { photo: string; names: [string, string]; button: string; accent: string; amp: string; shade: string; door?: boolean; meta?: string };

// Ảnh bìa mẫu lấy từ bản gốc, chưa xác minh được quyền dùng. Xem ZENLOVE_PHOTO_COVER_REPORT.md.
const serifFont = "'Ebgaramond Regular'";

// Khối đầu thay cho phần reset của trang gốc và chặn CSS của mẫu thiệp; phần sau chép nguyên văn từ bản gốc.
const css = `@font-face{font-family:${serifFont};src:url('/templates/assets/700f3973c4bf928c1701.woff2') format('woff2');font-display:swap}
.photo-cover-root,.photo-cover-root *{box-sizing:border-box}
.photo-cover-root{font-weight:400;font-style:normal;line-height:1.5;letter-spacing:normal;text-transform:none}
.photo-cover-root p{margin:0;padding:0}
.photo-cover-root button{margin:0;font:inherit;line-height:inherit}
.photo-cover-root{position:fixed;inset:0;z-index:999999;overflow:hidden;container-type:size;background:var(--cover-empty-bg);-webkit-tap-highlight-color:transparent}
.photo-cover-root.contained{position:absolute}
.photo-cover-root.preview{position:absolute;z-index:1;pointer-events:none}
.photo-cover-root.is-exiting{animation:photo-cover-fade-out .7s ease forwards;pointer-events:none}
.photo-cover-root .cover-body{position:relative;color:#f5efe4;width:100%;height:100%;overflow:hidden}
.photo-cover-root .cover-photo{position:absolute;inset:0;background-color:var(--cover-empty-bg);background-position:50%;background-size:cover;transform-origin:50% 40%;animation:photo-cover-ken-burns 13s ease-out both}
.photo-cover-root .cover-shade{position:absolute;inset:0;background:linear-gradient(180deg,var(--cover-shade-clear) 30%,var(--cover-shade-mid) 56%,var(--cover-shade-end) 100%)}
.photo-cover-root .cover-content{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-start;padding:0 6cqw max(5cqh,calc(env(safe-area-inset-bottom) + 3cqh));font-family:var(--cover-serif-font),"Times New Roman",serif;text-align:left;text-shadow:0 1px 14px rgba(0,0,0,.45)}
.photo-cover-root .cover-content>*{margin:0}
.photo-cover-root .cover-eyebrow,.photo-cover-root .cover-meta,.photo-cover-root .cover-occasion{text-transform:uppercase;line-height:1.5;font-family:var(--cover-invite-font),var(--cover-serif-font),serif}
.photo-cover-root .cover-eyebrow{font-size:min(3.3cqw,1.7cqh);letter-spacing:.28em;color:var(--cover-invite-color)}
.photo-cover-root .cover-guest{margin-top:.6cqh;font-family:var(--cover-guest-font),var(--cover-serif-font),serif;color:var(--cover-guest-color);font-size:min(6.4cqw,3.3cqh);line-height:1.2}
.photo-cover-root .cover-occasion{margin-top:1.6cqh;font-size:min(3cqw,1.55cqh);letter-spacing:.24em;color:var(--cover-invite-color);opacity:.88}
.photo-cover-root .cover-names{display:flex;flex-direction:column;margin-top:1.2cqh;font-family:var(--cover-names-font),var(--cover-serif-font),serif;color:var(--cover-names-color);font-size:min(12.4cqw,6.2cqh);line-height:1.08}
.photo-cover-root .cover-name{display:block;overflow-wrap:anywhere}
.photo-cover-root .cover-names em{font-family:var(--cover-amp-font),var(--cover-serif-font),serif;font-style:italic;color:var(--cover-amp-color)}
.photo-cover-root .cover-meta{margin-top:1.8cqh;font-size:min(2.9cqw,1.5cqh);letter-spacing:.26em;color:hsla(39,46%,93%,.7)}
.photo-cover-root .cover-cta{align-self:center;margin-top:4cqh;min-width:34cqw;padding:1.15em 2.6em;border:0;border-radius:999px;background:var(--cover-btn);color:var(--cover-btn-text);font:inherit;font-size:min(3.2cqw,1.65cqh);letter-spacing:.16em;text-transform:uppercase;text-align:center;white-space:nowrap;box-shadow:0 1.2cqh 3cqh rgba(0,0,0,.3);text-shadow:none;cursor:pointer;animation:photo-cover-cta-in .8s cubic-bezier(.22,.61,.36,1) both}
.photo-cover-root.preview .cover-cta{pointer-events:none}
.photo-cover-root .cover-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.photo-cover-root.anim-rise .cover-reveal{animation:photo-cover-up 1s cubic-bezier(.22,.61,.36,1) both}
.photo-cover-root .cover-mask{overflow:hidden;padding:.14em 0 .1em;margin:-.14em 0 -.1em}
.photo-cover-root.anim-rise .cover-mask .cover-reveal{display:block;animation-name:photo-cover-rise}
.photo-cover-root.anim-fade .cover-reveal{animation:photo-cover-fade-in 1.1s ease-out both}
.photo-cover-root.anim-typewriter .cover-char{animation:photo-cover-char-in .12s linear both}
.photo-cover-root .cover-door{position:absolute;inset:0;z-index:3;pointer-events:none}
.photo-cover-root .cover-leaf{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(170deg,var(--cover-door-light) 0,var(--cover-door) 55%,var(--cover-door-dark) 100%);animation:1.7s cubic-bezier(.7,0,.3,1) .7s both}
.photo-cover-root .cover-leaf.left{left:0;border-right:1px solid var(--cover-door-seam);animation-name:photo-cover-door-left}
.photo-cover-root .cover-leaf.right{right:0;background:linear-gradient(190deg,var(--cover-door-light) 0,var(--cover-door) 55%,var(--cover-door-dark) 100%);animation-name:photo-cover-door-right}
.photo-cover-root .cover-mono{position:absolute;top:50%;left:50%;display:flex;flex-direction:column;align-items:center;gap:1.6cqh;transform:translate(-50%,-50%);animation:photo-cover-mono-out .9s ease .7s forwards}
.photo-cover-root .cover-mono-symbol{font-family:Songti SC,STSong,"Noto Serif CJK SC","Noto Serif SC",SimSun,serif;font-size:min(14cqw,7cqh);line-height:1;color:var(--cover-door-accent);animation:photo-cover-mono-in .9s ease .15s both}
.photo-cover-root .cover-mono-line{width:16cqw;height:1px;background:var(--cover-door-line);animation:photo-cover-mono-in .9s ease .5s both}
@keyframes photo-cover-ken-burns{0%{transform:scale(1.12)}to{transform:scale(1) translateY(-1%)}}
@keyframes photo-cover-up{0%{opacity:0;transform:translateY(16px)}}
@keyframes photo-cover-cta-in{0%{opacity:0;transform:translateY(16px);visibility:hidden}}
@keyframes photo-cover-rise{0%{opacity:0;transform:translateY(105%)}}
@keyframes photo-cover-fade-in{0%{opacity:0;filter:blur(8px)}}
@keyframes photo-cover-char-in{0%{opacity:0}}
@keyframes photo-cover-door-left{to{transform:translateX(-101%)}}
@keyframes photo-cover-door-right{to{transform:translateX(101%)}}
@keyframes photo-cover-mono-in{0%{opacity:0}}
@keyframes photo-cover-mono-out{to{opacity:0;transform:translate(-50%,-50%) scale(.94)}}
@keyframes photo-cover-fade-out{to{opacity:0}}
@media (prefers-reduced-motion:reduce){.photo-cover-root,.photo-cover-root *{animation:none!important}
.photo-cover-root .cover-door{display:none}}`;

// Ngày dạng "Thứ Bảy - 26 tháng 11 năm 2026", như chữ bản gốc.
const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
function longDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return '';
  const day = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
  return `${days[day]} - ${+m[3]} tháng ${+m[2]} năm ${m[1]}`;
}
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function PhotoCoverIntro({ cover, data, doc }: { cover: PhotoCover; data: TemplateData | null; doc: Document }) {
  const win = doc.defaultView!;
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'idle' | 'exiting' | 'done'>('idle');
  const done = phase === 'done';
  const names: [string, string] = data ? [data.groom.short || data.groom.full || cover.names[0], data.bride.short || data.bride.full || cover.names[1]] : cover.names;
  const photo = data ? data.cover || data.photos[0] || '' : cover.photo;
  // Chỉ mẫu gốc có dòng ngày/địa điểm mới hiện dòng này.
  const meta = cover.meta === undefined ? '' : data ? [longDate(data.banquet.date ?? ''), data.banquet.venue].filter(Boolean).join(' · ') : cover.meta;
  // Nhịp xuất hiện của bản gốc (kiểu "rise").
  const start = cover.door ? 2200 : 400;
  const at = [start, start + 250, start + 500, start + 650, start + 1000];
  const metaAt = start + 2350;
  const ctaAt = meta ? metaAt + 700 : at[4] + 1350;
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
  const style = {
    '--cover-btn': cover.button,
    '--cover-btn-text': '#f5efe4',
    '--cover-serif-font': serifFont,
    '--cover-names-font': serifFont,
    '--cover-guest-font': serifFont,
    '--cover-invite-font': serifFont,
    '--cover-names-color': '#f5efe4',
    '--cover-amp-font': serifFont,
    '--cover-amp-color': cover.amp,
    '--cover-guest-color': '#f5efe4',
    '--cover-invite-color': cover.accent,
    '--cover-shade-mid': `rgba(${cover.shade}, 0.6)`,
    '--cover-shade-end': `rgba(${cover.shade}, 0.95)`,
    '--cover-shade-clear': `rgba(${cover.shade}, 0)`,
    '--cover-door-light': 'rgba(90, 65, 49, 1)',
    '--cover-door': 'rgba(61, 44, 33, 1)',
    '--cover-door-dark': 'rgba(38, 27, 20, 1)',
    '--cover-door-accent': '#ead7a8',
    '--cover-door-seam': 'rgba(234, 215, 168, 0.55)',
    '--cover-door-line': 'rgba(234, 215, 168, 0.7)',
    '--cover-empty-bg': '#2a211c',
  } as CSSProperties;
  return (
    <div
      ref={root}
      className={`photo-cover-root anim-rise ${phase === 'exiting' ? 'is-exiting' : ''}`}
      style={style}
      onAnimationEnd={(e) => {
        if (phase === 'exiting' && e.target === e.currentTarget && e.animationName === 'photo-cover-fade-out') setPhase('done');
      }}
    >
      <style>{css}</style>
      <div className="cover-body">
        <div className="cover-photo" style={photo ? { backgroundImage: `url("${photo}")` } : undefined} />
        <div className="cover-shade" />
        <div className="cover-content">
          <p className="cover-eyebrow cover-reveal" style={delay(at[0])}>
            Trân trọng kính mời
          </p>
          <p className="cover-guest cover-reveal" style={delay(at[1])}>
            Quý Khách
          </p>
          <p className="cover-occasion cover-reveal" style={delay(at[2])}>
            Tham dự lễ thành hôn của
          </p>
          <div className="cover-names">
            <span className="cover-name cover-mask">
              <span className="cover-reveal" style={delay(at[3])}>
                {names[0]}
              </span>
            </span>
            <span className="cover-name cover-mask">
              <span className="cover-reveal" style={delay(at[4])}>
                <em>&amp;</em>&nbsp;{names[1]}
              </span>
            </span>
          </div>
          {meta && (
            <p className="cover-meta cover-reveal" style={delay(metaAt)}>
              {meta}
            </p>
          )}
          <button type="button" className="cover-cta" style={delay(ctaAt)} onClick={open}>
            XEM THIỆP
          </button>
        </div>
        {cover.door && (
          <div className="cover-door" aria-hidden>
            <div className="cover-leaf left" />
            <div className="cover-leaf right" />
            <div className="cover-mono">
              <span className="cover-mono-symbol">囍</span>
              <span className="cover-mono-line" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
