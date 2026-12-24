'use client';
import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Flowers } from './Art';
import { Burst } from '../journey/Burst';
import { type ScreenProps, useTimers } from '../journey/hooks';
type Spot = { x: number; y: number };
const gap = 14;
export function Question({ w, still, next }: ScreenProps) {
  const arena = useRef<HTMLDivElement>(null);
  const yes = useRef<HTMLButtonElement>(null);
  const no = useRef<HTMLButtonElement>(null);
  const spot = useRef<Spot | null>(null);
  const dodgedAt = useRef(0);
  const [tries, setTries] = useState(0);
  const [done, setDone] = useState(false);
  const later = useTimers();
  const teases = w.t('T6').split('\n').map((line) => line.trim()).filter(Boolean);
  const place = useCallback((to: Spot) => {
    spot.current = to;
    if (no.current) {
      no.current.style.transform = `translate(${Math.round(to.x)}px, ${Math.round(to.y)}px)`;
      no.current.style.visibility = 'visible';
    }
  }, []);
  // Chỉ chọn chỗ nằm trọn trong khung và không chạm nút "Có yêu"
  const measure = useCallback(() => {
    if (!arena.current || !yes.current || !no.current) return null;
    const width = arena.current.clientWidth;
    // Phần khung đang thật sự nhìn thấy, phòng khi câu hỏi dài đẩy khung xuống dưới mép màn hình
    const seen = (arena.current.ownerDocument.defaultView?.innerHeight ?? 0) - arena.current.getBoundingClientRect().top - 8;
    const whole = arena.current.clientHeight;
    const height = seen > no.current.offsetHeight ? Math.min(whole, seen) : whole;
    const size = { x: no.current.offsetWidth, y: no.current.offsetHeight };
    const half = { x: (yes.current.offsetWidth * 1.2) / 2 + gap, y: (yes.current.offsetHeight * 1.2) / 2 + gap };
    const center = { x: yes.current.offsetLeft + yes.current.offsetWidth / 2, y: yes.current.offsetTop + yes.current.offsetHeight / 2 };
    const free = ({ x, y }: Spot) => x + size.x < center.x - half.x || x > center.x + half.x || y + size.y < center.y - half.y || y > center.y + half.y;
    return { max: { x: Math.max(0, width - size.x), y: Math.max(0, height - size.y) }, size, free, home: { x: Math.max(0, (width - size.x) / 2), y: Math.min(Math.max(0, whole - size.y), center.y + half.y + 6) } };
  }, []);
  useEffect(() => {
    const box = arena.current;
    const Observer = box?.ownerDocument.defaultView?.ResizeObserver;
    if (!box || !Observer) return;
    const settle = () => {
      const room = measure();
      if (!room) return;
      const old = spot.current;
      const kept = old && { x: Math.min(old.x, room.max.x), y: Math.min(old.y, room.max.y) };
      place(kept && room.free(kept) ? kept : room.home);
    };
    settle();
    const observer = new Observer(settle);
    observer.observe(box);
    if (no.current) observer.observe(no.current);
    if (yes.current) observer.observe(yes.current);
    return () => observer.disconnect();
  }, [measure, place]);
  const dodge = (pointer: Spot | null) => {
    const now = Date.now();
    if (done || now - dodgedAt.current < 260) return;
    const room = measure();
    if (!room) return;
    dodgedAt.current = now;
    const from = spot.current ?? room.home;
    const away = (to: Spot, point: Spot) => Math.hypot(to.x + room.size.x / 2 - point.x, to.y + room.size.y / 2 - point.y);
    const here = { x: from.x + room.size.x / 2, y: from.y + room.size.y / 2 };
    let best: Spot | null = null;
    let score = -1;
    for (let i = 0; i < 60; i++) {
      const to = { x: Math.random() * room.max.x, y: Math.random() * room.max.y };
      if (!room.free(to)) continue;
      const reach = Math.min(away(to, pointer ?? here), away(to, here));
      if (reach > score) {
        best = to;
        score = reach;
      }
      if (score > 130) break;
    }
    place(best ?? room.home);
    setTries((n) => n + 1);
  };
  const locate = (e: PointerEvent) => {
    const box = arena.current?.getBoundingClientRect();
    return box ? { x: e.clientX - box.left, y: e.clientY - box.top } : null;
  };
  const near = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !no.current) return;
    const box = no.current.getBoundingClientRect();
    const dx = Math.max(box.left - e.clientX, 0, e.clientX - box.right);
    const dy = Math.max(box.top - e.clientY, 0, e.clientY - box.bottom);
    if (Math.hypot(dx, dy) < 26) dodge(locate(e));
  };
  const accept = () => {
    if (done) return;
    setDone(true);
    later(next, still ? 500 : 1500);
  };
  return (
    <div className="jn-body bl-ask" data-done={done || undefined}>
      {done && !still && <Burst kind="hearts" />}
      <Flowers name="leaves" className="bl-leaves bl-leavesStart" />
      <Flowers name="bloom" className="bl-bloom" />
      <h2 className="jn-title">{w.t('T3')}</h2>
      <p className="bl-tease" aria-live="polite">
        {tries > 0 && !done && teases.length > 0 && <span key={tries}>{teases[(tries - 1) % teases.length]}</span>}
      </p>
      <div ref={arena} className="bl-arena" onPointerMove={near}>
        <button ref={yes} type="button" className="jn-button bl-yes" style={{ scale: String(1 + Math.min(tries, 5) * 0.04) }} onClick={accept}>
          {w.t('T4')}
        </button>
        <button
          ref={no}
          type="button"
          className="jn-button jn-ghost bl-no"
          onPointerDown={(e) => {
            e.preventDefault();
            dodge(locate(e));
          }}
          onClick={() => dodge(null)}
        >
          {w.t('T5')}
        </button>
      </div>
    </div>
  );
}
