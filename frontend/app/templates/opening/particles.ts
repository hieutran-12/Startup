import type { ParticleType } from './types';
import { AMBIENT_COUNT, BURST_COUNT } from './timing';
export type Ambient = { id: number; x: number; color: string; size: number; type: ParticleType; confetti?: 'rect' | 'triangle'; duration: number; delay: number; sway: number };
export type Burst = { id: number; x: number; y: number; color: string; size: number; type: ParticleType; confetti?: 'rect' | 'triangle'; rotStart: number; rotEnd: number; delay: number };
// FNV-1a + mulberry32: cùng thuật toán bản gốc, nên hạt nền ổn định theo seed (templateId:tên chú rể:tên cô dâu).
function fnv1a(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x1000193);
  }
  return h >>> 0;
}
function mulberry32(seed: number) {
  let e = seed;
  return () => {
    let a = (e = (e + 0x6d2b79f5) >>> 0);
    a = Math.imul(a ^ (a >>> 15), 1 | a);
    a = (a ^ (a + Math.imul(a ^ (a >>> 7), 61 | a))) ^ (a >>> 14);
    return (a >>> 0) / 0x100000000;
  };
}
export function ambientParticles(seed: string, colors: string[], type: ParticleType): Ambient[] {
  const r = mulberry32(fnv1a(seed));
  const out: Ambient[] = [];
  for (let n = 0; n < AMBIENT_COUNT; n++) {
    const duration = 18 + 8 * r();
    out.push({
      id: n,
      x: 5 + 90 * r(),
      color: colors[Math.floor(r() * colors.length)],
      size: 10 + 14 * r(),
      type,
      confetti: type === 'confetti' ? (0.5 > r() ? 'rect' : 'triangle') : undefined,
      duration,
      delay: -r() * duration,
      sway: (r() - 0.5) * 60,
    });
  }
  return out;
}
export function burstParticles(colors: string[], type: ParticleType): Burst[] {
  const out: Burst[] = [];
  for (let a = 0; a < BURST_COUNT; a++) {
    const angle = (2 * Math.PI * a) / BURST_COUNT + (Math.random() - 0.5) * 0.4;
    const dist = 25 + 60 * Math.random();
    out.push({
      id: a,
      x: 50 + Math.cos(angle) * dist,
      y: 50 + Math.sin(angle) * dist,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 10 + 16 * Math.random(),
      type,
      confetti: type === 'confetti' ? (0.5 > Math.random() ? 'rect' : 'triangle') : undefined,
      rotStart: (Math.random() - 0.5) * 30,
      rotEnd: (Math.random() - 0.5) * 360,
      delay: 0.15 * Math.random(),
    });
  }
  return out;
}
