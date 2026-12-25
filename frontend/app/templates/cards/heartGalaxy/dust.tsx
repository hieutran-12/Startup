'use client';
import { useEffect, useRef } from 'react';
import { usePaint } from '../party/kit';

export const asset = (name: string) => `/templates/heartGalaxy/${name}.webp`;
export type Stage = 'ring' | 'wish' | 'name' | 'cake' | 'photo' | 'gone';

type Spot = { x: number; y: number; r: number; g: number; b: number };
type Area = { w: number; h: number; doc: Document; cake: HTMLImageElement | null; words: string };
const cakeRatio = 960 / 915;
// Vị trí các ngọn nến trong ảnh bánh, tính theo tỉ lệ
const flames = [[0.295, 0.257, 0.8], [0.428, 0.202, 1], [0.469, 0.317, 0.95], [0.55, 0.224, 1.1], [0.682, 0.246, 0.75], [0.717, 0.279, 0.9]];
const cakeBox = (w: number, h: number) => {
  const width = Math.min(w * 1.06, h * 0.7, 660);
  return { x: (w - width) / 2, y: h * 0.47 - width / cakeRatio / 2, width, height: width / cakeRatio };
};

function rowsOf(pen: CanvasRenderingContext2D, text: string, room: number) {
  const rows: string[] = [];
  for (const word of text.trim().split(/ +/)) {
    const last = rows[rows.length - 1];
    if (last && pen.measureText(`${last} ${word}`).width < room) rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(word);
  }
  return rows;
}

// Mỗi hình là một danh sách điểm đích kèm màu; xếp theo hàng ngang để lúc đổi hình hạt trượt thành từng vệt
function spotsOf(stage: Stage, { w, h, doc, cake, words }: Area, count: number): Spot[] {
  const dust = (): Spot => {
    const soft = Math.random();
    return { x: Math.random() * w, y: Math.random() * h, r: 150 + soft * 105, g: 34 + soft * 100, b: 96 + soft * 110 };
  };
  if (stage === 'ring' || stage === 'gone' || (stage === 'photo' && !cake)) return Array.from({ length: count }, dust);
  const sheet = doc.createElement('canvas');
  sheet.width = Math.round(w);
  sheet.height = Math.round(h);
  const pen = sheet.getContext('2d', { willReadFrequently: true })!;
  const photo = stage === 'cake' || stage === 'photo';
  if (photo && cake) {
    const box = cakeBox(w, h);
    pen.drawImage(cake, box.x, box.y, box.width, box.height);
  } else {
    let size = Math.min(w * 0.23, h * 0.17, 168);
    let rows: string[] = [];
    for (; size > 18; size *= 0.94) {
      pen.font = `400 ${size}px "Galaxy Display", "Playfair Display", Georgia, serif`;
      rows = rowsOf(pen, words, w * 0.86);
      if (rows.length <= (words.length < 12 ? 1 : words.length < 26 ? 2 : 4) && rows.every((row) => pen.measureText(row).width < w * 0.88)) break;
    }
    // Chia chữ cho các dòng dài gần bằng nhau
    for (let room = w * 0.86; room > w * 0.2; room *= 0.96) {
      const even = rowsOf(pen, words, room);
      if (even.length > rows.length) break;
      rows = even;
    }
    const lead = size * 1.24;
    const paint = pen.createLinearGradient(w * 0.1, h * 0.3, w * 0.9, h * 0.62);
    paint.addColorStop(0, 'rgb(255,72,140)');
    paint.addColorStop(0.5, 'rgb(255,42,176)');
    paint.addColorStop(1, 'rgb(255,104,130)');
    pen.fillStyle = paint;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    rows.forEach((row, i) => pen.fillText(row, w / 2, h * 0.46 + (i - (rows.length - 1) / 2) * lead));
  }
  const data = pen.getImageData(0, 0, sheet.width, sheet.height).data;
  const hits: number[] = [];
  for (let at = 0; at < sheet.width * sheet.height; at++) {
    const k = at * 4;
    // Ảnh: vùng càng sáng càng nhiều hạt
    if (photo ? data[k + 3] > 20 + Math.random() * 200 : data[k + 3] > 120) hits.push(at);
  }
  if (!hits.length) return Array.from({ length: count }, dust);
  const spots = Array.from({ length: count }, (_, i): Spot => {
    if (i % 26 === 0) return dust();
    const at = hits[Math.floor(((i + Math.random()) / count) * hits.length)];
    const k = at * 4;
    return { x: (at % sheet.width) + Math.random() - 0.5, y: Math.floor(at / sheet.width) + Math.random() - 0.5, r: data[k], g: data[k + 1], b: data[k + 2] };
  });
  return spots.sort((a, b) => a.y - b.y);
}

// Bảng sin tính sẵn: hàng vạn hạt mỗi khung hình nên tra bảng nhanh hơn gọi Math.sin
const waves = new Float32Array(2048);
for (let i = 0; i < 2048; i++) waves[i] = Math.sin((i / 2048) * Math.PI * 2);
const pace = 2048 / (Math.PI * 2);
const sin = (a: number) => waves[(a * pace) & 2047];
const cos = (a: number) => waves[(a * pace + 512) & 2047];
const smooth = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * k * (k * (k * 6 - 15) + 10));

// Bụi sao: hạt được ghi thẳng vào điểm ảnh nên hàng vạn hạt vẫn nhẹ
export function Dust({ stage, wish, name, held, still }: { stage: Stage; wish: string; name: string; held: boolean; still: boolean }) {
  const want = useRef({ stage, wish, name, held });
  useEffect(() => {
    want.current = { stage, wish, name, held };
  }, [stage, wish, name, held]);
  const ref = usePaint((pen, win, canvas) => {
    const doc = canvas.ownerDocument;
    const layer = doc.createElement('canvas');
    const ink = layer.getContext('2d')!;
    const glow = doc.createElement('canvas');
    const haze = glow.getContext('2d')!;
    const cake = new win.Image();
    cake.src = asset('cake');
    let ready = false;
    const fonts = doc.fonts;
    Promise.all([wish, name].map((text) => fonts.load('80px "Galaxy Display"', text || 'A'))).then(
      () => (ready = true),
      () => (ready = true),
    );
    let pixels: ImageData | null = null;
    let words32 = new Uint32Array(0);
    let count = 0;
    // x, y đang vẽ · x, y lúc bắt đầu · x, y đích · màu đầu · màu đích · độ trễ · pha
    let P = new Float32Array(0);
    const step = 15;
    let shown = '';
    let since = 0;
    let clock = 0;
    let turn = 0;
    let lit = 0;
    return ({ w, h, t, dt }) => {
      const { stage, wish, name, held } = want.current;
      const q = w < 700 ? Math.min(1.35, win.devicePixelRatio || 1) : 1;
      clock += dt;
      if (!pixels || layer.width !== Math.round(w * q) || layer.height !== Math.round(h * q)) {
        layer.width = Math.round(w * q);
        layer.height = Math.round(h * q);
        glow.width = Math.ceil(w / 7);
        glow.height = Math.ceil(h / 7);
        pixels = ink.createImageData(layer.width, layer.height);
        words32 = new Uint32Array(pixels.data.buffer);
        shown = '';
      }
      if (!count) {
        count = w < 700 ? 10500 : 22000;
        P = new Float32Array(count * step);
        for (let i = 0; i < count; i++) {
          P[i * step] = Math.random() * w;
          P[i * step + 1] = Math.random() * h;
          P[i * step + 13] = Math.random() * 6.28;
          P[i * step + 14] = Math.random() * 2 - 1;
        }
      }
      const text = stage === 'wish' ? wish : stage === 'name' ? name : '';
      const key = `${stage}|${w}x${h}|${text}|${ready}|${cake.naturalWidth}`;
      if (key !== shown) {
        const fresh = shown.split('|')[0] !== stage;
        shown = key;
        if (fresh) since = clock;
        const spots = spotsOf(stage, { w, h, doc, cake: cake.naturalWidth ? cake : null, words: text }, count);
        for (let i = 0; i < count; i++) {
          const at = i * step;
          const spot = spots[i];
          P[at + 2] = P[at];
          P[at + 3] = P[at + 1];
          P[at + 4] = spot.x;
          P[at + 5] = spot.y;
          for (let c = 0; c < 3; c++) P[at + 6 + c] = P[at + 9 + c];
          P[at + 9] = spot.r;
          P[at + 10] = spot.g;
          P[at + 11] = spot.b;
          P[at + 12] = Math.random() * 0.35;
        }
      }
      const age = still ? 9 : clock - since;
      turn += dt * (held ? 2.6 : 0.22);
      words32.fill(0);
      const W = layer.width;
      const H = layer.height;
      const cx = w / 2;
      const cy = h * 0.45;
      const ringR = Math.min(w, h) * 0.27;
      const mix = still || stage === 'wish' ? 1 : smooth(age / 0.9);
      for (let i = 0; i < count; i++) {
        const at = i * step;
        const phase = P[at + 13];
        let x: number;
        let y: number;
        let shine = 0.7 + 0.3 * sin(t * (1.6 + (i % 7) * 0.35) + phase);
        if (stage === 'ring') {
          // Vòng bụi xoáy: ba lớp dày mỏng khác nhau, càng xa tâm càng thưa
          const kind = i % 20;
          const lane = P[at + 14];
          const far = lane * lane * lane;
          const pull = held ? 0.8 : 1;
          const R = kind < 9 ? ringR * pull * (1 + (far * 0.8 + lane * 0.2) * 0.55) : kind < 16 ? ringR * (0.2 + Math.abs(lane) * 1.75) : ringR * (0.6 + Math.abs(lane) * 3.6);
          const a = phase + turn * (ringR / (R + ringR * 0.45)) * 1.4;
          const tx = cx + cos(a) * R + sin(t * 0.9 + i) * 5;
          const ty = cy + sin(a) * R * 0.98 + cos(t * 0.7 + i * 1.7) * 5;
          const k = still ? 1 : Math.min(1, age / 1.6);
          x = P[at + 2] + (tx - P[at + 2]) * smooth(k);
          y = P[at + 3] + (ty - P[at + 3]) * smooth(k);
          shine *= kind < 9 ? 1.15 : 0.85;
        } else if (stage === 'gone') {
          // Tan ra rồi trôi lên như tàn lửa
          const k = smooth((age - P[at + 12] * 1.6) / 1.7);
          x = P[at + 2] + (P[at + 4] - P[at + 2]) * k + sin(age * 1.3 + phase) * 16 * k;
          y = P[at + 3] + (P[at + 5] - P[at + 3]) * k * 0.8 - age * age * 9 * (0.4 + (i % 5) * 0.2);
          shine *= Math.max(0, 1 - Math.max(0, age - 0.5) / 1.9 - (i % 9) * 0.03);
        } else {
          const cut = age - P[at + 12];
          if (stage === 'wish' && !still && age < 1.25) {
            // Nén thành đám mây đặc trước khi bung thành chữ
            const k = smooth(age / 0.7);
            const far = Math.abs(P[at + 14]);
            const R = ringR * (far * 0.75 + far ** 6 * (0.25 + (P[at + 12] / 0.35) * 0.9));
            const bx = cx + cos(phase + age * 1.6) * R;
            const by = cy + sin(phase + age * 1.6) * R;
            const out = smooth((age - 0.62 - P[at + 12] * 0.3) / 0.52);
            x = P[at + 2] + (bx - P[at + 2]) * k;
            y = P[at + 3] + (by - P[at + 3]) * k;
            x += (P[at + 4] - x) * out;
            y += (P[at + 5] - y) * out;
          } else if (stage === 'wish') {
            x = P[at + 4];
            y = P[at + 5];
          } else {
            const kx = smooth(cut / 0.95);
            const ky = smooth(cut / 0.6);
            x = P[at + 2] + (P[at + 4] - P[at + 2]) * kx;
            y = P[at + 3] + (P[at + 5] - P[at + 3]) * ky;
          }
          if (stage === 'photo') shine *= Math.max(0.12, 1 - age / 1.4);
          else x += sin(t * 2.2 + phase) * 0.55;
        }
        P[at] = x;
        P[at + 1] = y;
        const px = (x * q) | 0;
        const py = (y * q) | 0;
        if (px < 0 || py < 0 || px >= W - 2 || py >= H - 2) continue;
        
        const r = (P[at + 6] + (P[at + 9] - P[at + 6]) * mix) * shine;
        const g = (P[at + 7] + (P[at + 10] - P[at + 7]) * mix) * shine;
        const b = (P[at + 8] + (P[at + 11] - P[at + 8]) * mix) * shine;
        const big = i % 37 === 0 ? 1 : 0;
        const lift = big ? 70 : 0;
        const colour = (255 << 24) | (Math.min(255, b + lift) << 16) | (Math.min(255, g + lift) << 8) | Math.min(255, r + lift);
        const spot = py * W + px;
        words32[spot] = colour;
        if (q > 1 || big || stage !== 'ring') words32[spot + 1] = colour;
        if (big || (stage !== 'ring' && stage !== 'gone')) {
          words32[spot + W] = colour;
          words32[spot + W + 1] = colour;
        }
      }
      ink.putImageData(pixels, 0, 0);
      haze.clearRect(0, 0, glow.width, glow.height);
      haze.drawImage(layer, 0, 0, glow.width, glow.height);
      pen.globalCompositeOperation = 'source-over';
      pen.clearRect(0, 0, w, h);
      pen.globalCompositeOperation = 'lighter';
      pen.globalAlpha = stage === 'photo' ? 0.25 : 0.85;
      pen.drawImage(glow, 0, 0, w, h);
      pen.globalAlpha = 1;
      pen.drawImage(layer, 0, 0, w, h);
      lit = still && stage === 'photo' ? 1 : Math.max(0, Math.min(1, lit + (stage === 'photo' ? dt / 1.3 : -dt / 0.5)));
      if (lit && cake.naturalWidth) {
        const box = cakeBox(w, h);
        pen.globalCompositeOperation = 'source-over';
        pen.globalAlpha = lit;
        pen.drawImage(cake, box.x, box.y, box.width, box.height);
        pen.globalCompositeOperation = 'lighter';
        flames.forEach(([fx, fy, size], i) => {
          const beat = 0.5 + 0.22 * Math.sin(t * (9 + i) + i * 2) + 0.16 * Math.sin(t * (17 + i * 1.7) + i) + 0.12 * Math.sin(t * 5.1 + i * 3);
          const R = box.width * 0.13 * size * (0.9 + beat * 0.25);
          const x = box.x + fx * box.width;
          const y = box.y + fy * box.height;
          const light = pen.createRadialGradient(x, y, 0, x, y, R);
          light.addColorStop(0, `rgba(255,190,110,${0.5 * beat * lit})`);
          light.addColorStop(0.35, `rgba(255,120,50,${0.17 * beat * lit})`);
          light.addColorStop(1, 'rgba(255,80,40,0)');
          pen.globalAlpha = 1;
          pen.fillStyle = light;
          pen.fillRect(x - R, y - R, R * 2, R * 2);
        });
        pen.globalAlpha = 1;
      }
    };
  }, still);
  return <canvas ref={ref} className="hg-dust" aria-hidden="true" />;
}

// Nền sao thưa trôi rất chậm, sống suốt thiệp
export function Stars() {
  const ref = usePaint((pen) => {
    const stars = Array.from({ length: 130 }, (_, i) => ({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, p: Math.random() * 6.28, c: i % 5 }));
    return ({ w, h, t }) => {
      pen.clearRect(0, 0, w, h);
      for (const star of stars) {
        const y = (((star.y - t * 0.006 * star.z) % 1) + 1) % 1;
        pen.globalAlpha = star.z * (0.3 + 0.45 * Math.sin(t * star.z * 1.8 + star.p) ** 2);
        pen.fillStyle = star.c === 0 ? '#ff8fc4' : star.c === 1 ? '#ffd9b8' : '#fff4fa';
        const size = star.z * 1.7;
        pen.fillRect(star.x * w, y * h, size, size);
      }
      pen.globalAlpha = 1;
    };
  });
  return <canvas ref={ref} className="hg-stars" aria-hidden="true" />;
}
