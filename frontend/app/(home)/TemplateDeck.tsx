import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import styles from './TemplateDeck.module.css';
import Link from 'next/link';
type Template = { key: string; name: string; note: string };
type Spot = { x: number; y: number; depth: number; face: number; turn: number; veil: number; layer: number; opacity: number };
const stepMs = 3200;
const swipePx = 36;
const spots: Spot[] = [
  { x: 0, y: 0, depth: 0, face: 0, turn: 0, veil: 0, layer: 7, opacity: 1 },
  { x: 0.9, y: 0.05, depth: -0.5, face: -26, turn: 3, veil: 0.04, layer: 6, opacity: 1 },
  { x: 1.66, y: -0.05, depth: -0.95, face: -34, turn: -3, veil: 0.12, layer: 5, opacity: 1 },
  { x: 2.4, y: 0.08, depth: -1.3, face: -40, turn: 4, veil: 0.24, layer: 4, opacity: 1 },
  { x: 3.14, y: -0.03, depth: -1.6, face: -44, turn: -4, veil: 0.38, layer: 3, opacity: 1 },
];
const behind: Spot = { x: 3.8, y: 0.05, depth: -1.9, face: -46, turn: 3, veil: 0.6, layer: 2, opacity: 0 };
function placeOf(index: number, active: number, count: number): CSSProperties {
  const ahead = (index - active + count) % count;
  const side = ahead * 2 > count ? ahead - count : ahead;
  const spot = spots[Math.abs(side)] ?? behind;
  const sign = side < 0 ? -1 : 1;
  return { '--x': spot.x * sign, '--y': spot.y, '--depth': spot.depth, '--face': `${spot.face * sign}deg`, '--turn': `${spot.turn * sign}deg`, '--veil': spot.veil, zIndex: spot.layer, opacity: spot.opacity, pointerEvents: spot.opacity ? undefined : 'none' } as CSSProperties;
}
export function TemplateDeck({ templates }: { templates: Template[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const touchX = useRef(0);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const inView = useInView(ref);
  const still = useReducedMotion();
  const count = templates.length;
  const running = inView && !held && !still && count > 1;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setActive((last) => (last + 1) % count), stepMs);
    return () => window.clearInterval(timer);
  }, [running, count]);
  return (
    <div ref={ref} className={styles.deck} data-resting={!inView || undefined}>
      <span className={styles.rings} aria-hidden="true" />
      <ul
        className={styles.stage}
        onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')}
        onPointerLeave={() => setHeld(false)}
        onBlur={() => setHeld(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setHeld(true);
        }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchX.current;
          setHeld(false);
          if (Math.abs(moved) > swipePx) setActive((last) => (last + (moved < 0 ? 1 : -1) + count) % count);
        }}
        onTouchCancel={() => setHeld(false)}
      >
        {templates.map(({ key, name }, index) => (
          <li key={key} className={styles.card} style={placeOf(index, active, count)} data-front={index === active || undefined}>
            <Link
              href={`/templates?template=${key}`}
              style={{ animationDelay: `${index * -1.3}s` }}
              onFocus={(e) => {
                if (!e.currentTarget.matches(':focus-visible')) return;
                setHeld(true);
                setActive(index);
              }}
            >
              <img src={`/templates/previews/${key}.webp?v=3`} alt={`Mẫu Thiệp Cưới ${name}`} loading="lazy" width={390} height={693} draggable={false} />
            </Link>
          </li>
        ))}
      </ul>
      <p className={styles.name} aria-hidden="true">
        <span key={active}>{templates[active]?.name}</span>
      </p>
      <p className={styles.note} aria-hidden="true">
        {templates[active]?.note}
      </p>
    </div>
  );
}