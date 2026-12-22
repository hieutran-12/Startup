import { type CSSProperties, useId } from 'react';
import type { Sway } from './types';
// Rung kiểu roi của ChungDoi (module 84622): 3 đoạn ảnh lồng nhau, mỗi đoạn xoay -a -> +a, yoyo vô hạn, sine.inOut.
// Bản gốc dùng GSAP; ở đây dùng CSS (@keyframes cdo-whip, cubic-bezier(.37,0,.63,1) = easeInOutSine, animation-direction: alternate).
// Đoạn gốc xoay nhẹ, đoạn giữa vừa, đoạn ngọn mạnh và bị bộ lọc nhiễu SVG (feTurbulence + feDisplacementMap) làm gợn.
const DIR = { top: 'to top', bottom: 'to bottom', left: 'to left', right: 'to right' } as const;
const at = (side: string, ratio: number) => {
  const a = `${Math.round(100 * ratio)}%`;
  const b = `${100 - Math.round(100 * ratio)}%`;
  return side === 'bottom' ? `50% ${a}` : side === 'top' ? `50% ${b}` : side === 'right' ? `${a} 50%` : `${b} 50%`;
};
const vars = (a: number, d: number, dl: number) => ({ '--cdo-a': `${a}deg`, '--cdo-d': `${d}s`, '--cdo-dl': `${dl}s` }) as CSSProperties;
export function Whip({ src, className, innerClassName, sway, still }: { src: string; className: string; innerClassName?: string; sway: Sway; still?: boolean }) {
  const id = `cdo-whip-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const tipAt = sway.tipAt ?? 'bottom';
  const dir = DIR[tipAt];
  const origin = sway.origin ?? 'center';
  const rootSide = origin.includes('top') ? 'bottom' : origin.includes('bottom') ? 'top' : origin.includes('right') ? 'left' : origin.includes('left') ? 'right' : tipAt;
  const amp = sway.amplitude ?? 2;
  const dur = sway.duration ?? 5;
  const delay = sway.delay ?? 0;
  const noise = sway.noiseScale ?? 3;
  const img = innerClassName ?? 'cdo:w-full cdo:h-auto';
  const run = (c: CSSProperties) => (still ? { ...c, animation: 'none' } : c);
  const maskRoot = `linear-gradient(${dir}, black 0%, black 26%, transparent 42%)`;
  const maskMid = `linear-gradient(${dir}, transparent 26%, black 38%, black 60%, transparent 74%)`;
  const maskTip = `linear-gradient(${dir}, transparent 58%, black 74%, black 100%)`;
  return (
    <>
      {noise > 0 && (
        <svg className="cdo-svg0" width="0" height="0" aria-hidden="true">
          <defs>
            <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
              <feTurbulence type="fractalNoise" baseFrequency="0.007 0.018" numOctaves={1} seed={Math.abs(7 * id.length) || 3} result="turb">
                <animate attributeName="baseFrequency" dur={`${2.8 * dur}s`} values="0.007 0.018; 0.009 0.020; 0.006 0.016; 0.007 0.018" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="turb" scale={noise} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
      )}
      <span aria-hidden="true" className={`cdo-whip ${className}`} style={run({ ...vars(amp * 0.15, dur, delay), transformOrigin: origin })}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" aria-hidden="true" className={img} style={{ display: 'block', WebkitMaskImage: maskRoot, maskImage: maskRoot }} />
        <span className="cdo-whip-seg" style={run({ ...vars(amp * 0.55, dur, delay + dur * 0.12), transformOrigin: at(rootSide, 0.33) })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" aria-hidden="true" className={img} style={{ WebkitMaskImage: maskMid, maskImage: maskMid }} />
          <span className="cdo-whip-seg" style={run({ ...vars(amp * 1.4, dur, delay + dur * 0.28), transformOrigin: at(rootSide, 0.67) })}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" aria-hidden="true" className={img} style={{ ...(noise > 0 ? { filter: `url(#${id})` } : {}), WebkitMaskImage: maskTip, maskImage: maskTip }} />
          </span>
        </span>
      </span>
    </>
  );
}
