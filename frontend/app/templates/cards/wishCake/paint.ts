import type { Paint } from '../party/kit';

// Các cảnh vẽ bằng canvas của thiệp: lửa nến, khói, bụi sáng, cánh hoa, giấy kim tuyến, bầu trời.
// Vật thể lấy từ ảnh chụp thật trong /templates/wishCake (nguồn ghi ở assets-sources.md)

const TAU = Math.PI * 2;
const between = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - (1 - clamp(v)) ** 3;

function sprite(win: Window, w: number, h: number, draw: (pen: CanvasRenderingContext2D) => void) {
  const canvas = win.document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext('2d');
  if (pen) draw(pen);
  return canvas;
}
const glow = (win: Window, size: number, stops: [number, string][]) =>
  sprite(win, size, size, (pen) => {
    const fill = pen.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [at, color] of stops) fill.addColorStop(at, color);
    pen.fillStyle = fill;
    pen.fillRect(0, 0, size, size);
  });
const ray = (win: Window) =>
  sprite(win, 128, 128, (pen) => {
    pen.translate(64, 64);
    for (let i = 0; i < 4; i++) {
      const fill = pen.createLinearGradient(0, 0, 0, -62);
      fill.addColorStop(0, 'rgba(255,255,255,1)');
      fill.addColorStop(0.25, 'rgba(255,250,238,.55)');
      fill.addColorStop(1, 'rgba(255,240,220,0)');
      pen.fillStyle = fill;
      pen.beginPath();
      pen.moveTo(-2.2, 0);
      pen.lineTo(0, -62);
      pen.lineTo(2.2, 0);
      pen.fill();
      pen.rotate(Math.PI / 2);
    }
  });

type FlameState = { hold: number; lit: number; out: number; match: number };
// Ngọn lửa là ảnh chụp, cắt thành dải ngang rồi đẩy lệch dần về phía đầu ngọn nên lay động như thật
export const flameScene =
  (flame: HTMLImageElement, state: { current: FlameState }): Paint =>
  (pen, win) => {
    const warm = glow(win, 256, [
      [0, 'rgba(255,196,116,.62)'],
      [0.22, 'rgba(255,160,74,.26)'],
      [0.55, 'rgba(255,130,60,.07)'],
      [1, 'rgba(255,120,60,0)'],
    ]);
    const puff = glow(win, 96, [
      [0, 'rgba(214,206,214,.34)'],
      [0.5, 'rgba(190,182,194,.13)'],
      [1, 'rgba(180,172,186,0)'],
    ]);
    const wisps: { x: number; y: number; r: number; life: number; seed: number }[] = [];
    let shed = 0;
    const burn = (x: number, y: number, height: number, t: number, wild: number, alpha: number) => {
      const width = (height * flame.naturalWidth) / flame.naturalHeight;
      const pulse = 1 + Math.sin(t * 9.3) * 0.022 + Math.sin(t * 15.1) * 0.016 - wild * 0.12 * Math.abs(Math.sin(t * 21));
      const tall = height * pulse;
      const rows = Math.max(24, Math.round(tall / 1.5));
      const slice = flame.naturalHeight / rows;
      pen.save();
      pen.globalAlpha = alpha;
      for (let i = 0; i < rows; i++) {
        const v = 1 - (i + 0.5) / rows;
        const bend = v ** 1.7 * width;
        const shift = bend * (Math.sin(t * 3.1 + v * 1.6) * 0.045 + Math.sin(t * 7.7 + v * 3.4) * 0.028) + bend * wild * (0.42 + Math.sin(t * 17 + v * 4) * 0.26);
        pen.drawImage(flame, 0, i * slice, flame.naturalWidth, slice, x - width / 2 + shift, y - tall + (i * tall) / rows, width, tall / rows + 0.6);
      }
      pen.restore();
    };
    return ({ w, h, t, dt }) => {
      const s = state.current;
      const x = w / 2;
      const y = h * 0.74;
      const size = h * 0.27;
      pen.clearRect(0, 0, w, h);
      if (s.match > 0 && s.match < 1) {
        // Que diêm đưa vào, châm nến rồi rút ra
        const near = s.match < 0.62 ? ease(s.match / 0.55) : 1 - ease((s.match - 0.62) / 0.38);
        const mx = x + size * 0.1 + (1 - near) * w * 0.4;
        const my = y - size * 0.3 - (1 - near) * h * 0.06;
        const seen = clamp(s.match * 7) * clamp((1 - s.match) * 5);
        pen.save();
        pen.globalAlpha = seen;
        pen.translate(mx, my);
        pen.rotate(0.3);
        const wood = pen.createLinearGradient(0, 0, w * 0.36, 0);
        wood.addColorStop(0, '#2a1710');
        wood.addColorStop(0.1, '#c99a68');
        wood.addColorStop(0.5, '#8a6543');
        wood.addColorStop(1, 'rgba(60,40,30,0)');
        pen.fillStyle = wood;
        pen.fillRect(0, -1.1, w * 0.36, 2.2);
        pen.restore();
        pen.globalAlpha = seen * 0.9;
        pen.drawImage(warm, mx - size * 1.1, my - size * 1.35, size * 2.2, size * 2.2);
        pen.globalAlpha = 1;
        burn(mx, my + 2, size * 0.62, t + 4, 0.12, seen);
      }
      const alive = s.lit * (1 - s.out);
      if (alive > 0.01) {
        const beat = 1 + Math.sin(t * 6.1) * 0.03 + Math.sin(t * 13.7) * 0.025;
        const halo = size * 4.6 * beat * (1 - s.hold * 0.45);
        pen.globalAlpha = alive * (1 - s.hold * 0.35);
        pen.drawImage(warm, x - halo / 2, y - size * 0.55 - halo / 2, halo, halo);
        pen.globalAlpha = 1;
        burn(x, y + size * 0.05, size * (0.55 + 0.45 * s.lit) * (1 - s.hold * 0.5), t, s.hold * 0.9, alive);
      }
      if (s.out > 0 && s.out < 1) {
        shed += dt;
        while (shed > 0.045) {
          shed -= 0.045;
          if (s.out < 0.6) wisps.push({ x, y: y - size * 0.2, r: size * 0.07, life: 0, seed: between(0, 0.5) });
        }
      }
      for (const wisp of wisps) {
        wisp.life += dt / 2.1;
        if (wisp.life > 1) continue;
        const rise = wisp.life * h * 0.62;
        const px = wisp.x + Math.sin(wisp.life * 7 + wisp.seed + t * 0.9) * size * 0.34 * wisp.life;
        const r = wisp.r + wisp.life * size * 0.42;
        pen.globalAlpha = Math.sin(clamp(wisp.life * 1.05) * Math.PI) * 0.75;
        pen.drawImage(puff, px - r, wisp.y - rise - r, r * 2, r * 2);
      }
      pen.globalAlpha = 1;
    };
  };

// Bụi sáng ngoài tiêu cự và cánh hồng rơi theo ba lớp xa gần
export const airScene =
  (petals: HTMLImageElement | null, count: number): Paint =>
  (pen, win) => {
    const dot = glow(win, 64, [
      [0, 'rgba(255,246,250,.8)'],
      [0.45, 'rgba(240,226,238,.42)'],
      [0.8, 'rgba(230,214,232,.1)'],
      [1, 'rgba(230,214,232,0)'],
    ]);
    const dust = Array.from({ length: 30 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: i % 5 === 0 ? between(6, 12) : between(1, 3.4), v: between(0.004, 0.016), p: between(0, TAU), a: i % 5 === 0 ? 0.24 : 0.5 }));
    const cell = petals ? petals.naturalHeight : 1;
    const near = petals
      ? sprite(win, 4 * 30, 30, (p) => {
          p.drawImage(petals, 0, 0, 4 * 30, 30);
        })
      : null;
    const leaves = Array.from({ length: petals ? count : 0 }, (_, i) => {
      const depth = i % 7 === 0 ? between(1.5, 2) : between(0.45, 1.1);
      return { depth, kind: i % 4, x: Math.random(), y: Math.random() * 1.2, spin: between(0.4, 1.2) * (i % 2 ? 1 : -1), tilt: between(0.7, 1.7), p: between(0, TAU) };
    });
    return ({ w, h, t }) => {
      pen.clearRect(0, 0, w, h);
      for (const d of dust) {
        pen.globalAlpha = d.a * (0.45 + 0.55 * Math.sin(t * 0.8 + d.p) ** 2);
        const x = (d.x + Math.sin(t * 0.17 + d.p) * 0.025) * w;
        const y = ((((d.y - t * d.v) % 1) + 1) % 1) * h;
        pen.drawImage(dot, x - d.r, y - d.r, d.r * 2, d.r * 2);
      }
      if (!petals) return;
      for (const leaf of leaves) {
        const size = 21 * leaf.depth;
        const y = ((leaf.y + t * 0.045 * (0.5 + leaf.depth)) % 1.2) * (h + 80) - 60;
        const x = (leaf.x + Math.sin(t * 0.5 + leaf.p) * 0.07 * leaf.depth) * w;
        const flip = Math.cos(t * leaf.tilt + leaf.p);
        pen.save();
        pen.translate(x, y);
        pen.rotate(t * leaf.spin * 0.6 + leaf.p + Math.sin(t + leaf.p) * 0.4);
        pen.scale(1, Math.abs(flip) * 0.86 + 0.14);
        pen.globalAlpha = (leaf.depth > 1.4 ? 0.6 : 0.55 + 0.4 * Math.min(1, leaf.depth)) * (0.7 + 0.3 * Math.abs(flip));
        if (leaf.depth > 1.4 && near) pen.drawImage(near, leaf.kind * 30, 0, 30, 30, -size / 2, -size / 2, size, size);
        else pen.drawImage(petals, leaf.kind * cell, 0, cell, cell, -size / 2, -size / 2, size, size);
        pen.restore();
      }
      pen.globalAlpha = 1;
    };
  };

// Giấy kim tuyến: mỗi mảnh là một mặt phẳng xoay, sáng tối theo góc bắt đèn
const foils = [
  [
    [94, 62, 18],
    [226, 174, 62],
    [255, 240, 196],
  ],
  [
    [92, 92, 104],
    [198, 198, 210],
    [255, 255, 255],
  ],
];
const metal = (kind: number, light: number) => {
  const [low, mid, high] = foils[kind];
  const [a, b, k] = light < 0.6 ? [low, mid, light / 0.6] : [mid, high, (light - 0.6) / 0.4];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
};
export const confettiScene: Paint = (pen, win) => {
  const shine = ray(win);
  let bits: { x: number; y: number; vx: number; vy: number; rx: number; rz: number; sx: number; sz: number; size: number; depth: number; kind: number }[] | null = null;
  return ({ w, h, dt }) => {
    bits ??= Array.from({ length: Math.round(Math.min(170, 90 + w * 0.12)) }, (_, i) => {
      const depth = i % 9 === 0 ? between(1.7, 2.3) : between(0.55, 1.25);
      const angle = -Math.PI / 2 + between(-0.95, 0.95);
      const speed = between(0.75, 1.75) * h * (0.7 + depth * 0.25);
      return { x: w * between(0.44, 0.56), y: h * 0.62, vx: Math.cos(angle) * speed * Math.min(1, w / 700), vy: Math.sin(angle) * speed, rx: between(0, TAU), rz: between(0, TAU), sx: between(4, 11), sz: between(-4, 4), size: between(5, 9) * depth, depth, kind: i % 5 < 3 ? 0 : 1 };
    });
    pen.clearRect(0, 0, w, h);
    for (const b of bits) {
      const drag = Math.exp(-1.7 * dt);
      b.vx = b.vx * drag + Math.sin(b.rx * 0.5) * 26 * dt;
      b.vy = b.vy * drag + 330 * dt * (0.7 + b.depth * 0.3);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.rx += b.sx * dt;
      b.rz += b.sz * dt;
      if (b.y > h + 40) continue;
      const face = Math.cos(b.rx);
      const light = Math.abs(Math.cos(b.rx + 0.7));
      pen.save();
      pen.translate(b.x, b.y);
      pen.rotate(b.rz);
      pen.globalAlpha = b.depth > 1.6 ? 0.42 : 0.96;
      pen.fillStyle = metal(b.kind, light ** 1.5);
      const tall = Math.max(0.7, Math.abs(face) * b.size * 0.62);
      if (b.depth > 1.6) {
        // Mảnh sát ống kính: mờ nét
        for (let i = 3; i > 0; i--) {
          pen.globalAlpha = 0.17;
          pen.fillRect(-b.size * 0.9 - i, -tall / 2 - i, b.size * 1.8 + i * 2, tall + i * 2);
        }
      } else pen.fillRect(-b.size * 0.9, -tall / 2, b.size * 1.8, tall);
      pen.restore();
      if (light > 0.985 && b.depth < 1.6) {
        const flare = b.size * 5.5;
        pen.globalAlpha = 0.9;
        pen.drawImage(shine, b.x - flare / 2, b.y - flare / 2, flare, flare);
      }
    }
    pen.globalAlpha = 1;
  };
};

// Trời đêm: chạm sao thì sao vút lên, nổ một vòng sáng rồi kéo theo sao băng
export const skyScene =
  (launch: { current: { count: number; x: number; y: number } }): Paint =>
  (pen, win) => {
    const soft = glow(win, 128, [
      [0, 'rgba(255,244,222,1)'],
      [0.12, 'rgba(255,226,186,.7)'],
      [0.4, 'rgba(255,190,150,.17)'],
      [1, 'rgba(255,170,150,0)'],
    ]);
    const blur = glow(win, 64, [
      [0, 'rgba(255,240,248,.5)'],
      [0.6, 'rgba(240,220,236,.2)'],
      [1, 'rgba(240,220,236,0)'],
    ]);
    const shine = ray(win);
    const stars = Array.from({ length: 96 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: i % 11 === 0 ? between(1.3, 1.9) : between(0.4, 1.1), p: between(0, TAU), v: between(0.5, 1.9) }));
    const haze = Array.from({ length: 7 }, () => ({ x: Math.random(), y: Math.random(), r: between(5, 11), p: between(0, TAU) }));
    const sparks: { x: number; y: number; vx: number; vy: number; life: number; max: number }[] = [];
    const meteors: { x: number; y: number; len: number; speed: number; wait: number; life: number }[] = [];
    let seen = 0;
    let born = -1;
    let burst = -1;
    let peak = { x: 0, y: 0 };
    return ({ w, h, t, dt }) => {
      pen.clearRect(0, 0, w, h);
      pen.fillStyle = '#fff';
      for (const s of stars) {
        pen.globalAlpha = 0.25 + 0.7 * Math.sin(t * s.v + s.p) ** 2;
        pen.beginPath();
        pen.arc(s.x * w, s.y * h, s.r, 0, TAU);
        pen.fill();
      }
      for (const s of haze) {
        pen.globalAlpha = 0.5 + 0.3 * Math.sin(t * 0.6 + s.p);
        pen.drawImage(blur, s.x * w - s.r, ((((s.y - t * 0.008) % 1) + 1) % 1) * h - s.r, s.r * 2, s.r * 2);
      }
      const { count, x: sx, y: sy } = launch.current;
      if (count > seen) {
        if (seen === 0) born = t;
        for (let i = 0; i < (seen === 0 ? 7 : 4); i++) meteors.push({ x: between(0.2, 1.05) * w, y: between(-0.06, 0.32) * h, len: between(70, 150), speed: between(420, 720), wait: (seen === 0 ? 1.15 : 0) + i * between(0.12, 0.42), life: 0 });
        seen = count;
        peak = { x: w / 2 + Math.min(40, w * 0.08), y: Math.max(54, h * 0.1) };
      }
      if (born >= 0) {
        const k = clamp((t - born) / 0.95);
        const lift = 1 - (1 - k) ** 2.4;
        const x = sx + (peak.x - sx) * lift + Math.sin(k * Math.PI) * 14;
        const y = sy + (peak.y - sy) * lift;
        if (k < 1) for (let i = 0; i < 3; i++) sparks.push({ x: x + between(-2, 2), y: y + between(0, 8), vx: between(-12, 12), vy: between(10, 60), life: 0, max: between(0.4, 1) });
        else if (burst < 0) {
          burst = t;
          for (let i = 0; i < 46; i++) {
            const a = between(0, TAU);
            const v = between(30, 170);
            sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: between(0.7, 1.6) });
          }
        }
        const size = (k < 1 ? 62 : 74 + Math.sin(t * 2.3) * 8) + (burst >= 0 ? 90 * Math.exp(-(t - burst) * 3.4) : 0);
        pen.globalAlpha = 1;
        pen.drawImage(soft, x - size / 2, y - size / 2, size, size);
        pen.drawImage(shine, x - size * 0.42, y - size * 0.42, size * 0.84, size * 0.84);
        if (burst >= 0 && t - burst < 1.5) {
          const q = (t - burst) / 1.5;
          pen.globalAlpha = (1 - q) ** 2 * 0.8;
          pen.strokeStyle = '#ffe9cf';
          pen.lineWidth = 1.4 * (1 - q) + 0.3;
          pen.beginPath();
          pen.arc(peak.x, peak.y, 10 + ease(q) * 120, 0, TAU);
          pen.stroke();
        }
      }
      pen.fillStyle = '#ffe9c8';
      for (const s of sparks) {
        s.life += dt;
        if (s.life > s.max) continue;
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 26 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        pen.globalAlpha = (1 - s.life / s.max) ** 1.5;
        pen.beginPath();
        pen.arc(s.x, s.y, 1.1, 0, TAU);
        pen.fill();
      }
      for (const m of meteors) {
        m.wait -= dt;
        if (m.wait > 0 || m.life > 1) continue;
        m.life += dt / 0.95;
        const go = m.life * 0.95 * m.speed;
        const x = m.x - go * 0.66;
        const y = m.y + go * 0.75;
        const len = m.len * Math.min(1, m.life * 4);
        const tail = pen.createLinearGradient(x, y, x + len * 0.66, y - len * 0.75);
        tail.addColorStop(0, 'rgba(255,248,236,.95)');
        tail.addColorStop(0.3, 'rgba(255,226,200,.4)');
        tail.addColorStop(1, 'rgba(255,210,190,0)');
        pen.globalAlpha = Math.sin(clamp(m.life) * Math.PI);
        pen.strokeStyle = tail;
        pen.lineWidth = 1.5;
        pen.lineCap = 'round';
        pen.beginPath();
        pen.moveTo(x, y);
        pen.lineTo(x + len * 0.66, y - len * 0.75);
        pen.stroke();
        pen.drawImage(soft, x - 9, y - 9, 18, 18);
      }
      pen.globalAlpha = 1;
    };
  };
export type { FlameState };
