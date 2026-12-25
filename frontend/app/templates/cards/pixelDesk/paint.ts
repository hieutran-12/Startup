import type { Paint } from '../party/kit';

export const asset = (name: string) => `/templates/pixelDesk/${name}.webp`;

// Mỗi loài: tên tệp, độ lớn, góc nghiêng tối đa (bông nhìn nghiêng chỉ lắc nhẹ, bông nhìn thẳng xoay thoải mái)
const species: [string, number, number][] = [
  ['ranunculus-coral', 1.12, 180], ['dahlia-coral', 1, 180], ['hydrangea', 1.22, 24], ['rose', 1.1, 180], ['sunflower', 1.08, 180],
  ['peony', 1.16, 24], ['lily-white', 1.2, 30], ['dahlia-peach', 1.06, 180], ['iris', 1.12, 20], ['hibiscus-red', 1.12, 180],
  ['daisy', 0.86, 180], ['lotus', 1.12, 14], ['ranunculus', 0.98, 180], ['dahlia-fire', 0.98, 180], ['zinnia-gold', 0.94, 180],
  ['anemone', 1, 180], ['lily-gold', 1.12, 30], ['dahlia-pink', 1.02, 180], ['anemone-blue', 0.84, 180], ['hibiscus-gold', 1, 180],
  ['daisy-big', 0.94, 180], ['zinnia-lilac', 0.98, 180], ['pansy', 0.76, 20], ['lily-pink', 1.12, 40], ['peony-pink', 1.14, 180],
];
export const flowerNames = species.map(([name]) => `fl-${name}`);
// Thứ tự nở: tông san hô – đào lặp lại nhiều hơn để cả thảm nghiêng về màu ấm
const order = [0, 5, 2, 3, 6, 4, 1, 24, 8, 9, 10, 11, 0, 12, 3, 14, 1, 15, 2, 13, 5, 20, 7, 16, 24, 8, 9, 3, 0, 10, 18, 17, 19, 5, 6, 2, 13, 11, 3, 21, 4, 7, 12, 22, 0, 23, 3];

const noise = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const ease = (p: number) => 1 - (1 - p) ** 3;

type Bloom = { x: number; y: number; size: number; turn: number; kind: number; at: number };
// Hoa nở lan từ lòng phong bì ra tới bốn góc; bông nở xong được dán xuống lớp nền nên khung hình luôn nhẹ
export function gardenScene(images: HTMLImageElement[], origin: number, still: boolean): Paint {
  return (pen, _win, canvas) => {
    const doc = canvas.ownerDocument;
    const layer = doc.createElement('canvas');
    const under = layer.getContext('2d')!;
    const sprites = new Map<number, HTMLCanvasElement>();
    let blooms: Bloom[] = [];
    let done = 0;
    let size = 0;
    let ratio = 1;
    let extra = 0;
    let shape = '';
    // Bóng đổ mềm được vẽ sẵn cùng bông hoa để cả thảm có chiều sâu
    const sprite = (kind: number) => {
      const ready = sprites.get(kind);
      if (ready) return ready;
      const side = Math.round(size * species[kind][1] * ratio);
      const pad = Math.round(side * 0.12);
      const copy = doc.createElement('canvas');
      copy.width = copy.height = side + pad * 2;
      const ink = copy.getContext('2d')!;
      ink.shadowColor = 'rgba(96,34,30,.42)';
      ink.shadowBlur = pad * 0.8;
      ink.shadowOffsetY = pad * 0.34;
      ink.drawImage(images[kind], pad, pad, side, side);
      sprites.set(kind, copy);
      return copy;
    };
    const stamp = (to: CanvasRenderingContext2D, b: Bloom, p: number) => {
      const image = sprite(b.kind);
      const grow = 0.42 + 0.58 * ease(p);
      const side = (image.width / ratio) * b.size * grow;
      to.save();
      to.globalAlpha = Math.min(1, p * 1.7);
      to.translate(b.x, b.y);
      to.rotate(((b.turn - 26 * (1 - ease(p))) * Math.PI) / 180);
      to.drawImage(image, -side / 2, -side / 2, side, side);
      to.restore();
    };
    const plant = (w: number, h: number) => {
      size = Math.max(126, Math.min(330, Math.sqrt(w * h) * 0.285));
      const cx = w / 2;
      const cy = h * origin;
      const far = Math.hypot(w / 2, Math.max(cy, h - cy)) + size * 0.1;
      const count = Math.min(120, Math.round((Math.PI * far * far) / (size * size * 0.2)));
      blooms = Array.from({ length: count }, (_, i) => {
        const ring = Math.sqrt((i + 0.4) / count);
        const angle = i * 2.39996 + 1.1;
        const kind = order[i % order.length];
        const tilt = species[kind][2];
        return {
          x: cx + Math.cos(angle) * ring * far + (noise(i) - 0.5) * size * 0.3,
          y: cy + Math.sin(angle) * ring * far + (noise(i + 90) - 0.5) * size * 0.3,
          size: 0.86 + noise(i + 40) * 0.34,
          turn: (noise(i + 7) * 2 - 1) * tilt,
          kind,
          at: ring ** 1.25 * 2.7 + noise(i + 3) * 0.25,
        };
      }).filter((b) => b.x > -size * 0.7 && b.x < w + size * 0.7 && b.y > -size * 0.7 && b.y < h + size * 0.7);
      blooms.sort((a, b) => a.at - b.at);
    };
    return ({ w, h, t }) => {
      if (shape !== `${w}x${h}`) {
        shape = `${w}x${h}`;
        ratio = canvas.width / w;
        layer.width = canvas.width;
        layer.height = canvas.height;
        under.setTransform(ratio, 0, 0, ratio, 0, 0);
        sprites.clear();
        done = 0;
        extra = 0;
        plant(w, h);
      }
      const span = 1.15;
      while (done < blooms.length && (still || t - blooms[done].at >= span)) stamp(under, blooms[done++], 1);
      // Khi thảm đã kín, thỉnh thoảng một bông mới lại nở chồng lên
      const last = blooms[blooms.length - 1];
      if (!still && last && t > last.at + 0.7 + extra * 0.55 && extra < 60) {
        extra += 1;
        const kind = order[(extra * 7 + 5) % order.length];
        blooms.push({ x: noise(extra + 200) * w, y: noise(extra + 300) * h, size: 0.8 + noise(extra) * 0.3, turn: (noise(extra + 5) * 2 - 1) * species[kind][2], kind, at: t });
      }
      pen.clearRect(0, 0, w, h);
      pen.drawImage(layer, 0, 0, w, h);
      for (let i = done; i < blooms.length && blooms[i].at < t; i++) stamp(pen, blooms[i], Math.min(1, (t - blooms[i].at) / span));
    };
  };
}

export type Tag = { paper: string; fold: string; rim: string; lit: string; hi: string; ink: string; low: string };
const dark = '#2a1230';
// Biển ruy-băng vẽ trên lưới điểm ảnh nhỏ rồi phóng lên: chữ nào cũng có viền, cạnh sáng và chân đổ bóng, kể cả chữ có dấu
export function drawTag(canvas: HTMLCanvasElement, text: string, tone: Tag) {
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  if (!pen) return;
  const font = '700 40px Handjet, "Be Vietnam Pro", monospace';
  const spread = () => {
    pen.font = font;
    if ('letterSpacing' in pen) pen.letterSpacing = '2px';
  };
  spread();
  const tall = 58;
  const side = 20;
  const wide = Math.ceil(pen.measureText(text).width) + side * 2 + 8;
  canvas.width = wide + 5;
  canvas.height = tall + 5;
  spread();
  pen.fillStyle = '#000';
  pen.fillText(text, side + 5, 41);
  const mask = pen.getImageData(0, 0, canvas.width, canvas.height).data;
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < canvas.width && y < canvas.height && mask[(y * canvas.width + x) * 4 + 3] > 112;
  pen.clearRect(0, 0, canvas.width, canvas.height);
  const dot = (x: number, y: number, color: string) => {
    pen.fillStyle = color;
    pen.fillRect(x, y, 1, 1);
  };
  // Hai đầu ruy-băng cắt răng cưa so le
  const cut = (y: number) => Math.round(2.6 + 2.6 * Math.sin((y / tall) * Math.PI * 3.2 + 0.4) + (y % 3 === 0 ? 1 : 0));
  const inside = (x: number, y: number) => y >= 0 && y < tall && x >= cut(y) && x < wide - cut(tall - y);
  for (let y = 0; y < tall; y++) for (let x = 0; x < wide; x++) if (inside(x, y)) dot(x + 4, y + 4, 'rgba(42,18,58,.42)');
  for (let y = 0; y < tall; y++)
    for (let x = 0; x < wide; x++) {
      if (!inside(x, y)) continue;
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
      const flap = x < side - 4 || x >= wide - side + 4;
      const crease = x === side - 4 || x === wide - side + 3;
      dot(x, y, edge ? dark : y < 3 ? tone.lit : y >= tall - 5 || crease ? tone.rim : flap ? tone.fold : tone.paper);
    }
  for (let y = 0; y < tall; y++)
    for (let x = 0; x < wide; x++) {
      if (on(x, y)) {
        const top = !on(x, y - 1) || !on(x - 1, y);
        dot(x, y, top ? tone.hi : !on(x, y + 1) || !on(x, y + 2) || !on(x + 1, y) ? tone.low : tone.ink);
      } else if (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1) || on(x, y - 2) || on(x - 1, y - 1) || on(x, y - 3)) dot(x, y, dark);
    }
}
