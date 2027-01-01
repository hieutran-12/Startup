import { type GiftAccount, CRC16, bankName, plainName } from './VietQR';
type Tags = Record<string, string>;
const sizes = [1000, 1600, 600];
const napas = 'A000000727';
function tagsOf(text: string): Tags {
  const tags: Tags = {};
  for (let at = 0; at < text.length; ) {
    const length = Number(text.slice(at + 2, at + 4));
    if (!/^\d{4}$/.test(text.slice(at, at + 4)) || at + 4 + length > text.length) return {};
    tags[text.slice(at, at + 2)] = text.slice(at + 4, at + 4 + length);
    at += 4 + length;
  }
  return tags;
}
export function accountFrom(code: string): GiftAccount | null {
  const text = code.trim();
  if (CRC16(text.slice(0, -4)) !== text.slice(-4).toUpperCase()) return null;
  const tags = tagsOf(text);
  const receiver = tagsOf(tags['38'] ?? '');
  const { '00': BIN = '', '01': number = '' } = tagsOf(receiver['01'] ?? '');
  if (receiver['00'] !== napas || receiver['02'] === 'QRIBFTTC' || !bankName(BIN) || !/^[A-Za-z0-9]{4,19}$/.test(number)) return null;
  return { BIN, number, holder: plainName(tags['59'] ?? '').toUpperCase().slice(0, 60) };
}
async function load(file: File) {
  const URLOfFile = URL.createObjectURL(file);
  const image = new Image();
  image.src = URLOfFile;
  try {
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(URLOfFile);
  }
}
export async function readQR(file: File): Promise<string | null> {
  const [image, { default: jsQR }] = await Promise.all([load(file), import('jsqr')]);
  const longest = Math.max(image.naturalWidth, image.naturalHeight);
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  if (!pen || !longest) return null;
  for (const size of sizes) {
    const scale = Math.min(size / longest, 3);
    const [w, h] = [image.naturalWidth * scale, image.naturalHeight * scale].map(Math.round);
    const edge = Math.round(size / 20);
    canvas.width = w + edge * 2;
    canvas.height = h + edge * 2;
    pen.fillStyle = '#fff';
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(image, edge, edge, w, h);
    const found = jsQR(pen.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height);
    if (found?.data) return found.data;
  }
  return null;
}