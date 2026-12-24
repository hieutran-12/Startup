'use client';
import { useEffect, useRef, useState } from 'react';
import { Heart, heartPath } from './Art';
import { Burst } from '../journey/Burst';
import { type ScreenProps, useTimers } from '../journey/hooks';
export const goal = 10;
const amount = 6;
const sizes = [74, 62, 82, 66, 78, 60];
const cells = [
  [12, 14],
  [58, 8],
  [34, 38],
  [70, 44],
  [10, 64],
  [50, 72],
];
type Body = { x: number; y: number; speed: number; sway: number; phase: number };
export function Meter({ count }: { count: number }) {
  const top = 29.5 - (29.5 * count) / goal;
  return (
    <svg className="bl-meter" viewBox="-1 -1 34 31.5" aria-hidden="true">
      <clipPath id="blMeter">
        <rect x="-1" y="0" width="34" height="30" style={{ transform: `translateY(${top}px)` }} />
      </clipPath>
      <path d={heartPath} className="bl-meterEmpty" />
      <path d={heartPath} fill="url(#blHeart)" clipPath="url(#blMeter)" />
    </svg>
  );
}
export function HeartGame({ w, still, next }: ScreenProps) {
  const field = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const caughtAt = useRef<number[]>([]);
  const onward = useRef<HTMLButtonElement>(null);
  const [count, setCount] = useState(0);
  const [pops, setPops] = useState<{ ID: number; x: number; y: number }[]>([]);
  const later = useTimers();
  const won = count >= goal;
  // Vòng lặp chỉ sống trong màn này: thắng hoặc rời màn là dừng hẳn
  useEffect(() => {
    const box = field.current;
    const win = box?.ownerDocument.defaultView;
    if (!box || !win || won || still) return;
    if (!bodies.current.length) bodies.current = sizes.map((_, i) => ({ x: (i + 0.5) / amount, y: 0.12 + ((i * 0.37) % 0.8), speed: 0.1 + ((i * 3) % 5) * 0.018, sway: 0.03 + (i % 3) * 0.018, phase: i * 1.7 }));
    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const width = box.clientWidth;
      const height = box.clientHeight;
      bodies.current.forEach((body, i) => {
        const node = nodes.current[i];
        if (!node) return;
        body.y -= body.speed * dt;
        body.phase += dt * 1.3;
        const size = sizes[i];
        if (body.y * height < -size) {
          body.y = 1;
          body.x = 0.08 + Math.random() * 0.84;
        }
        const x = Math.min(width - size, Math.max(0, (body.x + Math.sin(body.phase) * body.sway) * width - size / 2));
        node.style.transform = `translate3d(${x.toFixed(1)}px, ${(body.y * height).toFixed(1)}px, 0) rotate(${(Math.sin(body.phase) * 9).toFixed(1)}deg)`;
      });
      frame = win.requestAnimationFrame(step);
    };
    frame = win.requestAnimationFrame(step);
    return () => win.cancelAnimationFrame(frame);
  }, [won, still]);
  useEffect(() => {
    if (!won) return;
    onward.current?.focus({ preventScroll: true });
    later(next, still ? 2500 : 3400);
  }, [won, still, later, next]);
  const collect = (i: number) => {
    const box = field.current?.getBoundingClientRect();
    const spot = nodes.current[i]?.getBoundingClientRect();
    const now = Date.now();
    if (won || !box || !spot || now - (caughtAt.current[i] ?? 0) < 350) return;
    caughtAt.current[i] = now;
    const ID = now + i;
    setPops((list) => [...list, { ID, x: spot.left - box.left + spot.width / 2, y: spot.top - box.top + spot.height / 2 }]);
    later(() => setPops((list) => list.filter((pop) => pop.ID !== ID)), 800);
    setCount((n) => Math.min(goal, n + 1));
    const body = bodies.current[i];
    if (body) {
      body.y = 1.02 + Math.random() * 0.12;
      body.x = 0.08 + Math.random() * 0.84;
    }
  };
  return (
    <div className="jn-body bl-game" data-done={won || undefined}>
      {won && !still && <Burst kind="confetti" />}
      <h2 className="jn-title jn-small">{won ? w.t('T8') : w.t('T7')}</h2>
      <div className="bl-score" role="status" aria-label={`Đã gom ${count} trên ${goal} trái tim`}>
        <Meter count={count} />
        <b aria-hidden="true">
          {count}
          <small> / {goal}</small>
        </b>
      </div>
      {won ? (
        <button ref={onward} type="button" className="jn-button" onClick={next}>
          {w.t('T20')}
        </button>
      ) : (
        <div ref={field} className="bl-field" data-still={still || undefined}>
          {sizes.map((size, i) => (
            <button
              key={i}
              ref={(node) => {
                nodes.current[i] = node;
              }}
              type="button"
              className="bl-catch"
              aria-label="Gom trái tim"
              style={{ width: size, height: size, ...(still ? { left: `${cells[i][0]}%`, top: `${cells[i][1]}%` } : {}) }}
              onPointerDown={() => collect(i)}
              onClick={() => collect(i)}
            >
              <Heart tone={i % 3 === 1 ? 'lilac' : 'rose'} />
            </button>
          ))}
          {pops.map((pop) => (
            <span key={pop.ID} className="bl-pop" style={{ left: pop.x, top: pop.y }} aria-hidden="true">
              +1
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
