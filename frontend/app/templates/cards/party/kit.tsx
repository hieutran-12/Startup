'use client';
import { type ComponentType, type ReactNode, type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import type { CardData, CardMeta } from '../kit';
import type { ScreenProps, Words } from '../journey/hooks';

// Đồ dùng chung của các mẫu dựng theo video tham khảo

export const art = (name: string) => `/templates/party/${name}.webp`;

export function copy(rows: [key: string, label: string, text: string][]): Pick<CardMeta, 'texts' | 'labels'> {
  return { texts: Object.fromEntries(rows.map(([key, , text]) => [key, text])), labels: Object.fromEntries(rows.map(([key, label]) => [key, label])) };
}

export const linesOf = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean);

export type Photo = { ID: string; src: string; caption: string; own: boolean };
// Ảnh của người dùng; chỗ còn trống mượn hình tĩnh vật để thiệp không bị khuyết
export function photosOf(d: CardData, least: number): Photo[] {
  const shots = d.shots.length ? d.shots : d.photos.map((src) => ({ ID: '', src, caption: '' }));
  const own = shots.filter((shot) => shot.src).map((shot) => ({ ...shot, own: true }));
  const spare = Array.from({ length: Math.max(0, least - own.length) }, (_, i) => ({ ID: '', src: art(`memory${(own.length + i) % 4}`), caption: d.shots.find((shot) => !shot.src && shot.caption && d.shots.indexOf(shot) === own.length + i)?.caption ?? '', own: false }));
  return [...own, ...spare];
}

export type Paint = (pen: CanvasRenderingContext2D, win: Window & typeof globalThis, canvas: HTMLCanvasElement) => (frame: { w: number; h: number; t: number; dt: number }) => void;
// Canvas tự khớp kích thước, chạy theo nhịp khung hình của iframe và tự dừng khi rời màn
export function usePaint(paint: Paint, still = false): RefObject<HTMLCanvasElement | null> {
  const ref = useRef<HTMLCanvasElement>(null);
  const latest = useRef(paint);
  latest.current = paint;
  useEffect(() => {
    const canvas = ref.current;
    const win = canvas?.ownerDocument.defaultView as (Window & typeof globalThis) | null | undefined;
    const pen = canvas?.getContext('2d');
    if (!canvas || !win || !pen) return;
    const draw = latest.current(pen, win, canvas);
    let w = 0;
    let h = 0;
    let start = 0;
    let last = 0;
    let frame = 0;
    const fit = () => {
      const ratio = Math.min(2, win.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * ratio));
      canvas.height = Math.max(1, Math.round(h * ratio));
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const loop = (now: number) => {
      if (canvas.clientWidth !== w || canvas.clientHeight !== h) fit();
      start ||= now;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      if (w && h) draw({ w, h, t: still ? 30 : (now - start) / 1000, dt });
      if (!still) frame = win.requestAnimationFrame(loop);
    };
    fit();
    frame = win.requestAnimationFrame(loop);
    return () => win.cancelAnimationFrame(frame);
  }, [still]);
  return ref;
}

export const cssVar = (win: Window, node: Element, name: string) => win.getComputedStyle(node).getPropertyValue(name).trim();

// Nhạc nền nằm ngoài iframe của thiệp: trao đổi bằng sự kiện trên cửa sổ thiệp
export function useMusic() {
  const ref = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  // Nút có thể chỉ hiện ở một trang con, nên mỗi lần vẽ lại đều gắn lại và lấy trạng thái đang có
  useEffect(() => {
    const win = ref.current?.ownerDocument.defaultView;
    if (!win) return;
    setPlaying(win.document.documentElement.dataset.tune === 'on');
    const on = (e: Event) => setPlaying(!!(e as CustomEvent<boolean>).detail);
    win.addEventListener('vows:musicState', on);
    return () => win.removeEventListener('vows:musicState', on);
  });
  const toggle = useCallback(() => {
    ref.current?.ownerDocument.defaultView?.dispatchEvent(new CustomEvent('vows:music'));
  }, []);
  return { ref, playing, toggle };
}

// Tự chuyển qua các bước theo mốc thời gian (mili giây); bảng sửa và chế độ giảm chuyển động nhảy thẳng tới cuối
export function useBeats(marks: number[], run: boolean, still: boolean) {
  const [beat, setBeat] = useState(0);
  const key = marks.join();
  useEffect(() => {
    if (!run) return;
    const timers = key.split(',').map((ms, i) => window.setTimeout(() => setBeat(i + 1), still ? 0 : Number(ms)));
    return () => timers.forEach((ID) => window.clearTimeout(ID));
  }, [key, run, still]);
  return beat;
}

// Gõ từng chữ; phần chưa gõ vẫn giữ chỗ nên khung không nhảy
export function Typed({ text, still, speed = 38, delay = 0 }: { text: string; still: boolean; speed?: number; delay?: number }) {
  const chars = Array.from(text);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (still) return;
    let timer = 0;
    let at = 0;
    const step = () => {
      at += 1;
      setCount(at);
      if (at < chars.length) timer = window.setTimeout(step, speed);
    };
    timer = window.setTimeout(step, delay + speed);
    return () => window.clearTimeout(timer);
  }, [chars.length, delay, speed, still]);
  if (still) return text;
  return (
    <>
      <span aria-hidden="true">
        {chars.slice(0, count).join('')}
        <span className="pt-ghost">{chars.slice(count).join('')}</span>
      </span>
      <span className="pt-sr">{text}</span>
    </>
  );
}

export type Sheet = { name: string; view: ComponentType<ScreenProps> };
// Bảng trải mọi màn đứng yên để chủ thiệp chạm vào chữ, ảnh mà sửa
export const boardOf = (sheets: Sheet[]) =>
  function Board({ w }: { w: Words }) {
    return (
      <>
        {sheets.map(({ name, view: View }, i) => (
          <section key={name} className="jn-screen pt-panel">
            <p className="pt-tag">
              Màn {i + 1} · {name}
            </p>
            <View w={w} still next={() => {}} />
          </section>
        ))}
      </>
    );
  };

export function Shot({ photo, w, className = '', children }: { photo: Photo; w: Words; className?: string; children?: ReactNode }) {
  return (
    <span className={`pt-shot ${className}`} data-edit={w.edit ? 'media' : undefined}>
      <img src={photo.src} alt={photo.caption || (photo.own ? 'Ảnh kỷ niệm' : '')} draggable={false} />
      {children}
    </span>
  );
}

export const captionOf = (w: Words, photo: Photo) => (photo.own && photo.ID ? w.fill(`caption:${photo.ID}`, photo.caption, 'Thêm Chú Thích', 'empty') : photo.caption);
