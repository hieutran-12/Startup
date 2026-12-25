'use client';
import { type CSSProperties, type ReactNode } from 'react';
import { linesOf, usePaint } from '../party/kit';
import type { Words } from '../journey/hooks';
export const art = (name: string) => `/templates/crazyLove/${name}.webp`;
export const winOf = (node: Element) => node.ownerDocument.defaultView as Window & typeof globalThis;
export const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;
export const Pic = ({ name, className = '', alt = '' }: { name: string; className?: string; alt?: string }) => <img src={art(name)} alt={alt} className={className} draggable={false} />;
const drift = [
  ['heartPink', 6, 30, 17, 1],
  ['heartBlush', 88, 46, 21, 2],
  ['heartRed', 78, 20, 15, 0],
  ['heartBlush', 20, 58, 24, 3],
  ['heartGold', 58, 16, 19, 0],
  ['heartPink', 94, 26, 18, 1],
  ['heartRed', 34, 24, 22, 1],
  ['heartBlush', 66, 34, 25, 2],
] as const;
// Phông nền sống suốt hành trình: các lớp màu tan vào nhau theo từng màn, bong bóng và thảm hồng tự trồi lên hạ xuống
export const Backdrop = () => (
  <div className="cl-decor" aria-hidden="true">
    <span className="cl-sky cl-skyRose" />
    <span className="cl-sky cl-skyCream" />
    <span className="cl-sky cl-skyNight" />
    <span className="cl-drift">
      {drift.map(([name, x, size, time, blur], i) => (
        <i key={i} style={{ '--x': `${x}%`, '--s': `${size}px`, '--t': `${time}s`, '--i': i } as CSSProperties}>
          <Pic name={blur ? `${name}Haze` : name} />
        </i>
      ))}
    </span>
    <span className="cl-balloons cl-balloonsLeft">
      <Pic name="balloons" />
    </span>
    <span className="cl-balloons cl-balloonsRight">
      <Pic name="balloons" />
    </span>
    <Pic name="garden" className="cl-garden" />
  </div>
);
export function Scene({ name, children, ...rest }: { name: string; children: ReactNode; [data: `data-${string}`]: string | number | boolean | undefined }) {
  return (
    <div className={`pt-screen cl-screen cl-${name}`} {...rest}>
      {children}
    </div>
  );
}
// Chữ nảy vào từng từ
export function Reveal({ w, name, from = 0 }: { w: Words; name: string; from?: number }) {
  if (w.edit) return w.say(name);
  return w
    .t(name)
    .split(/(\s+)/)
    .map((word, i) =>
      word.trim() ? (
        <span key={i} className="cl-word" style={delay(Number((from + i * 0.045).toFixed(2)))}>
          {word}
        </span>
      ) : (
        word
      ),
    );
}
// Ô nhiều dòng: khi sửa hiện trọn để chạm, khi xem trả về từng câu
export const listOf = (w: Words, key: string) => linesOf(w.t(key));
export const EditList = ({ w, name }: { w: Words; name: string }) => (w.edit ? <p className="cl-list pt-wrap">{w.say(name)}</p> : null);
export type Pose = 'rose' | 'plead' | 'cheer' | 'shrug' | 'hug';
const smiling: Pose[] = ['cheer', 'hug'];
export function Bear({ pose, className = '' }: { pose: Pose; className?: string }) {
  const happy = smiling.includes(pose);
  return (
    <span className={`cl-bear ${className}`} data-pose={pose} aria-hidden="true">
      <span key={pose} className="cl-bearIn">
        <Pic name={`${pose}Body`} className="cl-layer" />
        <span className="cl-layer cl-head">
          <Pic name={`${pose}Head`} className="cl-layer" />
          {!happy && <Pic name={`${pose}Shut`} className="cl-layer cl-shut" />}
        </span>
        <Pic name={`${pose}Arms`} className="cl-layer cl-arms" />
      </span>
      <span className="cl-ground" />
    </span>
  );
}
const sprites = ['heartRed', 'heartPink', 'heartBlush', 'heartGold', 'petal'] as const;
type Kind = (typeof sprites)[number] | 'paper';
type Bit = { kind: Kind; x: number; y: number; vx: number; vy: number; size: number; angle: number; spin: number; wait: number; tint: string };
const between = (low: number, high: number) => low + Math.random() * (high - low);
const tints = ['#d8315f', '#f7a3ba', '#ffffff', '#ecc98a', '#ffd3de'];
export type ShowerPlan = { burst?: Partial<Record<Kind, number>>; rain?: Partial<Record<Kind, number>>; seconds?: number; origin?: [number, number]; power?: number; up?: boolean };
// Tim 3D, cánh hồng và pháo giấy vẽ chung trên một canvas; up: tim bay ngược lên trời, giấy vẫn rơi
export function Shower({ burst = {}, rain = {}, seconds = 2, origin = [0.5, 0.5], power = 1, up = false }: ShowerPlan) {
  const ref = usePaint((pen, win) => {
    // Thu nhỏ hình một lần rồi vẽ lại bản nhỏ, máy yếu đỡ phải co ảnh lớn ở từng khung hình
    const images: Partial<Record<Kind, HTMLCanvasElement>> = {};
    for (const name of sprites) {
      if (!burst[name] && !rain[name]) continue;
      const image = new win.Image();
      image.onload = () => {
        const small = win.document.createElement('canvas');
        small.width = name === 'petal' ? 48 : 104;
        small.height = Math.round((small.width * image.naturalHeight) / image.naturalWidth);
        small.getContext('2d')?.drawImage(image, 0, 0, small.width, small.height);
        images[name] = small;
      };
      image.src = art(name);
    }
    let bits: Bit[] | null = null;
    let clean = false;
    const make = (kind: Kind, stream: boolean, w: number, h: number): Bit => {
      const angle = between(-Math.PI * 0.88, -Math.PI * 0.12);
      const speed = between(0.4, 1.15) * power * Math.min(900, h);
      const light = kind === 'petal' || kind === 'paper';
      const rises = up && !light;
      return {
        kind,
        x: stream ? between(0, w) : w * origin[0] + between(-20, 20),
        y: stream ? (rises ? h + 50 : -50) : h * origin[1],
        vx: stream ? between(-24, 24) : Math.cos(angle) * speed * 0.7,
        vy: stream ? (rises ? -between(140, 360) : between(70, 200)) : Math.sin(angle) * speed,
        size: kind === 'paper' ? between(6, 11) : kind === 'petal' ? between(14, 24) : between(18, 52),
        angle: light ? between(0, 6) : between(-0.4, 0.4),
        spin: light ? between(-4, 4) : between(-0.8, 0.8),
        wait: stream ? between(0, seconds) : between(0, 0.25),
        tint: tints[Math.floor(Math.random() * tints.length)],
      };
    };
    const all = (plan: Partial<Record<Kind, number>>, stream: boolean, w: number, h: number) => Object.entries(plan).flatMap(([kind, count]) => Array.from({ length: count }, () => make(kind as Kind, stream, w, h)));
    return ({ w, h, t, dt }) => {
      bits ??= [...all(burst, false, w, h), ...all(rain, true, w, h)];
      if (clean) return;
      pen.clearRect(0, 0, w, h);
      bits = bits.filter((bit) => bit.y < h + 80 && bit.y > -160);
      clean = !bits.length;
      for (const bit of bits) {
        if (t < bit.wait) continue;
        const light = bit.kind === 'petal' || bit.kind === 'paper';
        if (light || !up) {
          bit.vy += (light ? 260 : 620) * dt;
          if (light) bit.vy = Math.min(bit.vy, 150);
        }
        bit.vx *= Math.exp(-dt * 0.9);
        bit.x += (bit.vx + (up || light ? Math.sin(t * 2.4 + bit.wait * 9) * 26 : 0)) * dt;
        bit.y += bit.vy * dt;
        bit.angle += bit.spin * dt;
        pen.save();
        pen.translate(bit.x, bit.y);
        pen.rotate(bit.angle);
        if (bit.kind === 'paper') {
          pen.scale(1, Math.cos(bit.angle * 2.2));
          pen.fillStyle = bit.tint;
          pen.fillRect(-bit.size / 2, -bit.size / 3.4, bit.size, bit.size / 1.7);
        } else {
          const image = images[bit.kind];
          if (image) pen.drawImage(image, -bit.size / 2, -bit.size / 2, bit.size, (bit.size * image.height) / image.width);
        }
        pen.restore();
      }
    };
  });
  return <canvas ref={ref} className="cl-shower" aria-hidden="true" />;
}
