'use client';
import { useEffect, useRef } from 'react';
type Kind = 'confetti' | 'paper' | 'hearts' | 'fireworks' | 'meteors';
type Bit = { x: number; y: number; vx: number; vy: number; size: number; spin: number; angle: number; age: number; life: number; color: string; shape: 'paper' | 'heart' | 'spark' | 'meteor' };
const heart = 'M0 5.6C-4.4 2.2-7.5-.5-7.5-3.8c0-2.3 1.7-4 3.9-4 1.5 0 2.8.7 3.6 2 .8-1.3 2.1-2 3.6-2 2.2 0 3.9 1.7 3.9 4C7.5-.5 4.4 2.2 0 5.6z';
const between = (low: number, high: number) => low + Math.random() * (high - low);
function launch(kind: Kind, wave: number, width: number, height: number, colors: string[]): Bit[] {
  const pick = () => colors[Math.floor(Math.random() * colors.length)];
  if (kind === 'fireworks') {
    const x = width * [0.26, 0.74, 0.5][wave % 3];
    const y = height * [0.2, 0.15, 0.26][wave % 3];
    const color = pick();
    return Array.from({ length: 34 }, (_, i) => {
      const angle = (i / 34) * Math.PI * 2;
      const speed = between(55, 120);
      return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: between(1.2, 2.4), spin: 0, angle: 0, age: 0, life: between(1.1, 1.8), color, shape: 'spark' };
    });
  }
  if (kind === 'meteors') {
    return Array.from({ length: 9 }, (_, i) => {
      const speed = between(420, 760);
      return { x: width * between(0.15, 1.35), y: height * between(-0.3, 0.25), vx: -speed * 0.72, vy: speed * 0.62, size: between(1.1, 2.3), spin: 0, angle: 0, age: -i * 0.22, life: between(0.9, 1.5), color: pick(), shape: 'meteor' };
    });
  }
  const hearts = kind === 'hearts';
  const center = kind === 'paper';
  return Array.from({ length: hearts ? 30 : 90 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const angle = hearts || center ? between(-Math.PI * 0.85, -Math.PI * 0.15) : -Math.PI / 2 + side * between(0.1, 0.7);
    const speed = hearts ? between(140, 380) : between(320, 720) * Math.min(1, height / 760);
    const spread = hearts ? 1 : Math.max(1, width / 640);
    return {
      x: hearts || center ? width / 2 : width * (side > 0 ? 0.06 : 0.94),
      y: height * (hearts || center ? 0.55 : 0.72),
      vx: Math.cos(angle) * speed * spread,
      vy: Math.sin(angle) * speed,
      size: hearts ? between(0.7, 1.7) : between(5, 9),
      spin: between(-5, 5),
      angle: between(0, 6),
      age: 0,
      life: between(hearts ? 1.3 : 2.4, hearts ? 2.2 : 4),
      color: pick(),
      shape: hearts || (kind === 'confetti' && i % 6 === 0) ? 'heart' : 'paper',
    };
  });
}
// Vẽ trên một canvas duy nhất; tự dừng khi hết hạt hoặc khi rời màn
export function Burst({ kind, waves = 1 }: { kind: Kind; waves?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const win = canvas?.ownerDocument.defaultView;
    const pen = canvas?.getContext('2d');
    if (!canvas || !win || !pen) return;
    const palette = win.getComputedStyle(canvas);
    const colors = ['--accent', '--accent2', '--lilac', '--gold', '--petal'].map((name) => palette.getPropertyValue(name).trim()).filter(Boolean);
    const shape = new Path2D(heart);
    let width = 0;
    let height = 0;
    const resize = () => {
      const ratio = Math.min(2, win.devicePixelRatio || 1);
      width = win.innerWidth;
      height = win.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    win.addEventListener('resize', resize);
    let bits = launch(kind, 0, width, height, colors);
    let wave = 1;
    let clock = 0;
    let last = 0;
    let frame = 0;
    const spark = kind === 'fireworks';
    const draw = (now: number) => {
      const dt = last ? Math.min(0.04, (now - last) / 1000) : 0.016;
      last = now;
      clock += dt;
      if (wave < waves && clock > wave * 1.1) bits = bits.concat(launch(kind, wave++, width, height, colors));
      pen.clearRect(0, 0, width, height);
      bits = bits.filter((bit) => (bit.age += dt) < bit.life && bit.y < height + 30);
      for (const bit of bits) {
        if (bit.shape === 'meteor') {
          if (bit.age < 0) continue;
          bit.x += bit.vx * dt;
          bit.y += bit.vy * dt;
          const tail = { x: bit.x - bit.vx * 0.2, y: bit.y - bit.vy * 0.2 };
          const glow = pen.createLinearGradient(bit.x, bit.y, tail.x, tail.y);
          glow.addColorStop(0, bit.color);
          glow.addColorStop(1, 'rgba(255,255,255,0)');
          pen.globalAlpha = Math.sin((Math.PI * bit.age) / bit.life);
          pen.strokeStyle = glow;
          pen.lineWidth = bit.size;
          pen.lineCap = 'round';
          pen.beginPath();
          pen.moveTo(bit.x, bit.y);
          pen.lineTo(tail.x, tail.y);
          pen.stroke();
          continue;
        }
        const drag = Math.exp(-dt * (spark ? 1.7 : 1.5));
        bit.vx *= drag;
        bit.vy = bit.vy * drag + (spark ? 34 : 300) * dt;
        bit.x += bit.vx * dt;
        bit.y += bit.vy * dt;
        bit.angle += bit.spin * dt;
        pen.globalAlpha = Math.min(1, (1 - bit.age / bit.life) * 2) * (spark ? 0.85 : 1);
        pen.fillStyle = bit.color;
        pen.save();
        pen.translate(bit.x, bit.y);
        pen.rotate(bit.shape === 'heart' ? Math.sin(bit.angle) * 0.5 : bit.angle);
        if (bit.shape === 'spark') {
          pen.beginPath();
          pen.arc(0, 0, bit.size, 0, 7);
          pen.fill();
        } else if (bit.shape === 'heart') {
          pen.scale(bit.size > 4 ? 0.8 : bit.size, bit.size > 4 ? 0.8 : bit.size);
          pen.fill(shape);
        } else {
          pen.scale(1, Math.cos(bit.angle * 2));
          pen.fillRect(-bit.size / 2, -bit.size / 3.4, bit.size, bit.size / 1.7);
        }
        pen.restore();
      }
      if (bits.length || wave < waves) frame = win.requestAnimationFrame(draw);
      else pen.clearRect(0, 0, width, height);
    };
    frame = win.requestAnimationFrame(draw);
    return () => {
      win.cancelAnimationFrame(frame);
      win.removeEventListener('resize', resize);
    };
  }, [kind, waves]);
  return <canvas ref={ref} className="jn-burst" aria-hidden="true" />;
}
