'use client';
import { useRef } from 'react';
import { usePaint } from '../party/kit';
import { asset } from './dust';

// Tấm ảnh tim 3D: 16 góc quay phủ nửa vòng, nửa vòng còn lại trùng vì tim đối xứng
const frames = 16;
const cell = 288;
type Sheet = { big: HTMLCanvasElement; small: HTMLCanvasElement; cell: number };
type Sprites = { solid: Sheet | null; glass: Sheet | null };
const satellites = [[-0.5, -0.3, -0.35], [0.5, -0.36, 0.3], [-0.42, 0.42, -0.5], [0.46, 0.36, 0.45]];
type Frame = { w: number; h: number; t: number; dt: number };
// Dựng sẵn hai cỡ ảnh; tim thủy tinh được gộp luôn chùm tim con để mỗi tim chỉ tốn một lần vẽ
function sheetOf(doc: Document, image: HTMLImageElement, cluster: boolean): Sheet {
  const make = (size: number) => {
    const sheet = doc.createElement('canvas');
    sheet.width = sheet.height = size * 4;
    const pen = sheet.getContext('2d')!;
    for (let frame = 0; frame < frames; frame++) {
      const from: [number, number, number, number] = [(frame % 4) * cell, Math.floor(frame / 4) * cell, cell, cell];
      const cx = ((frame % 4) + 0.5) * size;
      const cy = (Math.floor(frame / 4) + 0.5) * size;
      if (!cluster) {
        pen.drawImage(image, ...from, cx - size / 2, cy - size / 2, size, size);
        continue;
      }
      const main = size * room;
      pen.drawImage(image, ...from, cx - main / 2, cy - main / 2, main, main);
      const wide = 0.35 + 0.65 * Math.abs(Math.cos((frame / frames) * Math.PI));
      for (const [dx, dy, tilt] of satellites) {
        pen.save();
        pen.translate(cx + dx * main * wide * 1.25, cy + dy * main * 1.2);
        pen.rotate(tilt);
        pen.drawImage(image, ...from, -main * 0.18, -main * 0.18, main * 0.36, main * 0.36);
        pen.restore();
      }
    }
    return sheet;
  };
  return { big: make(cell), small: make(cell / 3), cell };
}
// Phần ô mà trái tim chính chiếm, chừa chỗ cho tim con xung quanh
const room = 0.6;
function loadSprites(win: Window & typeof globalThis, onLoad: () => void): Sprites {
  const art: Sprites = { solid: null, glass: null };
  const load = (name: string, kind: keyof Sprites) => {
    const image = new win.Image();
    image.onload = () => {
      art[kind] = sheetOf(win.document, image, kind === 'glass');
      onLoad();
    };
    image.src = asset(name);
  };
  load('hearts', 'solid');
  load('hearts-glass', 'glass');
  return art;
}
function drawHeart(pen: CanvasRenderingContext2D, sheet: Sheet, x: number, y: number, size: number, yaw: number, alpha: number, roll = 0, squash = 1) {
  if (alpha <= 0.01 || size < 2) return;
  const small = size < 80;
  const image = small ? sheet.small : sheet.big;
  const from = small ? sheet.cell / 3 : sheet.cell;
  const turn = ((yaw / Math.PI) * frames + frames * 8) % frames;
  const first = Math.floor(turn);
  const part = turn - first;
  const put = (frame: number, strength: number) => {
    pen.globalAlpha = strength;
    pen.drawImage(image, (frame % 4) * from, Math.floor(frame / 4) * from, from, from, -size / 2, -size / 2, size, size);
  };
  pen.save();
  pen.translate(x, y);
  if (roll) pen.rotate(roll);
  if (squash !== 1) pen.scale(1, squash);
  put(first, alpha);
  if (size > 60 && part > 0.12) put((first + 1) % frames, alpha * part);
  pen.restore();
}
// Quả cầu ghép từ trái tim: xoay được bằng tay, chạm thì ống kính lao xuyên qua và tim văng ra
export function HeartSphere({ burst, still }: { burst: boolean; still: boolean }) {
  const spin = useRef({ yaw: 0.4, pitch: -0.12, speed: 0.32, drag: null as [number, number] | null, burst: false });
  spin.current.burst = burst;
  const ref = usePaint((pen, win) => {
    let last: Frame | null = null;
    // Chế độ giảm chuyển động chỉ vẽ một khung, nên ảnh tới muộn thì vẽ lại
    const art = loadSprites(win, () => still && last && draw(last));
    const count = 104;
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count;
      const angle = i * 2.39996;
      const flat = Math.sqrt(1 - y * y);
      return { x: Math.cos(angle) * flat, y, z: Math.sin(angle) * flat, kind: i % 9 === 4 ? 2 : i % 2 === 0 ? 1 : 0, roll: (((i * 7919) % 100) / 100 - 0.5) * 0.5, wait: ((i * 37) % 100) / 100, fling: 0.7 + ((i * 53) % 100) / 90 };
    });
    let gone = 0;
    let age = 0;
    const draw = (frame: Frame) => {
      last = frame;
      const { w, h, dt } = frame;
      const s = spin.current;
      const { solid, glass } = art;
      if (!solid || !glass) return;
      age += dt;
      if (!s.drag) {
        s.yaw += s.speed * dt;
        s.speed += (0.32 * Math.sign(s.speed || 1) - s.speed) * Math.min(1, dt * 1.4);
      }
      gone = s.burst ? gone + dt : 0;
      pen.clearRect(0, 0, w, h);
      const radius = Math.min(w * 0.7, h * 0.43, 440);
      const eye = 2.15 - Math.min(1.25, gone * gone * 2.4);
      const cosY = Math.cos(s.yaw);
      const sinY = Math.sin(s.yaw);
      const cosP = Math.cos(s.pitch);
      const sinP = Math.sin(s.pitch);
      const cy = h * 0.465;
      if (gone) {
        const flash = Math.max(0, Math.sin(Math.min(1, gone / 0.75) * Math.PI)) * 0.6;
        const light = pen.createRadialGradient(w / 2, cy, 0, w / 2, cy, radius * 2);
        light.addColorStop(0, `rgba(255,60,160,${flash})`);
        light.addColorStop(1, 'rgba(255,60,160,0)');
        pen.globalAlpha = 1;
        pen.fillStyle = light;
        pen.fillRect(0, 0, w, h);
      }
      points
        .map((p) => {
          const x = p.x * cosY + p.z * sinY;
          const z = -p.x * sinY + p.z * cosY;
          return { p, x, y: p.y * cosP - z * sinP, z: p.y * sinP + z * cosP };
        })
        .sort((a, b) => a.z - b.z)
        .forEach(({ p, x, y, z }) => {
          // Tim bay từ ngoài xa vào chỗ của mình
          const k = still ? 1 : Math.max(0, Math.min(1, (age - p.wait * 0.9) / 1.5));
          const ease = 1 - (1 - k) ** 3;
          const spread = 1 + (1 - ease) * 2.6 + gone * gone * p.fling * 2.2;
          const depth = eye - z;
          if (depth < 0.16) return;
          const zoom = (2.15 - 0.55) / depth;
          const alpha = Math.min(1, 0.3 + (z + 1) * 0.52) * ease * Math.max(0, 1 - Math.max(0, gone - 0.75) / 0.6) * Math.min(1, (depth - 0.16) * 3);
          const X = w / 2 + x * radius * spread * zoom * 0.74;
          const Y = cy + y * radius * spread * zoom * 0.74;
          const yaw = Math.atan2(x, z) + (1 - ease) * 7 + gone * 3 * p.fling;
          const size = radius * [0.19, 0.27, 0.46][p.kind] * zoom;
          if (X < -size || X > w + size || Y < -size || Y > h + size) return;
          const squash = 1 - Math.min(0.5, Math.abs(y) ** 3 * 0.5);
          if (p.kind) drawHeart(pen, solid, X, Y, size, yaw, alpha, p.roll, squash);
          else drawHeart(pen, glass, X, Y, size / room, yaw, alpha, p.roll, squash);
        });
      pen.globalAlpha = 1;
    };
    return draw;
  }, still);
  return (
    <canvas
      ref={ref}
      className="hg-sphere"
      aria-hidden="true"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        spin.current.drag = [e.clientX, e.clientY];
      }}
      onPointerMove={(e) => {
        const s = spin.current;
        if (!s.drag) return;
        const dx = e.clientX - s.drag[0];
        s.yaw += dx * 0.008;
        s.pitch = Math.max(-1, Math.min(1, s.pitch - (e.clientY - s.drag[1]) * 0.005));
        s.speed = Math.max(-3, Math.min(3, dx * 0.16)) || s.speed;
        s.drag = [e.clientX, e.clientY];
      }}
      onPointerUp={() => (spin.current.drag = null)}
      onPointerCancel={() => (spin.current.drag = null)}
    />
  );
}

// Tim lơ lửng còn sót lại sau khi quả cầu vỡ; mở thư thì dạt hẳn ra rìa và mờ đi
export function DriftHearts({ calm, still }: { calm: boolean; still: boolean }) {
  const quiet = useRef(calm);
  quiet.current = calm;
  const ref = usePaint((pen, win) => {
    let last: Frame | null = null;
    // Chế độ giảm chuyển động chỉ vẽ một khung, nên ảnh tới muộn thì vẽ lại
    const art = loadSprites(win, () => still && last && draw(last));
    const hearts = Array.from({ length: 17 }, (_, i) => ({ x: (i * 0.7549 + 0.12) % 1, y: ((i * 0.5698 + 0.3) % 1) * 1.3, z: 0.35 + ((i * 47) % 100) / 154, spin: 0.35 + (i % 5) * 0.13, glass: i % 3 === 1, p: i * 1.7 }));
    hearts.sort((a, b) => a.z - b.z);
    let hush = 0;
    const draw = (frame: Frame) => {
      last = frame;
      const { w, h, t, dt } = frame;
      const { solid, glass } = art;
      if (!solid || !glass) return;
      hush = Math.max(0, Math.min(1, hush + (quiet.current ? dt : -dt) / 1.4));
      pen.clearRect(0, 0, w, h);
      const unit = Math.min(w, h, 620) * 0.24;
      const start = still ? 1 : Math.min(1, t / 1.1);
      hearts.forEach((heart, i) => {
        const size = unit * heart.z * heart.z * 1.5 + unit * 0.16;
        const lane = heart.x + Math.sin(t * 0.35 + heart.p) * 0.035;
        const y = ((((heart.y - t * 0.028 * heart.z) % 1.3) + 1.3) % 1.3) - 0.15;
        const push = (lane < 0.5 ? -1 : 1) * hush * (0.25 + heart.z * 0.3);
        const from = 1 + (1 - start) ** 3 * 1.6;
        const x = w * (0.5 + (lane - 0.5) * from + push);
        const alpha = (0.5 + heart.z * 0.5) * (1 - hush) * start;
        const yaw = t * heart.spin * (i % 2 ? 1 : -1) + heart.p;
        const roll = Math.sin(t * 0.5 + heart.p) * 0.25;
        drawHeart(pen, heart.glass ? glass : solid, x, y * h, heart.glass ? size / room : size, yaw, alpha, roll);
      });
      pen.globalAlpha = 1;
    };
    return draw;
  }, still);
  return <canvas ref={ref} className="hg-drift" aria-hidden="true" />;
}
