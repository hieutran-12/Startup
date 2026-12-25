'use client';
import { useEffect, useRef } from 'react';
import { usePaint } from '../party/kit';

export const asset = (name: string) => `/templates/matrixLove/${name}.webp`;

const letters = ['L', 'O', 'V', 'E', 'Y', 'O', 'U', 'I', 'V', 'L', 'E', 'U'];
const tones = ['#ffe9e2', '#ff9d94', '#f0687a', '#c23a55', '#7d2238', '#42121f'];

// Nền chữ rơi hai lớp gần xa, sống suốt hành trình. Mỗi dải chữ được vẽ sẵn cả vệt mờ, lúc chạy chỉ dán lại
export function Rain() {
  const ref = usePaint((pen, _win, canvas) => {
    const doc = canvas.ownerDocument;
    const layers = [
      { cell: 9, size: 9, alpha: 0.5, speed: 58, per: 1.9 },
      { cell: 13, size: 13.5, alpha: 0.95, speed: 120, per: 1.4 },
    ];
    const strips = layers.map(({ cell, size }) =>
      Array.from({ length: 14 }, (_, n) => {
        const count = 9 + ((n * 7) % 22);
        const sheet = doc.createElement('canvas');
        const wide = cell + 10;
        const tall = count * cell + 10;
        sheet.width = wide * 2;
        sheet.height = tall * 2;
        const ink = sheet.getContext('2d')!;
        ink.scale(2, 2);
        ink.font = `700 ${size}px "Consolas", "Roboto Mono", "Courier New", monospace`;
        ink.textAlign = 'center';
        ink.textBaseline = 'middle';
        for (let row = 0; row < count; row++) {
          const fade = 1 - row / (count - 1);
          ink.globalAlpha = 1 - fade * 0.72;
          ink.fillStyle = tones[fade ? Math.min(5, 1 + Math.floor(fade * 5)) : 0];
          ink.shadowColor = fade < 0.25 ? '#ff3d5c' : 'transparent';
          ink.shadowBlur = fade ? 5 : 10;
          ink.fillText(letters[(n * 5 + row * 7) % letters.length], wide / 2, 5 + (row + 0.5) * cell);
        }
        return { sheet, wide, tall };
      }),
    );
    type Drop = { x: number; y: number; speed: number; strip: number };
    let drops: Drop[][] = [];
    let specks: { x: number; y: number; v: number; r: number }[] = [];
    let wide = 0;
    let clock = 1;
    return ({ w, h, t, dt }) => {
      clock += dt;
      if (clock < 0.03) return;
      const step = Math.min(clock, 0.08);
      clock = 0;
      if (w !== wide) {
        wide = w;
        drops = layers.map(({ cell, per, speed }) => {
          const columns = Math.ceil(w / cell);
          return Array.from({ length: Math.round(columns * per) }, () => ({ x: Math.floor(Math.random() * columns) * cell, y: Math.random() * h * 1.4 - h * 0.2, speed: speed * (0.6 + Math.random() * 0.9), strip: Math.floor(Math.random() * 14) }));
        });
        specks = Array.from({ length: w < 700 ? 46 : 110 }, () => ({ x: Math.random() * w, y: Math.random() * h, v: 24 + Math.random() * 60, r: 0.7 + Math.random() * 1.3 }));
      }
      pen.clearRect(0, 0, w, h);
      layers.forEach(({ cell, alpha }, k) => {
        for (const drop of drops[k]) {
          drop.y += drop.speed * step;
          const { sheet, wide: sw, tall } = strips[k][drop.strip];
          if (drop.y - tall > h) {
            drop.y = -Math.random() * 160;
            drop.x = Math.floor(Math.random() * Math.ceil(w / cell)) * cell;
          }
          if (drop.y < 0) continue;
          // Càng xuống dưới chữ càng mờ
          pen.globalAlpha = alpha * (1 - Math.min(1, Math.max(0, drop.y - tall / 2) / h) * 0.5);
          pen.drawImage(sheet, drop.x - 5, drop.y - tall, sw, tall);
        }
      });
      pen.fillStyle = '#ffb3b0';
      for (const speck of specks) {
        speck.y += speck.v * step;
        if (speck.y > h) speck.y = -4;
        pen.globalAlpha = 0.2 + 0.5 * Math.abs(Math.sin(t * 2 + speck.x));
        pen.fillRect(speck.x, speck.y, speck.r, speck.r);
      }
      pen.globalAlpha = 1;
    };
  });
  return <canvas ref={ref} className="ml-rain" aria-hidden="true" />;
}

const heartAt = (a: number): [number, number] => [16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];

type Dot = { x: number; y: number; sx: number; sy: number; tx: number; ty: number; wait: number; bend: number; lift: number; far: number };
// Bảng đèn chấm: mỗi hình là một lưới bóng nhỏ, đổi hình thì các bóng bay sang chỗ mới rồi mới đứng thẳng hàng
export function Dots({ text, still }: { text: string; still: boolean }) {
  const want = useRef(text);
  useEffect(() => {
    want.current = text;
  }, [text]);
  const ref = usePaint((pen, win, canvas) => {
    const doc = canvas.ownerDocument;
    const bulb = (core: string, rim: string) => {
      const sheet = doc.createElement('canvas');
      sheet.width = sheet.height = 24;
      const ink = sheet.getContext('2d')!;
      const light = ink.createRadialGradient(10, 9, 0.5, 12, 12, 11);
      light.addColorStop(0, core);
      light.addColorStop(0.55, rim);
      light.addColorStop(1, 'rgba(150,20,40,.0)');
      ink.fillStyle = light;
      ink.fillRect(0, 0, 24, 24);
      return sheet;
    };
    const cool = bulb('#ffe0d6', '#ff7f77');
    const warm = bulb('#ffeedd', '#ff9660');
    const hot = bulb('#fffdf2', '#ffb14a');
    // Hình đã đứng yên được giữ lại nguyên tấm, không vẽ lại từng bóng
    const held = doc.createElement('canvas');
    let heldKey = '';
    const haze = doc.createElement('canvas');
    const mist = haze.getContext('2d')!;
    const shade = doc.createElement('canvas');
    const dusk = shade.getContext('2d')!;
    let shown = '';
    let dots: Dot[] = [];
    let extra: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
    let since = 0;
    let clock = 0;
    let pitch = 5;
    let fontsReady = false;
    doc.fonts.load('800 80px "Be Vietnam Pro"', 'HAPPY').then(
      () => (fontsReady = true),
      () => (fontsReady = true),
    );
    return ({ w, h, dt, t }) => {
      clock += dt;
      const text = want.current;
      const key = `${text}|${Math.round(w)}|${Math.round(h)}|${fontsReady}`;
      if (key !== shown) {
        const change = shown.split('|')[0] !== text;
        shown = key;
        if (change) since = clock;
        const sheet = doc.createElement('canvas');
        const draw = sheet.getContext('2d', { willReadFrequently: true })!;
        const face = (size: number) => `800 ${size}px "Be Vietnam Pro", Arial, sans-serif`;
        const cy = h * 0.46;
        const unit = Math.min(w * 0.88, h * 0.52, 520) / 33;
        let tall = unit * 30;
        if (text !== '♥') {
          tall = Math.min(h * 0.44, w * 0.95);
          draw.font = face(100);
          tall = Math.min(tall, (Math.min(w * 0.93, 980) * 100) / Math.max(1, draw.measureText(text).width));
        }
        pitch = Math.max(3.4, Math.min(8, tall / 34));
        // Mỗi điểm ảnh của tấm nháp là một bóng đèn nên đọc rất nhẹ
        const cols = Math.ceil(w / pitch);
        const rows = Math.ceil(h / pitch);
        const left = (w - cols * pitch) / 2;
        sheet.width = cols;
        sheet.height = rows;
        draw.setTransform(1 / pitch, 0, 0, 1 / pitch, -left / pitch, 0);
        if (text === '♥') {
          draw.beginPath();
          for (let i = 0; i <= 120; i++) {
            const [x, y] = heartAt((i / 120) * Math.PI * 2);
            draw[i ? 'lineTo' : 'moveTo'](w / 2 + x * unit, cy + y * unit);
          }
          draw.fill();
        } else {
          draw.font = face(tall);
          draw.textAlign = 'center';
          draw.textBaseline = 'middle';
          draw.fillText(text, w / 2, cy);
        }
        const data = draw.getImageData(0, 0, cols, rows).data;
        const spots: [number, number][] = [];
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (data[(y * cols + x) * 4 + 3] > 125) spots.push([left + (x + 0.5) * pitch, (y + 0.5) * pitch]);
        haze.width = Math.ceil(w / 14);
        haze.height = Math.ceil(h / 14);
        mist.drawImage(sheet, 0, 0, haze.width, haze.height);
        mist.globalCompositeOperation = 'source-in';
        shade.width = haze.width;
        shade.height = haze.height;
        dusk.drawImage(haze, 0, 0);
        dusk.globalCompositeOperation = 'source-in';
        dusk.fillStyle = '#0a0306';
        dusk.fillRect(0, 0, haze.width, haze.height);
        dusk.globalCompositeOperation = 'source-over';
        mist.fillStyle = '#ff3049';
        mist.fillRect(0, 0, haze.width, haze.height);
        mist.globalCompositeOperation = 'source-over';
        const old = dots;
        const pool = old.map((_, i) => i).sort(() => Math.random() - 0.5);
        dots = spots.map(([tx, ty], i) => {
          const from = old.length ? old[pool[i % pool.length]] : null;
          const sx = from ? from.x : Math.random() * w;
          const sy = from ? from.y : Math.random() * h * 0.9;
          return { x: sx, y: sy, sx, sy, tx, ty, wait: Math.random() * 0.22, bend: (Math.random() - 0.5) * 90, lift: (Math.random() - 0.5) * 80, far: Math.hypot(tx - w / 2, ty - h * 0.46) };
        });
        // Bóng thừa rơi xuống cùng chữ
        if (change) extra = pool.slice(spots.length, spots.length + 260).map((i) => ({ x: old[i].x, y: old[i].y, vx: (Math.random() - 0.5) * 90, vy: -Math.random() * 60, life: 1 }));
      }
      const age = still ? 9 : clock - since;
      pen.clearRect(0, 0, w, h);
      // Dìm chữ rơi phía sau cho hình nổi lên
      pen.globalAlpha = Math.min(0.85, age);
      pen.drawImage(shade, 0, 0, w, h);
      pen.globalCompositeOperation = 'lighter';
      pen.globalAlpha = Math.min(1, age / 0.7) * (0.34 + 0.07 * Math.sin(t * 3)) + Math.max(0, 0.5 - Math.abs(age - 0.55)) * 0.7;
      pen.drawImage(haze, 0, 0, w, h);
      pen.globalCompositeOperation = 'source-over';
      const size = pitch * 1.16;
      const calm = age > 1.05 + Math.hypot(w, h) / 1800;
      if (calm && heldKey !== key) {
        heldKey = key;
        held.width = canvas.width;
        held.height = canvas.height;
        const copy = held.getContext('2d')!;
        copy.scale(canvas.width / w, canvas.height / h);
        for (const dot of dots) {
          dot.x = dot.tx;
          dot.y = dot.ty;
          copy.drawImage(cool, dot.x - size / 2, dot.y - size / 2, size, size);
        }
      }
      pen.globalAlpha = 1;
      if (calm) pen.drawImage(held, 0, 0, w, h);
      else
        for (const dot of dots) {
          const k = Math.max(0, Math.min(1, (age - dot.wait) / 0.62));
          const ease = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
          const arc = 4 * k * (1 - k);
          dot.x = dot.sx + (dot.tx - dot.sx) * ease + arc * dot.bend;
          dot.y = dot.sy + (dot.ty - dot.sy) * ease + arc * dot.lift;
          // Ánh nóng lan từ tâm ra khi hình vừa ghép xong
          const wave = age - 0.62 - dot.far / 900;
          const heat = wave > 0 && wave < 0.34 ? 1 - wave / 0.34 : k < 1 ? 0.35 : 0;
          const s = size * (1 + heat * 0.25);
          pen.drawImage(heat > 0.55 ? hot : heat > 0.15 ? warm : cool, dot.x - s / 2, dot.y - s / 2, s, s);
        }
      extra = extra.filter((bit) => {
        bit.vy += 420 * dt;
        bit.x += bit.vx * dt;
        bit.y += bit.vy * dt;
        bit.life -= dt * 0.8;
        if (bit.life <= 0 || bit.y > h) return false;
        pen.globalAlpha = bit.life;
        pen.drawImage(cool, bit.x, bit.y, size * 0.8, size * 0.8);
        return true;
      });
      pen.globalAlpha = 1;
    };
  }, still);
  return <canvas ref={ref} className="ml-dots" aria-hidden="true" />;
}

const smooth = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));
// Than hồng hình tim: bung ra, tụ thành tim nhỏ, tắt đi rồi bừng thành viền tim lớn đập theo nhịp
export function EmberHeart({ still }: { still: boolean }) {
  const ref = usePaint((pen, _win, canvas) => {
    const doc = canvas.ownerDocument;
    const embers = [-0.42, -0.2, 0, 0.2, 0.42].map((roll) => {
      const sheet = doc.createElement('canvas');
      sheet.width = sheet.height = 72;
      const ink = sheet.getContext('2d')!;
      ink.translate(36, 36);
      ink.rotate(roll);
      ink.shadowColor = '#ff2314';
      ink.shadowBlur = 16;
      const light = ink.createLinearGradient(0, -18, 0, 18);
      light.addColorStop(0, '#ff6a4a');
      light.addColorStop(0.5, '#ff2f22');
      light.addColorStop(1, '#c90f16');
      ink.fillStyle = light;
      ink.beginPath();
      for (let i = 0; i <= 60; i++) {
        const [x, y] = heartAt((i / 60) * Math.PI * 2);
        ink[i ? 'lineTo' : 'moveTo'](x * 1.05, y * 1.05);
      }
      ink.fill();
      return sheet;
    });
    // Quầng sáng sau trái tim và vùng tối giữa lòng để đọc chữ
    const halo = doc.createElement('canvas');
    halo.width = halo.height = 256;
    const mist = halo.getContext('2d')!;
    const paintMist = (radius: number, stops: [number, string][], y = 128) => {
      const light = mist.createRadialGradient(128, y, 0, 128, y, radius);
      stops.forEach(([at, color]) => light.addColorStop(at, color));
      mist.fillStyle = light;
      mist.fillRect(0, 0, 256, 256);
    };
    paintMist(76, [[0, 'rgba(10,3,6,.86)'], [0.62, 'rgba(10,3,6,.7)'], [1, 'rgba(10,3,6,0)']], 118);
    paintMist(126, [[0, 'rgba(255,30,30,.05)'], [0.24, 'rgba(255,30,30,.05)'], [0.62, 'rgba(255,30,30,.2)'], [1, 'rgba(255,20,30,0)']]);
    const scouts = Array.from({ length: 58 }, (_, i) => ({ a: Math.random() * 6.28, d: 0.25 + Math.random() * 0.85, at: (i / 58) * Math.PI * 2, size: 0.6 + Math.random() * 0.8, p: Math.random() * 6.28, look: i % 5 }));
    // Các tim nhỏ chia sáu nhóm, mỗi nhóm trôi và lấp lánh cùng nhau
    const groups = 6;
    const ring = Array.from({ length: 460 }, (_, i) => {
      const inward = Math.random() ** 2.2;
      const [hx, hy] = heartAt((i / 460) * Math.PI * 2 + Math.random() * 0.03);
      return { hx, hy, k: 1.03 - inward * 0.22 + (Math.random() - 0.5) * 0.03, size: (0.55 + Math.random() * 0.75) * (1 - inward * 0.45), team: Math.floor(Math.random() * groups), wait: Math.random() * 0.5, look: Math.floor(Math.random() * 5) };
    });
    const held = Array.from({ length: groups }, () => doc.createElement('canvas'));
    let heldWidth = 0;
    return ({ w, h, t }) => {
      const time = still ? 99 : t;
      pen.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      // Canvas rộng gấp 1,7 lần khung chữ ở giữa
      const unit = (Math.min(w, h) / 1.7) * 0.0288;
      const lit = smooth((time - 3.7) / 0.9);
      const beat = 1 + 0.035 * Math.max(0, Math.sin(t * 5.2)) ** 6 + 0.02 * Math.max(0, Math.sin(t * 5.2 - 0.9)) ** 6;
      if (lit) {
        const side = unit * 51 * beat;
        pen.globalAlpha = lit;
        pen.drawImage(halo, cx - side / 2, cy - side / 2, side, side);
      }
      if (time < 3.9) {
        const out = 1 - (1 - Math.min(1, time / 0.9)) ** 3;
        const join = smooth((time - 1.35) / 1.25);
        const shrink = 1 - smooth((time - 3) / 0.5);
        for (const s of scouts) {
          const swirl = s.a + time * 0.35 + join * 1.6;
          const [hx, hy] = heartAt(s.at);
          const x = Math.cos(swirl) * s.d * out * unit * 25 * (1 - join) + hx * unit * 0.62 * join;
          const y = Math.sin(swirl) * s.d * out * unit * 25 * (1 - join) + hy * unit * 0.62 * join;
          const size = unit * 5.4 * s.size;
          pen.globalAlpha = Math.min(1, time / 0.25) * shrink * (0.75 + 0.25 * Math.sin(t * 7 + s.p));
          pen.drawImage(embers[s.look], cx + x - size / 2, cy + y - size / 2, size, size);
        }
      }
      if (time > 3.6) {
        const formed = time > 5.05;
        const drift = (team: number) => [Math.sin(t * 1.3 + team * 1.7) * unit * 0.24, Math.cos(t * 1.1 + team * 2.3) * unit * 0.24, 0.74 + 0.26 * Math.sin(t * 4 + team * 1.05)];
        if (formed && heldWidth !== w) {
          heldWidth = w;
          held.forEach((sheet, team) => {
            sheet.width = canvas.width;
            sheet.height = canvas.height;
            const copy = sheet.getContext('2d')!;
            copy.scale(canvas.width / w, canvas.height / h);
            for (const bit of ring) {
              if (bit.team !== team) continue;
              const size = unit * 4.3 * bit.size;
              copy.drawImage(embers[bit.look], cx + bit.hx * unit * bit.k - size / 2, cy + bit.hy * unit * bit.k - size / 2, size, size);
            }
          });
        }
        for (let team = 0; team < groups; team++) {
          const [dx, dy, glow] = drift(team);
          if (formed) {
            pen.globalAlpha = glow;
            pen.drawImage(held[team], cx - cx * beat + dx, cy - cy * beat + dy, w * beat, h * beat);
            continue;
          }
          for (const bit of ring) {
            if (bit.team !== team) continue;
            const k = smooth((time - 3.7 - bit.wait) / 0.75);
            if (!k) continue;
            const r = unit * bit.k * (0.62 + 0.38 * k) * beat;
            const size = unit * 4.3 * bit.size * beat;
            pen.globalAlpha = k * glow;
            pen.drawImage(embers[bit.look], cx + bit.hx * r + dx - size / 2, cy + bit.hy * r + dy - size / 2, size, size);
          }
        }
      }
      pen.globalAlpha = 1;
    };
  }, still);
  return <canvas ref={ref} className="ml-embers" aria-hidden="true" />;
}
