'use client';
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { art } from '../data';
import { useReducedMotion } from '../_ui/hooks';
import { type ParticleHandle, Particles } from './particles';
import type { FxProps } from './types';
import styles from './game.module.css';

const sliceColors = [['#f6c453', '#3a1220'], ['#2747c9', '#fff6e6'], ['#f7efe3', '#3a1220'], ['#e8482f', '#fff6e6'], ['#f58fb4', '#3a1220'], ['#1f7a5c', '#fff6e6']];
export function Wheel({ config, onState }: FxProps) {
  const list = config.prizes.split(',').map((p) => p.trim()).filter(Boolean).slice(0, 8);
  const prizes = list.length > 1 ? list : ['Quà bí mật', 'Thêm một lượt'];
  const slice = 360 / prizes.length;
  const [angle, setAngle] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);
  const current = useRef(0);
  const frame = useRef(0);
  const pointer = useRef<SVGGElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const grab = useRef<{ last: number; time: number; speed: number } | null>(null);
  const bits = useRef<ParticleHandle>(null);
  const reduced = useReducedMotion();
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const set = (value: number) => {
    if (Math.floor(value / slice) !== Math.floor(current.current / slice)) pointer.current?.animate([{ rotate: '-24deg' }, { rotate: '0deg' }], { duration: 140, easing: 'ease-out' });
    current.current = value;
    setAngle(value);
  };
  const settle = () => {
    setSpinning(false);
    const at = (360 - (current.current % 360) + 360) % 360;
    setResult(prizes[Math.floor(at / slice) % prizes.length]);
    onState?.('done');
    bits.current?.burst({ x: 0.5, y: 0.45, count: 130, colors: ['#f6c453', '#e8482f', '#2747c9', '#f58fb4', '#fff6e6'], speed: 560, life: 2.8 });
  };
  const spin = (speed: number) => {
    cancelAnimationFrame(frame.current);
    setResult(null);
    setSpinning(true);
    onState?.('active');
    if (reduced) {
      set(current.current + Math.random() * 360);
      settle();
      return;
    }
    let v = speed;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      v *= Math.pow(0.986, dt * 60);
      v -= Math.sign(v) * 22 * dt;
      set(current.current + v * dt);
      if (Math.abs(v) > 12) frame.current = requestAnimationFrame(step);
      else settle();
    };
    frame.current = requestAnimationFrame(step);
  };
  const degreeAt = (e: PointerEvent) => {
    const box = wheel.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (box.top + box.height / 2), e.clientX - (box.left + box.width / 2)) * 180) / Math.PI;
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (spinning) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    cancelAnimationFrame(frame.current);
    grab.current = { last: degreeAt(e), time: e.timeStamp, speed: 0 };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const g = grab.current;
    if (!g) return;
    const degree = degreeAt(e);
    const delta = ((degree - g.last + 540) % 360) - 180;
    g.speed = (delta / Math.max(8, e.timeStamp - g.time)) * 1000;
    g.last = degree;
    g.time = e.timeStamp;
    set(current.current + delta);
  };
  const up = () => {
    const g = grab.current;
    grab.current = null;
    if (g && Math.abs(g.speed) > 120) spin(Math.max(-1400, Math.min(1400, g.speed * 1.4)));
  };
  return (
    <div className={styles.fair} data-spinning={spinning || undefined}>
      <p className={styles.fairTitle}>Vòng quay đòi quà</p>
      <div ref={wheel} className={styles.wheel} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <span className={styles.bulbs} aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} style={{ '--i': i } as CSSProperties} />
          ))}
        </span>
        <svg viewBox="-110 -110 220 220" role="img" aria-label={`Bánh xe gồm: ${prizes.join(', ')}`}>
          <g transform={`rotate(${angle})`}>
            {prizes.map((prize, i) => {
              const a = ((i * slice - 90) * Math.PI) / 180;
              const b = (((i + 1) * slice - 90) * Math.PI) / 180;
              const [fill, ink] = sliceColors[i % sliceColors.length];
              const words = prize.split(' ');
              const half = Math.ceil(words.length / 2);
              const lines = prize.length > 10 ? [words.slice(0, half).join(' '), words.slice(half).join(' ')].filter(Boolean) : [prize];
              return (
                <g key={`${prize}${i}`}>
                  <path d={`M0 0L${100 * Math.cos(a)} ${100 * Math.sin(a)}A100 100 0 ${slice > 180 ? 1 : 0} 1 ${100 * Math.cos(b)} ${100 * Math.sin(b)}Z`} fill={fill} />
                  <g transform={`rotate(${i * slice + slice / 2 - 90})`} fill={ink}>
                    {lines.map((line, n) => (
                      <text key={line} x={93} y={(n - (lines.length - 1) / 2) * 10 + 3} textAnchor="end">{line}</text>
                    ))}
                  </g>
                </g>
              );
            })}
          </g>
          <circle r="17" fill="#3a1220" stroke="#f6c453" strokeWidth="4" />
          <g ref={pointer} className={styles.pointer}>
            <path d="M-11-108h22L0-84z" fill="#fff6e6" stroke="#3a1220" strokeWidth="3" />
          </g>
        </svg>
      </div>
      <div className={styles.outcome} aria-live="polite">
        {result ? (
          <>
            <span>Bạn trúng</span>
            <strong>{result}</strong>
          </>
        ) : (
          <span>{spinning ? 'Đang quay…' : 'Vẩy bánh xe hoặc bấm nút'}</span>
        )}
      </div>
      <button type="button" className={styles.spin} onClick={() => spin(820 + Math.random() * 520)} disabled={spinning}>
        {result ? 'Quay lại' : 'Quay'}
      </button>
      <Particles ref={bits} />
    </div>
  );
}

type Drop = { x: number; y: number; v: number; kind: number; turn: number };
export function Catch({ config, onState }: FxProps) {
  const goal = Math.max(3, Math.min(30, Number(config.goal) || 10));
  const [phase, setPhase] = useState<'ready' | 'playing' | 'won' | 'lost'>('ready');
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(20);
  const canvas = useRef<HTMLCanvasElement>(null);
  const basket = useRef(0.5);
  const bits = useRef<ParticleHandle>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (phase !== 'playing') return;
    const el = canvas.current;
    const c = el?.getContext('2d');
    if (!el || !c) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    el.width = el.clientWidth * ratio;
    el.height = el.clientHeight * ratio;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    const images = ['giftButter', 'giftCoral', 'star', 'bunny'].map((name) => Object.assign(new Image(), { src: art(name) }));
    let drops: Drop[] = [];
    let caught = 0;
    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    let spawn = 0.2;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      spawn -= dt;
      const W = el.clientWidth;
      const H = el.clientHeight;
      const size = Math.min(58, W * 0.14);
      if (spawn <= 0) {
        spawn = reduced ? 0.9 : 0.52;
        drops.push({ x: 0.1 + Math.random() * 0.8, y: -size, v: H * (reduced ? 0.22 : 0.34 + Math.random() * 0.18), kind: Math.floor(Math.random() * 3), turn: Math.random() - 0.5 });
      }
      const bw = size * 1.7;
      const bh = bw * 1.5;
      const bx = basket.current * W;
      const by = H - bh - 8;
      c.clearRect(0, 0, W, H);
      drops = drops.filter((d) => {
        d.y += d.v * dt;
        if (Math.abs(d.x * W - bx) < bw * 0.62 && d.y + size > by + bh * 0.25 && d.y < by + bh * 0.6) {
          caught++;
          setScore(caught);
          bits.current?.burst({ x: (d.x * W) / W, y: by / H + 0.05, count: 12, colors: ['#fff3d6', '#f6c453', '#ff8fa3'], shape: 'star', speed: 220, size: 12, life: 0.8 });
          return false;
        }
        c.save();
        c.translate(d.x * W, d.y + size / 2);
        c.rotate(d.turn * elapsed);
        c.drawImage(images[d.kind], -size / 2, -size / 2, size, size);
        c.restore();
        return d.y < H;
      });
      c.drawImage(images[3], bx - bw / 2, by, bw, bh);
      const remain = Math.max(0, Math.ceil(20 - elapsed));
      setLeft(remain);
      if (caught >= goal) {
        setPhase('won');
        onState?.('done');
        bits.current?.burst({ x: 0.5, y: 0.4, count: 140, colors: ['#f6c453', '#e8482f', '#2747c9', '#f58fb4'], speed: 540, life: 2.8 });
        return;
      }
      if (remain <= 0) {
        setPhase('lost');
        return;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [phase, goal, reduced, onState]);
  const steer = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    basket.current = Math.max(0.1, Math.min(0.9, (e.clientX - box.left) / box.width));
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    basket.current = Math.max(0.1, Math.min(0.9, basket.current + (e.key === 'ArrowLeft' ? -0.08 : 0.08)));
  };
  const start = () => {
    setScore(0);
    setLeft(20);
    basket.current = 0.5;
    setPhase('playing');
    onState?.('active');
  };
  return (
    <div className={styles.rain} onPointerDown={steer} onPointerMove={steer} onKeyDown={keys} tabIndex={phase === 'playing' ? 0 : -1}>
      <canvas ref={canvas} className={styles.field} aria-label="Trò hứng quà" />
      {phase === 'playing' && (
        <div className={styles.hud}>
          <span><b>{score}</b>/{goal} quà</span>
          <span><b>{left}</b> giây</span>
        </div>
      )}
      {phase !== 'playing' && (
        <div className={styles.card}>
          <img src={art('bunny')} alt="" draggable={false} />
          <p>{phase === 'won' ? config.reward : phase === 'lost' ? `Mới được ${score} quà, thử lại nha` : 'Mưa quà cho Mochi'}</p>
          <span>{phase === 'ready' ? `Kéo sang trái phải, hứng đủ ${goal} quà trong 20 giây` : phase === 'won' ? `Bạn hứng được ${score} quà` : 'Gần đủ rồi đó'}</span>
          <button type="button" onClick={start}>{phase === 'ready' ? 'Bắt đầu' : 'Chơi lại'}</button>
        </div>
      )}
      <Particles ref={bits} />
    </div>
  );
}

const skies = [['#ff7b9c', '#ffd0dc'], ['#ffd166', '#fff3c4'], ['#7ee0c3', '#d9fff4'], ['#9db4ff', '#e6ecff'], ['#ff9f6b', '#ffe0c9']];
const heartPoints = Array.from({ length: 48 }, (_, i): [number, number] => {
  const t = (i / 48) * Math.PI * 2;
  return [Math.pow(Math.sin(t), 3), -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16];
});
export function Fireworks({ config, onState }: FxProps) {
  const [shots, setShots] = useState(0);
  const [rockets, setRockets] = useState<{ id: number; x: number; y: number }[]>([]);
  const count = useRef(0);
  const timers = useRef<number[]>([]);
  const bits = useRef<ParticleHandle>(null);
  const reduced = useReducedMotion();
  const finale = shots >= 5;
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const explode = (x: number, y: number, n: number) => {
    const colors = skies[n % skies.length];
    const kind = n % 3;
    bits.current?.burst({ x, y, count: kind === 1 ? 48 : 90, colors, shape: 'spark', speed: kind === 1 ? 190 : 250, gravity: 90, size: 9, life: 1.5, ring: kind === 2, points: kind === 1 ? heartPoints : undefined });
    bits.current?.burst({ x, y, count: 24, colors: ['#fff'], shape: 'star', speed: 120, gravity: 60, size: 9, life: 1.1 });
  };
  const launch = (x: number, y: number) => {
    const id = ++count.current;
    setRockets((list) => [...list, { id, x, y }]);
    timers.current.push(
      window.setTimeout(
        () => {
          setRockets((list) => list.filter((r) => r.id !== id));
          explode(x, y, id);
        },
        reduced ? 0 : 620,
      ),
    );
  };
  const shoot = (x: number, y: number) => {
    launch(x, y);
    const next = shots + 1;
    setShots(next);
    onState?.(next >= 5 ? 'done' : 'active');
    if (next !== 5) return;
    for (let i = 0; i < 9; i++) timers.current.push(window.setTimeout(() => launch(0.14 + ((i * 0.37) % 0.74), 0.14 + ((i * 0.23) % 0.34)), 500 + i * 330));
  };
  return (
    <div className={styles.night}>
      <button
        type="button"
        className={styles.sky}
        aria-label="Chạm lên trời để bắn pháo hoa"
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          if (e.detail === 0) shoot(0.2 + Math.random() * 0.6, 0.18 + Math.random() * 0.3);
          else shoot((e.clientX - box.left) / box.width, Math.min(0.62, (e.clientY - box.top) / box.height));
        }}
      />
      {rockets.map((r) => (
        <span key={r.id} className={styles.rocket} style={{ left: `${r.x * 100}%`, '--to': `${r.y * 100}cqh` } as CSSProperties} />
      ))}
      <svg className={styles.town} viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V58h22V42h18v16h16V30l14-10 14 10v34h20V48h26v-8h8v8h14v18h22V26h20v40h18V52h24V38l16-12 16 12v26h20V46h22v14h18V34h24v30h14v26z" />
      </svg>
      <p className={styles.skyText} data-show={finale || undefined} aria-live="polite">
        {finale ? (
          <>
            <span>Chúc mừng sinh nhật</span>
            <strong>{config.name}</strong>
          </>
        ) : (
          <span>{shots ? `Còn ${5 - shots} phát nữa đến đại tiệc` : 'Chạm lên bầu trời'}</span>
        )}
      </p>
      {finale && <button type="button" className={styles.againSky} onClick={() => { setShots(0); onState?.('start'); }}>Bắn lại</button>}
      <Particles ref={bits} />
    </div>
  );
}
