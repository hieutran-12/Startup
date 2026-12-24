'use client';
import { useEffect, useRef, useState } from 'react';
import { Burst } from '../journey/Burst';
import type { ScreenProps } from '../journey/hooks';
import { Dial, Sparkle } from './Sky';
const fill = 2.2;
export const WishOrb = () => (
  <>
    <Dial />
    <svg className="st-ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="47" pathLength="1" />
    </svg>
    <span className="st-light" />
    <Sparkle />
  </>
);
export function Wish({ w, still, next }: ScreenProps) {
  const orb = useRef<HTMLButtonElement>(null);
  const holding = useRef(false);
  const [short, setShort] = useState(false);
  const [done, setDone] = useState(false);
  // Giữ thì đầy dần, buông thì vơi chậm; bấm bằng bàn phím hoặc trình đọc màn hình thì tự đầy
  useEffect(() => {
    const node = orb.current;
    const win = node?.ownerDocument.defaultView;
    if (!node || !win || done) return;
    let level = 0;
    let last = 0;
    let frame = 0;
    const step = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      level = holding.current ? Math.min(1, level + dt / fill) : Math.max(0, level - dt * 0.22);
      node.style.setProperty('--p', level.toFixed(3));
      if (level >= 1) return setDone(true);
      frame = win.requestAnimationFrame(step);
    };
    frame = win.requestAnimationFrame(step);
    return () => win.cancelAnimationFrame(frame);
  }, [done]);
  const release = () => {
    if (!holding.current) return;
    holding.current = false;
    setShort(true);
  };
  if (done)
    return (
      <div className="jn-body st-granted">
        {!still && <Burst kind="meteors" waves={5} />}
        <h2 className="jn-title jn-big">{w.t('T18')}</h2>
        {w.d.recipient && <p className="jn-name">{w.d.recipient}</p>}
        <div className="jn-foot">
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T22')}
          </button>
        </div>
      </div>
    );
  return (
    <div className="jn-body st-wish">
      <h2 className="jn-title jn-small">{w.t('T15')}</h2>
      <button
        ref={orb}
        type="button"
        className="st-orb st-hold"
        aria-label={w.t('T16')}
        onPointerDown={(e) => {
          if (e.button === 0) holding.current = true;
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
        onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => {
          if (e.detail === 0 || still) holding.current = true;
        }}
      >
        <WishOrb />
      </button>
      <p className="jn-lead" aria-live="polite">
        {short ? w.t('T17') : w.t('T16')}
      </p>
    </div>
  );
}
