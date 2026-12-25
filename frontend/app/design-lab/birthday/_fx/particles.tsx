'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useReducedMotion } from '../_ui/hooks';
import styles from './fx.module.css';
export type Shape = 'paper' | 'heart' | 'star' | 'spark' | 'smoke' | 'flake';
type Bit = { x: number; y: number; vx: number; vy: number; g: number; drag: number; size: number; color: string; shape: Shape; life: number; age: number; spin: number; turn: number };
export type Burst = { x: number; y: number; count: number; colors: string[]; shape?: Shape; speed?: number; gravity?: number; size?: number; life?: number; angle?: number; spread?: number; ring?: boolean; points?: [number, number][] };
export type ParticleHandle = { burst: (b: Burst) => void; clear: () => void };
function heartPath(c: CanvasRenderingContext2D, s: number) {
  c.beginPath();
  c.moveTo(0, s * 0.45);
  c.bezierCurveTo(-s, -s * 0.15, -s * 0.5, -s * 0.85, 0, -s * 0.35);
  c.bezierCurveTo(s * 0.5, -s * 0.85, s, -s * 0.15, 0, s * 0.45);
  c.fill();
}
function draw(c: CanvasRenderingContext2D, b: Bit) {
  const fade = Math.min(1, (b.life - b.age) / (b.life * 0.35));
  c.save();
  c.globalAlpha = Math.max(0, fade);
  c.translate(b.x, b.y);
  c.rotate(b.turn);
  c.fillStyle = b.color;
  c.strokeStyle = b.color;
  if (b.shape === 'paper') c.fillRect(-b.size / 2, -b.size / 4, b.size, (b.size / 2) * Math.abs(Math.cos(b.age * 7)) + 1);
  else if (b.shape === 'heart') heartPath(c, b.size);
  else if (b.shape === 'spark') {
    c.rotate(-b.turn);
    c.lineWidth = b.size / 4;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-b.vx * 0.045, -b.vy * 0.045);
    c.stroke();
  } else if (b.shape === 'smoke') {
    c.globalAlpha = Math.max(0, fade) * 0.18;
    c.beginPath();
    c.arc(0, 0, b.size * (1 + b.age * 1.6), 0, Math.PI * 2);
    c.fill();
  } else if (b.shape === 'star') {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? b.size * 0.2 : b.size * 0.55;
      c.lineTo(Math.cos((i * Math.PI) / 5) * r, Math.sin((i * Math.PI) / 5) * r);
    }
    c.fill();
  } else {
    c.beginPath();
    c.arc(0, 0, b.size / 2, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
// Lớp hạt dùng chung cho hoa giấy, tim, pháo hoa, khói nến
export const Particles = forwardRef<ParticleHandle, { className?: string }>(function Particles({ className }, handle) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bits = useRef<Bit[]>([]);
  const frame = useRef(0);
  const reduced = useReducedMotion();
  const tick = useRef<(() => void) | null>(null);
  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext('2d');
    if (!el || !c) return;
    const size = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    size();
    const sizer = new ResizeObserver(size);
    sizer.observe(el);
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0.016);
      last = now;
      c.clearRect(0, 0, el.clientWidth, el.clientHeight);
      bits.current = bits.current.filter((b) => {
        b.age += dt;
        if (b.age >= b.life) return false;
        const slow = Math.pow(b.drag, dt * 60);
        b.vx *= slow;
        b.vy = b.vy * slow + b.g * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.turn += b.spin * dt;
        draw(c, b);
        return true;
      });
      frame.current = bits.current.length ? requestAnimationFrame(step) : 0;
      if (!frame.current) last = 0;
    };
    tick.current = () => {
      if (!frame.current) frame.current = requestAnimationFrame(step);
    };
    return () => {
      sizer.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      tick.current = null;
    };
  }, []);
  useImperativeHandle(
    handle,
    () => ({
      clear: () => {
        bits.current = [];
        const el = canvas.current;
        el?.getContext('2d')?.clearRect(0, 0, el.width, el.height);
      },
      burst: ({ x, y, count, colors, shape = 'paper', speed = 360, gravity = 420, size = 10, life = 2.2, angle = -Math.PI / 2, spread = Math.PI * 2, ring = false, points }) => {
        const el = canvas.current;
        if (!el) return;
        const n = reduced ? Math.ceil(count / 6) : count;
        const px = x * el.clientWidth;
        const py = y * el.clientHeight;
        for (let i = 0; i < n; i++) {
          const a = ring || points ? (i / n) * Math.PI * 2 : angle + (Math.random() - 0.5) * spread;
          const v = ring || points ? speed : speed * (0.25 + Math.random() * 0.75);
          const point = points?.[i % points.length];
          bits.current.push({ x: px, y: py, vx: point ? point[0] * speed : Math.cos(a) * v, vy: point ? point[1] * speed : Math.sin(a) * v, g: gravity, drag: 0.975, size: size * (0.6 + Math.random() * 0.8), color: colors[i % colors.length], shape, life: life * (0.7 + Math.random() * 0.5), age: 0, spin: (Math.random() - 0.5) * 10, turn: shape === 'heart' || shape === 'star' ? (Math.random() - 0.5) * 0.8 : Math.random() * 6 });
        }
        tick.current?.();
      },
    }),
    [reduced],
  );
  return <canvas ref={canvas} className={`${styles.particles} ${className ?? ''}`} aria-hidden="true" />;
});
