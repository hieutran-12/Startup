'use client';
import { type ButtonHTMLAttributes, type CSSProperties, type ReactNode, useEffect, useRef } from 'react';
import { Reveal as FestiveReveal, delay, useLoading, winOf } from '../festive/Scene';
import { type ShowerPlan, type Sources, Shower as FestiveShower } from '../festive/Shower';
import { type View, useNight } from './Night';
import type { Words } from '../journey/hooks';
import { type Wish, wishes } from './wishes';
export { delay, winOf };
export const art = (name: string) => `/templates/skyLantern/${name}.webp`;
export const Pic = ({ name, className = '', style }: { name: string; className?: string; style?: CSSProperties }) => <img src={art(name)} alt="" className={className} style={style} draggable={false} />;
export const Reveal = (props: { w: Words; name: string; from?: number }) => <FestiveReveal className="tl-word" {...props} />;
const sources: Sources = { coin: ['coin', 'coinTilt'], ingot: ['ingot'], petal: ['petal'], blossom: ['plum', 'star'], envelope: ['envelope'] };
const tints = ['#f3c35a', '#ffe7ae', '#d8492c', '#f7a53b'];
export const Shower = (plan: ShowerPlan & { behind?: boolean }) => <FestiveShower art={art} sources={sources} tints={tints} className="tl-shower" {...plan} />;
const drifters: [name: string, x: number, size: number, seconds: number, wait: number][] = [
  ['skyRound', 12, 30, 34, 0],
  ['skyTall', 27, 17, 46, 11],
  ['skyTilt', 41, 12, 55, 24],
  ['skyLow', 63, 21, 41, 6],
  ['skyTall', 78, 34, 31, 19],
  ['skyRound', 90, 15, 50, 32],
  ['skyTilt', 52, 25, 38, 27],
  ['skyRound', 70, 11, 58, 40],
  ['skyTall', 6, 13, 52, 21],
];
const lamps: [name: string, x: number, y: number, size: number][] = [
  ['lotusLamp', 34, 62, 5.4],
  ['lotusGlow', 61, 59, 4.4],
  ['lotusLamp', 72, 73, 8.6],
  ['lotusGlow', 26, 77, 9.4],
  ['lotusLamp', 51, 66, 5.8],
];
export function World({ view, lit, still }: { view: View; lit: boolean; still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const loading = useLoading(ref, !still, '.tl-view');
  return (
    <div ref={ref} className="tl-world" data-view={view} data-lit={lit || undefined} data-loading={loading || undefined} aria-hidden="true">
      <div className="tl-strip">
        <span className="tl-land tl-skyLand">
          <i className="tl-view tl-sky" />
        </span>
        <span className="tl-land tl-townLand">
          <i className="tl-view tl-town" />
          <i className="tl-view tl-townDim" />
          {lamps.map(([name, x, y, size], i) => (
            <Pic key={i} name={name} className="tl-lamp" style={{ '--i': i, left: `${x}%`, top: `${y}%`, '--s': size } as CSSProperties} />
          ))}
        </span>
      </div>
      {!still && (
        <div className="tl-drift">
          {drifters.map(([name, x, size, seconds, wait], i) => (
            <i key={i} style={{ '--x': `${x}%`, '--s': size, '--t': `${seconds}s`, '--w': `${-wait}s` } as CSSProperties}>
              <Pic name={name} />
            </i>
          ))}
        </div>
      )}
      <i className="tl-veil" />
      <div className="tl-motes">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i} style={{ '--x': `${(i * 37 + 9) % 100}%`, '--y': `${34 + ((i * 23) % 62)}%`, '--t': `${5 + ((i * 7) % 6)}s`, '--w': `${-((i * 13) % 9)}s` } as CSSProperties} />
        ))}
      </div>
      <Pic name="eave" className="tl-eave" />
      <Pic name="branch" className="tl-branch" />
      <Pic name="lotus" className="tl-lotus" />
    </div>
  );
}
const upcoming = ['pray', 'lift', 'liftShut', 'leap', 'leapShut', 'dim', 'lit', 'candle', 'cloud', 'letter', 'skyLow', 'skyTilt', 'coin', 'coinTilt', 'ingot', 'envelope', 'plum', 'petal', 'star', ...wishes.map((wish) => wish.key)];
export const Backdrop = () => {
  const { view, lit } = useNight();
  const kept = useRef<HTMLImageElement[]>([]);
  useEffect(() => {
    if (!lit || kept.current.length) return;
    kept.current = upcoming.map((name) => {
      const image = new Image();
      image.src = art(name);
      void image.decode().catch(() => undefined);
      return image;
    });
  }, [lit]);
  return <World view={view} lit={lit} />;
};
export function Scene({ name, view, lit = true, w, children, ...rest }: { name: string; view: View; lit?: boolean; w: Words; children: ReactNode; [data: `data-${string}`]: string | number | boolean | undefined }) {
  const ref = useRef<HTMLDivElement>(null);
  const loading = useLoading(ref, !w.edit, '.tl-none');
  const { look } = useNight();
  useEffect(() => {
    if (!w.edit) look(view, lit);
  }, [w.edit, look, view, lit]);
  return (
    <div ref={ref} className={`pt-screen tl-screen tl-on${name[0].toUpperCase()}${name.slice(1)}`} data-loading={loading || undefined} {...rest}>
      {w.edit && <World view={view} lit={lit} still />}
      {children}
    </div>
  );
}
export type Pose = 'lift' | 'pray' | 'boat' | 'leap';
export const Goat = ({ pose, className = '', children }: { pose: Pose; className?: string; children?: ReactNode }) => (
  <span className={`tl-goat ${className}`} data-pose={pose} aria-hidden="true">
    <span className="tl-goatBody">
      <Pic name={pose} />
      {(pose === 'lift' || pose === 'leap') && <Pic name={`${pose}Shut`} className="tl-lids" />}
      {children}
    </span>
  </span>
);
export const Tag = ({ wish, className = '' }: { wish: Wish; className?: string }) => (
  <span className={`tl-tag ${className}`}>
    <Pic name={wish.key} />
    <b>{wish.name}</b>
  </span>
);
export const Lantern = ({ word, lit, children }: { word: ReactNode; lit?: boolean; children?: ReactNode }) => (
  <span className="tl-lamplight" data-full={lit || undefined}>
    <i className="tl-halo" />
    <img src={art('dim')} alt="" decoding="sync" draggable={false} />
    <img src={art('lit')} alt="" decoding="sync" className="tl-lit" draggable={false} />
    <b className="tl-seal">{word}</b>
    {children}
  </span>
);
export const Plate = ({ children, className = '', ...rest }: { children: ReactNode; className?: string } & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" className={`tl-plate ${className}`} {...rest}>
    <span>{children}</span>
  </button>
);