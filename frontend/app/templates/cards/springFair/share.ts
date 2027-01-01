import { loadImage, shareImage, toBlob, wrap } from '../festive/share';
import type { Fortune } from './fortunes';
import { art } from './parts';
const width = 1080;
const height = 1350;
export async function drawResult(doc: Document, fortune: Fortune, wish: string, title: string): Promise<Blob> {
  const names = ['stage', 'rollPaper', 'rollTop', 'rollEnd', fortune.pose, fortune.charm, 'coin'];
  const [images] = await Promise.all([Promise.all(names.map((name) => loadImage(art(name)))), doc.fonts.load("76px 'Fair Script'", fortune.name), doc.fonts.load("800 40px 'Playfair Display'", title)]);
  const [stage, paper, top, end, goat, charm, coin] = images;
  const canvas = doc.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext('2d');
  if (!pen) throw new Error('canvas');
  const rise = (width * stage.naturalHeight) / stage.naturalWidth;
  pen.drawImage(stage, 0, height - rise, width, rise);
  const put = (image: HTMLImageElement, x: number, y: number, w: number) => pen.drawImage(image, x - w / 2, y, w, (w * image.naturalHeight) / image.naturalWidth);
  const sheet = 860;
  const tall = 800;
  pen.save();
  pen.shadowColor = 'rgba(90,10,5,.45)';
  pen.shadowBlur = 40;
  pen.shadowOffsetY = 20;
  pen.drawImage(paper, width / 2 - sheet / 2, 330, sheet, tall);
  pen.restore();
  const goatHeight = 330;
  put(goat, width / 2, 40, (goatHeight * goat.naturalWidth) / goat.naturalHeight);
  put(charm, width / 2 + 215, 190, 120);
  put(top, width / 2, 300, sheet);
  put(end, width / 2, 330 + tall - 12, sheet);
  pen.textAlign = 'center';
  pen.fillStyle = '#8a5a1e';
  pen.font = "800 34px 'Playfair Display',Georgia,serif";
  pen.fillText(title.toLocaleUpperCase('vi'), width / 2, 480);
  pen.fillStyle = '#b01d17';
  pen.font = "78px 'Fair Script','Playfair Display',cursive";
  let y = 570;
  for (const line of wrap(pen, fortune.name, 600)) {
    pen.fillText(line, width / 2, y);
    y += 84;
  }
  for (let i = 0; i < 5; i += 1) {
    pen.globalAlpha = i < fortune.stars ? 1 : 0.22;
    put(coin, width / 2 + (i - 2) * 62, y - 48, 50);
  }
  pen.globalAlpha = 1;
  y += 64;
  pen.fillStyle = '#4a1a12';
  pen.font = "600 35px 'Be Vietnam Pro',system-ui,sans-serif";
  for (const line of wrap(pen, fortune.verdict, 560)) {
    pen.fillText(line, width / 2, y);
    y += 50;
  }
  pen.fillStyle = '#9a1c16';
  pen.font = "700 30px 'Be Vietnam Pro',system-ui,sans-serif";
  y += 18;
  for (const line of wrap(pen, fortune.advice, 540)) {
    pen.fillText(line, width / 2, y);
    y += 42;
  }
  pen.fillStyle = '#fff3d2';
  pen.font = "40px 'Fair Script','Playfair Display',cursive";
  pen.shadowColor = 'rgba(110,10,5,.9)';
  pen.shadowBlur = 12;
  wrap(pen, wish, 940)
    .slice(0, 2)
    .forEach((line, i) => pen.fillText(line, width / 2, 1270 + i * 48));
  return toBlob(canvas);
}
export async function shareResult(doc: Document, fortune: Fortune, wish: string, title: string): Promise<string | null> {
  const blob = await drawResult(doc, fortune, wish, title).catch(() => null);
  return shareImage({ blob, text: `Mình Bốc Được Quẻ ${fortune.name.replace(/^Quẻ /, '')}: ${fortune.verdict}`, title: fortune.name, fileName: 'queDauNam.jpg', noun: 'Ảnh Quẻ' });
}