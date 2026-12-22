import type { ParticleType } from './types';
const HEART = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const LEAF = 'M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z';
export const HEART_PATH = HEART;
export function Glyph({ type, confetti }: { type: ParticleType; confetti?: 'rect' | 'triangle' }) {
  switch (type) {
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
          <path d={HEART} />
        </svg>
      );
    case 'petal':
      return <>{'\u{1F338}'}</>;
    case 'happiness':
      return <>囍</>;
    case 'confetti':
      return (confetti ?? 'rect') === 'rect' ? (
        <span style={{ display: 'inline-block', width: '0.4em', height: '0.7em', backgroundColor: 'currentColor', borderRadius: '1px' }} />
      ) : (
        <span style={{ display: 'inline-block', width: 0, height: 0, borderLeft: '0.3em solid transparent', borderRight: '0.3em solid transparent', borderBottom: '0.6em solid currentColor' }} />
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
          <path d={LEAF} />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
          <g>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="12" cy="5" rx="2.2" ry="4.5" transform={deg ? `rotate(${deg} 12 12)` : undefined} />
            ))}
          </g>
          <circle cx="12" cy="12" r="1.8" fillOpacity="0.45" />
        </svg>
      );
    default:
      return <>✦</>;
  }
}
