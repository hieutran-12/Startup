'use client';
import { type CSSProperties, type PointerEvent, type UIEvent, useRef, useState } from 'react';
import { memories } from '../data';
import type { FxProps } from './types';
import styles from './memory.module.css';

const tilts = [-4, 3, -2, 5, -5, 2];
export function Polaroid({ config, onState }: FxProps) {
  const [order, setOrder] = useState(() => memories.map((_, i) => i));
  const [seen, setSeen] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [leaving, setLeaving] = useState(0);
  const origin = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const done = seen >= memories.length;
  const next = (direction: number) => {
    if (leaving) return;
    setLeaving(direction);
    onState?.('active');
    window.setTimeout(() => {
      setOrder(([first, ...rest]) => [...rest, first]);
      setLeaving(0);
      setDrag(null);
      setFlipped(false);
      setSeen(seen + 1);
      if (seen + 1 >= memories.length) onState?.('done');
    }, 280);
  };
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    origin.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const o = origin.current;
    if (!o) return;
    const x = e.clientX - o.x;
    const y = e.clientY - o.y;
    if (Math.hypot(x, y) > 8) o.moved = true;
    if (o.moved) setDrag({ x, y });
  };
  const up = () => {
    const o = origin.current;
    origin.current = null;
    if (!o) return;
    if (!o.moved) setFlipped((f) => !f);
    else if (drag && Math.abs(drag.x) > 70) next(Math.sign(drag.x));
    else setDrag(null);
  };
  return (
    <div className={styles.table} data-done={done || undefined}>
      <p className={styles.albumTitle}>{config.title}</p>
      {done ? (
        <ul className={styles.spread}>
          {memories.map((m, i) => (
            <li key={m.src} style={{ '--tilt': `${tilts[i]}deg`, animationDelay: `${i * 0.09}s` } as CSSProperties}>
              <img src={m.src} alt={m.caption} />
              <span>{m.year}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.stack}>
          {order.slice(0, 4).reverse().map((index) => {
            const m = memories[index];
            const top = index === order[0];
            const x = top ? (leaving ? leaving * 520 : (drag?.x ?? 0)) : 0;
            return (
              <button
                key={m.src}
                type="button"
                className={styles.polaroid}
                data-top={top || undefined}
                data-flipped={(top && flipped) || undefined}
                data-dragging={(top && !!drag && !leaving) || undefined}
                tabIndex={top ? 0 : -1}
                aria-hidden={!top}
                aria-label={flipped ? `Mặt sau: ${m.caption}` : `Ảnh ${m.year}, chạm để lật`}
                style={{ transform: `translate(${x}px, ${top ? (drag?.y ?? 0) * 0.3 : 0}px) rotate(${top ? x * 0.06 + tilts[index] * 0.3 : tilts[index]}deg)` }}
                onPointerDown={top ? down : undefined}
                onPointerMove={top ? move : undefined}
                onPointerUp={top ? up : undefined}
                onPointerCancel={top ? up : undefined}
                onClick={(e) => top && e.detail === 0 && setFlipped((f) => !f)}
              >
                <span className={styles.flipper}>
                  <span className={styles.front}>
                    <img src={m.src} alt="" draggable={false} />
                    <span>{m.year}</span>
                  </span>
                  <span className={styles.rear}>
                    <span>{m.caption}</span>
                    <b>{m.year}</b>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
      <div className={styles.albumBar}>
        {done ? (
          <button type="button" onClick={() => { setSeen(0); setOrder(memories.map((_, i) => i)); onState?.('start'); }}>Gom lại xấp ảnh</button>
        ) : (
          <>
            <span aria-live="polite">{(seen % memories.length) + 1} / {memories.length}</span>
            <button type="button" onClick={() => next(1)}>Tấm kế tiếp</button>
          </>
        )}
      </div>
    </div>
  );
}

export function Timeline({ config, onState }: FxProps) {
  const [lit, setLit] = useState(1);
  const track = useRef<HTMLDivElement>(null);
  const total = memories.length + 1;
  const scroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const next = Math.min(total, Math.round(el.scrollLeft / (el.scrollWidth / total)) + 1);
    if (next === lit) return;
    setLit(next);
    onState?.(next >= total ? 'done' : next > 1 ? 'active' : 'start');
  };
  const go = (step: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: (lit - 1 + step) * (el.scrollWidth / total), behavior: 'smooth' });
  };
  return (
    <div className={styles.timeline} data-done={lit >= total || undefined} style={{ '--lit': (lit - 1) / (total - 1) } as CSSProperties}>
      <div ref={track} className={styles.track} onScroll={scroll} tabIndex={0} aria-label="Dòng kỷ niệm, vuốt ngang">
        {memories.map((m, i) => (
          <article key={m.src} className={styles.stop} data-lit={i < lit || undefined}>
            <i aria-hidden="true" />
            <figure>
              <img src={m.src} alt="" draggable={false} />
              <figcaption>{m.caption}</figcaption>
            </figure>
            <b>{m.year}</b>
          </article>
        ))}
        <article className={`${styles.stop} ${styles.end}`} data-lit={lit >= total || undefined}>
          <i aria-hidden="true" />
          <p>{config.ending}</p>
          <b>2027</b>
        </article>
      </div>
      <div className={styles.walk}>
        <button type="button" onClick={() => go(-1)} disabled={lit <= 1} aria-label="Năm trước">‹</button>
        <span aria-live="polite">{lit} / {total} bóng đèn</span>
        <button type="button" onClick={() => go(1)} disabled={lit >= total} aria-label="Năm sau">›</button>
      </div>
    </div>
  );
}
