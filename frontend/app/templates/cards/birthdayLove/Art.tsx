'use client';
import type { CSSProperties, ReactNode } from 'react';
import { stops } from '../journey/Cake';
const art = '/templates/birthdayLove';
export const bloom = `${art}/bloom.webp`;
const heartPath = 'M16 28.2C7.2 21.3 1 15.9 1 9.3 1 4.7 4.5 1.2 8.8 1.2c2.9 0 5.6 1.5 7.2 4 1.6-2.5 4.3-4 7.2-4 4.3 0 7.8 3.5 7.8 8.1 0 6.6-6.2 12-15 18.9z';
const petalPath = 'M2 14C1 6 8 0 17 2c5 1 7 6 4 11-4 7-17 9-19 1z';
// Mọi dải màu của mẫu, đặt một lần cho cả thiệp để đổi màu theo CSS
export function Defs() {
  return (
    <svg className="jn-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <linearGradient id="blHeart" x1=".2" y1="0" x2=".8" y2="1">{stops([[0, 'heartLight'], [0.45, 'accent2'], [1, 'accent']])}</linearGradient>
        <linearGradient id="blHeartLilac" x1=".2" y1="0" x2=".8" y2="1">{stops([[0, 'lilacLight'], [0.5, 'lilac'], [1, 'lilacDeep']])}</linearGradient>
        <linearGradient id="blPetal" x1="0" y1="0" x2="1" y2="1">{stops([[0, 'cream'], [0.55, 'petal'], [1, 'accent2']])}</linearGradient>
        <linearGradient id="blFoldSide" x1="0" y1="0" x2="1" y2="0">{stops([[0, 'envelope'], [1, 'envelopeDeep']])}</linearGradient>
        <linearGradient id="blFoldSideEnd" x1="1" y1="0" x2="0" y2="0">{stops([[0, 'envelope'], [1, 'envelopeDeep']])}</linearGradient>
        <linearGradient id="blFold" x1="0" y1="0" x2="0" y2="1">{stops([[0, 'envelopeLight'], [1, 'envelope']])}</linearGradient>
        <linearGradient id="blFlap" x1="0" y1="0" x2="0" y2="1">{stops([[0, 'envelope'], [1, 'envelopeLight']])}</linearGradient>
        <pattern id="blLiner" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="22" height="22" style={{ fill: 'var(--liner)' }} />
          <path d="M0 11H22M11 0V22" style={{ stroke: 'var(--linerLine)' }} strokeWidth=".8" />
          <circle cx="11" cy="11" r="1.9" style={{ fill: 'var(--linerLine)' }} />
        </pattern>
        <linearGradient id="blBoxFront" x1="0" y1="0" x2="1" y2="1">{stops([[0, 'boxLight'], [1, 'box']])}</linearGradient>
        <linearGradient id="blBoxSide" x1="0" y1="0" x2="1" y2="0">{stops([[0, 'boxSide'], [1, 'boxDeep']])}</linearGradient>
      </defs>
    </svg>
  );
}
export const Heart = ({ tone = 'rose' }: { tone?: 'rose' | 'lilac' }) => (
  <svg viewBox="0 0 32 29.5" aria-hidden="true">
    <path d={heartPath} fill={`url(#${tone === 'rose' ? 'blHeart' : 'blHeartLilac'})`} />
    <path d="M5 9.5C5 6.5 6.9 4.8 9.2 4.6" fill="none" className="bl-shine" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const Petal = () => (
  <svg viewBox="0 0 24 21" aria-hidden="true">
    <path d={petalPath} fill="url(#blPetal)" />
  </svg>
);
export function Drift({ kind, count }: { kind: 'heart' | 'petal'; count: number }) {
  return (
    <div className={`bl-drift bl-drift-${kind}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ '--i': i, '--x': `${(i * 37 + 9) % 97}%`, '--s': `${12 + ((i * 7) % 5) * 4}px` } as CSSProperties}>
          {kind === 'heart' ? <Heart tone={i % 3 ? 'rose' : 'lilac'} /> : <Petal />}
        </i>
      ))}
    </div>
  );
}
export const Flowers = ({ name, className }: { name: 'spray' | 'leaves' | 'bloom' | 'lace' | 'seal'; className: string }) => <img src={`${art}/${name}.webp`} alt="" aria-hidden="true" className={className} draggable={false} />;
export function EnvelopeArt({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <span className="bl-envelope" data-open={open || undefined}>
      <svg className="bl-envBack" viewBox="0 0 320 214" aria-hidden="true">
        <rect width="320" height="214" rx="8" style={{ fill: 'var(--envelopeDeep)' }} />
        <rect x="7" y="7" width="306" height="200" rx="5" fill="url(#blLiner)" />
      </svg>
      <span className="bl-envCard">{children}</span>
      <svg className="bl-envFront" viewBox="0 0 320 214" aria-hidden="true">
        <path d="M0 6L152 112 0 212Z" fill="url(#blFoldSide)" />
        <path d="M320 6L168 112 320 212Z" fill="url(#blFoldSideEnd)" />
        <path className="bl-crease" d="M4 214L144 107Q160 95 176 107L316 214Z" fill="url(#blFold)" />
        <path d="M4 213L144 107Q160 95 176 107L316 213" fill="none" className="bl-edge" />
      </svg>
      <span className="bl-envFlap">
        <svg viewBox="0 0 320 136" aria-hidden="true">
          <path d="M8 0H312Q321 0 314 7L175 125Q160 137 145 125L6 7Q-1 0 8 0Z" fill="url(#blFlap)" />
          <path d="M6 7L145 125Q160 137 175 125L314 7" fill="none" className="bl-edge" />
        </svg>
        <svg viewBox="0 0 320 136" aria-hidden="true">
          <path d="M8 0H312Q321 0 314 7L175 125Q160 137 145 125L6 7Q-1 0 8 0Z" style={{ fill: 'var(--envelope)' }} />
          <path d="M22 0H298L170 112Q160 120 150 112Z" fill="url(#blLiner)" />
        </svg>
      </span>
      <Flowers name="seal" className="bl-seal" />
    </span>
  );
}
export function GiftArt({ open }: { open: boolean }) {
  return (
    <svg className="bl-gift" data-open={open || undefined} viewBox="0 0 330 310" aria-hidden="true">
      <ellipse cx="172" cy="284" rx="146" ry="18" className="jn-shade" />
      <path d="M40 128L142 104 286 124 190 150Z" style={{ fill: 'var(--boxInside)' }} />
      <g className="bl-giftLight">
        <ellipse cx="164" cy="112" rx="150" ry="92" fill="url(#jnGlow)" />
      </g>
      <path d="M40 128L190 150V292L40 258Z" fill="url(#blBoxFront)" />
      <path d="M190 150L286 124V250L190 292Z" fill="url(#blBoxSide)" />
      <path d="M103 137.2L127 140.8V277.7L103 272.3Z" fill="url(#jnSatin)" />
      <path d="M230.3 139L245.7 135V267.6L230.3 274.4Z" fill="url(#jnSatin)" />
      <g className="bl-lid">
        <path d="M32 104L190 127V158L32 133Z" fill="url(#blBoxFront)" />
        <path d="M190 127L294 100V128L190 158Z" fill="url(#blBoxSide)" />
        <path d="M32 104L140 82 294 100 190 127Z" style={{ fill: 'var(--boxLight)' }} />
        <path d="M32 133L190 158 294 128" className="bl-lidShade" />
        <path d="M98.4 113.7L204.7 89.6 229.3 92.4 123.6 117.3V147.5L98.4 143.5Z" fill="url(#jnSatin)" />
        <path d="M233.7 115.7L77.4 94.8 94.6 91.2 250.3 111.3V140.6L233.7 145.4Z" fill="url(#jnSatinSoft)" />
        <path d="M158 98C128 104 104 122 96 144L112 139 118 154C124 130 142 112 166 104Z" fill="url(#jnSatinSoft)" />
        <path d="M168 98C198 102 222 116 232 138L216 135 212 150C202 128 186 112 162 104Z" fill="url(#jnSatinSoft)" />
        <path d="M164 98C146 60 98 40 80 58S112 106 164 98Z" fill="url(#jnSatinSoft)" />
        <path d="M164 98C142 78 112 62 97 66S122 98 164 98Z" className="bl-loop" />
        <path d="M164 98C178 56 228 36 246 54S216 106 164 98Z" fill="url(#jnSatinSoft)" />
        <path d="M164 98C184 76 214 58 230 62S206 98 164 98Z" className="bl-loop" />
        <image href={bloom} x="126" y="62" width="76" height="63" />
      </g>
    </svg>
  );
}
export const rose = <Flowers name="spray" className="jn-photoArt" />;
export { heartPath };
