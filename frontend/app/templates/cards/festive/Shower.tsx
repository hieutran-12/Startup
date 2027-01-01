'use client';
import { usePaint } from '../party/kit';
type Kind = 'coin' | 'ingot' | 'petal' | 'blossom' | 'envelope' | 'paper';
export type Sources = Record<Exclude<Kind, 'paper'>, string[]>;
const sizes: Record<Kind, [number, number]> = { coin: [22, 44], ingot: [34, 54], petal: [13, 24], blossom: [22, 36], envelope: [28, 42], paper: [6, 11] };
const between = (low: number, high: number) => low + Math.random() * (high - low);
type Bit = { kind: Kind; pick: number; x: number; y: number; vx: number; vy: number; size: number; angle: number; spin: number; wait: number; age: number };
export type ShowerPlan = { burst?: Partial<Record<Kind, number>>; rain?: Partial<Record<Kind, number>>; seconds?: number; origin?: [number, number]; power?: number };
export function Shower({ art, sources, tints, className, burst = {}, rain = {}, seconds = 3, origin = [0.5, 0.5], power = 1, behind }: ShowerPlan & { art: (name: string) => string; sources: Sources; tints: string[]; className: string; behind?: boolean }) {
  const ref = usePaint((pen, win) => {
    const images = new Map<string, HTMLCanvasElement>();
    for (const kind of Object.keys(sources) as Exclude<Kind, 'paper'>[]) {
      if (!burst[kind] && !rain[kind]) continue;
      for (const name of new Set(sources[kind])) {
        const image = new win.Image();
        image.onload = () => {
          const small = win.document.createElement('canvas');
          small.height = 96;
          small.width = Math.max(1, Math.round((96 * image.naturalWidth) / image.naturalHeight));
          small.getContext('2d')?.drawImage(image, 0, 0, small.width, small.height);
          images.set(name, small);
        };
        image.src = art(name);
      }
    }
    let bits: Bit[] | null = null;
    let clean = false;
    const make = (kind: Kind, falls: boolean, w: number, h: number): Bit => {
      const angle = between(-Math.PI * 0.9, -Math.PI * 0.1);
      const speed = between(0.45, 1.3) * power * Math.min(900, h);
      return {
        kind,
        pick: Math.floor(Math.random() * 12),
        x: falls ? between(0, w) : w * origin[0] + between(-16, 16),
        y: falls ? -60 : h * origin[1],
        vx: falls ? between(-26, 26) : Math.cos(angle) * speed * 0.72,
        vy: falls ? between(90, 230) : Math.sin(angle) * speed,
        size: between(...sizes[kind]) * Math.min(1.5, Math.max(1, h / 760)),
        angle: between(-0.6, 0.6),
        spin: between(-3, 3),
        wait: falls ? between(0, seconds) : between(0, 0.3),
        age: 0,
      };
    };
    return ({ w, h, dt }) => {
      bits ??= [...(Object.keys(burst) as Kind[]).flatMap((kind) => Array.from({ length: burst[kind] ?? 0 }, () => make(kind, false, w, h))), ...(Object.keys(rain) as Kind[]).flatMap((kind) => Array.from({ length: rain[kind] ?? 0 }, () => make(kind, true, w, h)))];
      if (!bits.length) {
        if (!clean) pen.clearRect(0, 0, w, h);
        clean = true;
        return;
      }
      pen.clearRect(0, 0, w, h);
      bits = bits.filter((bit) => bit.y < h + 80);
      for (const bit of bits) {
        if ((bit.wait -= dt) > 0) continue;
        const light = bit.kind === 'petal' || bit.kind === 'paper' || bit.kind === 'blossom';
        bit.age += dt;
        bit.vy = Math.min(bit.vy + (light ? 420 : 860) * dt, light ? 190 : 1100);
        bit.vx *= 1 - dt * (light ? 1.3 : 0.4);
        bit.x += (bit.vx + (light ? Math.sin(bit.age * 3 + bit.pick) * 34 : 0)) * dt;
        bit.y += bit.vy * dt;
        bit.angle += bit.spin * dt;
        pen.save();
        pen.translate(bit.x, bit.y);
        pen.rotate(bit.angle);
        if (bit.kind === 'paper') {
          pen.scale(1, Math.cos(bit.age * 7 + bit.pick));
          pen.fillStyle = tints[bit.pick % tints.length];
          pen.fillRect(-bit.size / 2, -bit.size * 0.8, bit.size, bit.size * 1.6);
        } else {
          const names = sources[bit.kind];
          const name = names[bit.kind === 'coin' ? Math.floor(bit.age * 11 + bit.pick) % names.length : bit.pick % names.length];
          const image = images.get(name);
          if (image) pen.drawImage(image, (-bit.size * image.width) / image.height / 2, -bit.size / 2, (bit.size * image.width) / image.height, bit.size);
        }
        pen.restore();
      }
    };
  });
  return <canvas ref={ref} className={className} data-behind={behind || undefined} aria-hidden="true" />;
}