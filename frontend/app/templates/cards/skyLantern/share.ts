import { loadImage, shareImage, toBlob, wrap } from '../festive/share';
import type { Wish } from './wishes';
import { art } from './parts';
const width = 1080;
const height = 1350;
async function drawWish(doc: Document, wish: Wish, greeting: string): Promise<Blob> {
  const names = ['sky', 'lit', 'leap', 'cloud', wish.key, 'skyRound', 'skyTall', 'skyTilt', 'skyLow'];
  const [images] = await Promise.all([Promise.all(names.map((name) => loadImage(art(name)))), doc.fonts.load("700 76px 'Night Script'", greeting + wish.name + wish.short), doc.fonts.load("600 40px 'Be Vietnam Pro'", wish.blessing)]);
  const [sky, lantern, goat, cloud, tag, ...small] = images;
  const canvas = doc.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext('2d');
  if (!pen) throw new Error('canvas');
  pen.drawImage(sky, 0, 0, width, (width * sky.naturalHeight) / sky.naturalWidth);
  const put = (image: HTMLImageElement, x: number, y: number, w: number) => pen.drawImage(image, x - w / 2, y, w, (w * image.naturalHeight) / image.naturalWidth);
  const halo = pen.createRadialGradient(540, 590, 60, 540, 590, 440);
  halo.addColorStop(0, 'rgba(255,190,80,.5)');
  halo.addColorStop(1, 'rgba(255,170,60,0)');
  pen.fillStyle = halo;
  pen.fillRect(0, 120, width, 940);
  put(small[0], 168, 300, 118);
  put(small[1], 908, 250, 92);
  put(small[2], 330, 520, 74);
  put(small[3], 948, 640, 108);
  put(lantern, 540, 372, 330);
  pen.fillStyle = 'rgba(255,214,120,.62)';
  pen.beginPath();
  pen.arc(540, 542, 50, 0, Math.PI * 2);
  pen.fill();
  put(tag, 726, 640, 112);
  put(cloud, 222, 800, 250);
  put(goat, 222, 566, 206);
  const shade = pen.createLinearGradient(0, 840, 0, 1000);
  shade.addColorStop(0, 'rgba(4,16,44,0)');
  shade.addColorStop(1, 'rgba(4,16,44,.86)');
  pen.fillStyle = shade;
  pen.fillRect(0, 840, width, height - 840);
  pen.textAlign = 'center';
  pen.fillStyle = '#4a2a08';
  pen.font = "700 42px 'Night Script',cursive";
  pen.fillText(wish.short, 541, 556);
  pen.fillStyle = '#f6d484';
  pen.font = "700 23px 'Night Script',cursive";
  pen.fillText(wish.name, 726, 814);
  pen.shadowColor = 'rgba(2,10,30,.9)';
  pen.shadowBlur = 14;
  pen.font = "700 78px 'Night Script',cursive";
  pen.fillText(`Ước ${wish.name}`, 540, 1010);
  pen.fillStyle = '#fff3d6';
  pen.font = "600 36px 'Be Vietnam Pro',system-ui,sans-serif";
  let y = 1078;
  for (const line of wrap(pen, wish.blessing, 880)) {
    pen.fillText(line, 540, y);
    y += 54;
  }
  pen.fillStyle = '#f3c35a';
  pen.font = "700 46px 'Night Script',cursive";
  wrap(pen, greeting, 940)
    .slice(0, 2)
    .forEach((line, i, all) => pen.fillText(line, 540, 1298 - (all.length - 1 - i) * 54));
  return toBlob(canvas);
}
export async function shareWish(doc: Document, wish: Wish, greeting: string) {
  const blob = await drawWish(doc, wish, greeting).catch(() => null);
  return shareImage({ blob, text: `Mình Vừa Thả Một Ngọn Đèn Ước ${wish.name}. ${wish.blessing}`, title: `Đèn Ước ${wish.name}`, fileName: 'denUocDauNam.jpg', noun: 'Ảnh Đèn Ước' });
}