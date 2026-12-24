import type { ReactNode } from 'react';
import { stops } from '../journey/Cake';
const art = '/templates/birthdayMother';
export const bloom = `${art}/bloom.webp`;
type Name = 'roses' | 'anemone' | 'lilac' | 'glory' | 'poppy' | 'phlox';
export const Flower = ({ name, className }: { name: Name; className: string }) => <img src={`${art}/${name}.webp`} alt="" aria-hidden="true" draggable={false} className={className} />;
export const bouquet = <Flower name="roses" className="jn-photoArt" />;
export function Defs() {
  return (
    <svg className="jn-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <linearGradient id="gdPaperStart" x1="0" y1="0" x2="1" y2=".3">{stops([[0, 'kraftLight'], [0.7, 'kraft'], [1, 'kraftDeep']])}</linearGradient>
        <linearGradient id="gdPaperEnd" x1="1" y1="0" x2="0" y2=".3">{stops([[0, 'kraftLight'], [0.75, 'kraft'], [1, 'kraftDeep']])}</linearGradient>
        <linearGradient id="gdPaperBack" x1="0" y1="0" x2="0" y2="1">{stops([[0, 'kraftLight'], [1, 'kraftDeep']])}</linearGradient>
        <linearGradient id="gdRibbon" x1="0" y1="0" x2="1" y2="1">{stops([[0, 'ribbonLight'], [0.5, 'ribbon'], [1, 'ribbonDeep']])}</linearGradient>
        <linearGradient id="gdLeaf" x1="0" y1="0" x2="1" y2="1">{stops([[0, 'leafLight'], [1, 'leafDeep']])}</linearGradient>
        <linearGradient id="gdGround" x1="0" y1="0" x2="0" y2="1">{stops([[0, 'grassLight'], [0.5, 'grass'], [1, 'grassDeep']])}</linearGradient>
        <radialGradient id="gdMound" cx=".5" cy=".15" r=".85">{stops([[0, 'soilLight'], [1, 'soil']])}</radialGradient>
      </defs>
    </svg>
  );
}
// Bó hồng gói giấy: lớp giấy sau, hoa, hai vạt giấy trước rồi tới dải ruy băng
export function Bouquet({ open }: { open: boolean }) {
  return (
    <span className="gd-bouquet" data-open={open || undefined}>
      <svg className="gd-wrap" viewBox="0 0 400 520" aria-hidden="true">
        <path d="M44 176L118 84 196 136 286 74 358 172 254 500H148Z" fill="url(#gdPaperBack)" />
      </svg>
      <Flower name="roses" className="gd-roses" />
      <svg className="gd-wrap gd-front" viewBox="0 0 400 520" aria-hidden="true">
        <g className="gd-flapEnd">
          <path d="M372 196L170 330 146 506H256Z" fill="url(#gdPaperEnd)" />
          <path d="M372 196L170 330 146 506" className="gd-fold" />
        </g>
        <g className="gd-flapStart">
          <path d="M28 204L238 342 258 506H146Z" fill="url(#gdPaperStart)" />
          <path d="M28 204L238 342 258 506" className="gd-fold" />
        </g>
      </svg>
      <svg className="gd-wrap gd-bow" viewBox="0 0 400 520" aria-hidden="true">
        <path d="M121 402C166 418 236 418 279 400L275 426C236 441 168 441 127 427Z" fill="url(#gdRibbon)" />
        <path d="M198 418C178 452 158 474 134 506L156 502 164 520C184 488 200 456 208 424Z" fill="url(#gdRibbon)" />
        <path d="M200 418C222 452 240 472 268 498L246 500 240 518C218 488 202 456 194 424Z" fill="url(#gdRibbon)" />
        <path d="M200 416C166 376 108 362 96 388S146 440 200 420Z" fill="url(#gdRibbon)" />
        <path d="M200 416C234 376 292 360 304 386S254 440 200 420Z" fill="url(#gdRibbon)" />
        <path d="M198 416C168 396 130 384 112 390 122 406 158 414 198 418ZM202 416C232 396 270 382 288 388 278 406 242 414 202 418Z" className="gd-bowShade" />
        <path d="M184 404Q200 396 216 404 222 418 216 432 200 440 184 432 178 418 184 404Z" fill="url(#gdRibbon)" className="gd-knot" />
      </svg>
    </span>
  );
}
export const Sprout = () => (
  <svg className="gd-sprout" viewBox="0 0 48 48" aria-hidden="true">
    <ellipse cx="24" cy="41" rx="21" ry="7" fill="url(#gdMound)" />
    <path d="M24 40C24 32 23.5 27 24 21" className="gd-stem" />
    <path d="M24 24C14 25 8 20 6 11 16 10 23 14 24 24Z" fill="url(#gdLeaf)" />
    <path d="M24 21C25 11 31 6 41 6 41 16 34 22 24 21Z" fill="url(#gdLeaf)" />
  </svg>
);
export const Ground = () => (
  <svg className="gd-ground" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 34C70 8 140 20 210 14S350 4 400 26V90H0Z" fill="url(#gdGround)" />
  </svg>
);
export const LetterFlowers = (): ReactNode => (
  <span className="gd-band" aria-hidden="true">
    <Flower name="glory" className="" />
    <Flower name="lilac" className="" />
    <Flower name="poppy" className="" />
    <Flower name="phlox" className="" />
  </span>
);
