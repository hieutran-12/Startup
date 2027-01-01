'use client';
import { type CSSProperties, type PointerEvent, type ReactNode, useEffect, useRef } from 'react';
import { Reveal as FestiveReveal, delay, useLoading, winOf } from '../festive/Scene';
import { type ShowerPlan, type Sources, Shower as FestiveShower } from '../festive/Shower';
import type { Fortune, Pose } from './fortunes';
import type { Words } from '../journey/hooks';
export const art = (name: string) => `/templates/springFair/${name}.webp`;
export { delay, winOf };
export const Pic = ({ name, className = '', style }: { name: string; className?: string; style?: CSSProperties }) => <img src={art(name)} alt="" className={className} style={style} draggable={false} />;
const shared = ['street', 'stall', 'tube', 'tubeFront', 'host', 'nervous', 'thrilled', 'leap', 'streetHaze', 'stickGold', 'rollPaper', 'rollTop', 'rollEnd', 'stage', 'stageBank'];
export function usePreload() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const win = ref.current && winOf(ref.current);
    if (!win) return;
    const wide = win.matchMedia('(min-aspect-ratio:2/3)').matches;
    const timer = win.setTimeout(() => {
      for (const name of shared) new win.Image().src = art(wide && ['street', 'stage', 'stageBank'].includes(name) ? `${name}Wide` : name);
    }, 900);
    return () => win.clearTimeout(timer);
  }, []);
  return ref;
}
type Place = 'spring' | 'street' | 'haze' | 'stage';
const petals = ['petal', 'petalCurl', 'petal', 'petalApricot'];
const Petals = () => (
  <div className="sf-petals">
    {Array.from({ length: 13 }, (_, i) => (
      <i key={i} style={{ '--i': i, '--x': `${(i * 37 + 7) % 100}%`, '--s': `${10 + ((i * 7) % 11)}px`, '--t': `${8.5 + ((i * 5) % 7)}s` } as CSSProperties}>
        <Pic name={petals[i % 4]} />
      </i>
    ))}
  </div>
);
const Bank = ({ name }: { name: 'springBank' | 'stageBank' }) => (
  <span className="sf-land sf-near" aria-hidden="true">
    <picture>
      <source media="(min-aspect-ratio:2/3)" srcSet={art(`${name}Wide`)} />
      <img src={art(name)} alt="" className="sf-bank" draggable={false} />
    </picture>
  </span>
);
export function Scene({ name, place, w, still, children, decor, ...rest }: { name: string; place: Place; w: Words; still: boolean; children: ReactNode; decor?: ReactNode; [data: `data-${string}`]: string | number | boolean | undefined }) {
  const ref = useRef<HTMLDivElement>(null);
  const loading = useLoading(ref, !w.edit, '.sf-view');
  const look = (e: PointerEvent) => {
    if (still || e.pointerType !== 'mouse' || !ref.current) return;
    const win = winOf(ref.current);
    ref.current.style.setProperty('--px', (e.clientX / win.innerWidth - 0.5).toFixed(3));
    ref.current.style.setProperty('--py', (e.clientY / win.innerHeight - 0.5).toFixed(3));
  };
  return (
    <div ref={ref} className={`pt-screen sf-screen sf-on${name[0].toUpperCase()}${name.slice(1)}`} data-place={place} data-loading={loading || undefined} onPointerMove={look} {...rest}>
      <div className="sf-world" aria-hidden="true">
        <span className="sf-land sf-far">
          <i className={`sf-view sf-at${place[0].toUpperCase()}${place.slice(1)}`} />
        </span>
        {decor}
        {!w.edit && <Petals />}
      </div>
      {children}
      {place === 'spring' && <Bank name="springBank" />}
      {place === 'stage' && <Bank name="stageBank" />}
    </div>
  );
}
const strips = [0, 1, 2, 3];
export const Curtain = () => (
  <div className="sf-curtain" aria-hidden="true">
    <span className="sf-half sf-lower">
      {strips.map((i) => (
        <Pic key={i} name="stageBank" style={{ '--i': i } as CSSProperties} />
      ))}
    </span>
    <span className="sf-half sf-upper">
      {strips.map((i) => (
        <Pic key={i} name="stageBank" style={{ '--i': i } as CSSProperties} />
      ))}
    </span>
  </div>
);
const winks: Pose[] = ['host', 'nervous', 'thrilled', 'sage'];
export function Goat({ pose, className = '', mood }: { pose: Pose; className?: string; mood?: 'dance' | 'tremble' | 'leap' }) {
  return (
    <span className={`sf-goat ${className}`} data-pose={pose} data-mood={mood} aria-hidden="true">
      <i className="sf-ground" />
      <span key={pose} className="sf-goatIn">
        <span className="sf-goatBody">
          <Pic name={pose} />
          {winks.includes(pose) && <Pic name={`${pose}Shut`} className="sf-lids" />}
        </span>
      </span>
    </span>
  );
}
const sticks: [name: number, x: number, rise: number, turn: number, hop: number][] = [
  [2, 25, 7, -7, 0.5],
  [5, 37, 0, -4, 0.9],
  [3, 50, 4, 1, 0.6],
  [6, 62, -1, 4, 1],
  [1, 75, 6, 8, 0.55],
  [4, 31, -9, -5, 1.1],
  [1, 44, -13, -2, 0.7],
  [6, 56, -11, 2, 1.2],
  [3, 69, -8, 6, 0.8],
];
export function Tube({ word, chosen, children }: { word: ReactNode; chosen?: boolean; children?: ReactNode }) {
  return (
    <span className="sf-tube">
      <Pic name="tube" className="sf-layer" />
      <span className="sf-sticks">
        {sticks.map(([name, x, rise, turn, hop], i) => (
          <Pic key={i} name={`stick${name}`} style={{ '--x': `${x}%`, '--r': `${rise}%`, '--a': `${turn}deg`, '--h': hop, '--w': i % 2 ? -1 : 1 } as CSSProperties} />
        ))}
      </span>
      {chosen && <Pic name="stickGold" className="sf-chosen" />}
      <Pic name="tubeFront" className="sf-layer" />
      <b className="sf-seal">{word}</b>
      {children}
    </span>
  );
}
export function Envelope({ word, open, children }: { word: ReactNode; open?: boolean; children?: ReactNode }) {
  return (
    <span className="sf-env" data-open={open || undefined}>
      <Pic name="lidOpen" className="sf-lidOpen" />
      <Pic name="envBack" className="sf-layer" />
      <i className="sf-shine" />
      {children}
      <Pic name="envFront" className="sf-layer" />
      <Pic name="lidShut" className="sf-layer sf-lidShut" />
      <b className="sf-seal">{word}</b>
    </span>
  );
}
export const Plaque = ({ children, className = '', ...rest }: { children: ReactNode; className?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" className={`sf-plaque ${className}`} {...rest}>
    <Pic name="apricot" />
    <span>{children}</span>
    <i aria-hidden="true" />
  </button>
);
export const Reveal = (props: { w: Words; name: string; from?: number }) => <FestiveReveal className="sf-word" {...props} />;
export const Stars = ({ fortune }: { fortune: Fortune }) => (
  <span className="sf-stars" role="img" aria-label={`${fortune.stars} Trên 5 Đồng Tiền May Mắn`}>
    {Array.from({ length: 5 }, (_, i) => (
      <Pic key={i} name="coin" style={{ '--i': i, opacity: i < fortune.stars ? 1 : 0.22 } as CSSProperties} />
    ))}
  </span>
);
const sources: Sources = { coin: ['coin', 'coinTilt', 'coinEdge', 'coinTilt'], ingot: ['ingot'], petal: ['petal', 'petalCurl', 'petalApricot'], blossom: ['peach', 'apricot'], envelope: ['envelope'] };
const tints = ['#c81e1a', '#f0b43c', '#ffe9b0', '#f58ba0', '#7f9b4a'];
export const Shower = (plan: ShowerPlan & { behind?: boolean }) => <FestiveShower art={art} sources={sources} tints={tints} className="sf-shower" {...plan} />;