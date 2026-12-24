'use client';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import type { ScreenProps } from '../journey/hooks';
const brush = 46;
export function Scratch({ w, next }: ScreenProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const strokes = useRef(0);
  const [open, setOpen] = useState(false);
  // Phủ lớp cào; đổi cỡ màn hình thì phủ lại vì canvas mất nét cũ
  useEffect(() => {
    const node = canvas.current;
    const win = node?.ownerDocument.defaultView;
    const pen = node?.getContext('2d');
    if (!node || !win || !pen || open) return;
    let size = '';
    const paint = () => {
      const { clientWidth: width, clientHeight: height } = node;
      if (!width || size === `${width}x${height}`) return;
      size = `${width}x${height}`;
      const ratio = Math.min(2, win.devicePixelRatio || 1);
      node.width = width * ratio;
      node.height = height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      const style = win.getComputedStyle(node);
      const color = (name: string) => style.getPropertyValue(name).trim();
      pen.globalCompositeOperation = 'source-over';
      pen.fillStyle = color('--foil');
      pen.fillRect(0, 0, width, height);
      pen.fillStyle = color('--foilMark');
      for (let y = 0, row = 0; y < height + 8; y += 11, row++) {
        for (let x = row % 2 ? 6 : 0; x < width + 8; x += 12) {
          pen.beginPath();
          pen.arc(x, y, 2, 0, 7);
          pen.fill();
        }
      }
      pen.globalCompositeOperation = 'destination-out';
      pen.lineWidth = brush;
      pen.lineCap = 'round';
      pen.lineJoin = 'round';
    };
    paint();
    const observer = new win.ResizeObserver(paint);
    observer.observe(node);
    return () => observer.disconnect();
  }, [open]);
  const spot = (e: PointerEvent) => {
    const box = canvas.current?.getBoundingClientRect();
    return box ? { x: e.clientX - box.left, y: e.clientY - box.top } : null;
  };
  const rub = (to: { x: number; y: number }) => {
    const pen = canvas.current?.getContext('2d');
    if (!pen) return;
    const from = last.current ?? to;
    pen.beginPath();
    pen.moveTo(from.x, from.y);
    pen.lineTo(to.x + 0.1, to.y);
    pen.stroke();
    last.current = to;
  };
  // Đếm trên lưới thưa để biết đã cào được bao nhiêu
  const check = () => {
    const node = canvas.current;
    const pen = node?.getContext('2d');
    if (!node || !pen || !node.width) return;
    const { data } = pen.getImageData(0, 0, node.width, node.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 97) {
      total++;
      if (data[i] < 40) clear++;
    }
    if (clear / total > 0.52) setOpen(true);
  };
  const finish = () => {
    if (!last.current) return;
    last.current = null;
    check();
  };
  return (
    <div className="jn-body mx-prize">
      <h2 className="jn-title jn-small">{w.t('T19')}</h2>
      <div className="mx-ticket">
        <p className="mx-ticketHead">{w.t('T20')}</p>
        <div className="mx-hidden" data-open={open || undefined}>
          <p aria-hidden={!open}>{w.t('T21')}</p>
          <canvas
            ref={canvas}
            aria-hidden="true"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              const to = spot(e);
              if (to) rub(to);
            }}
            onPointerMove={(e) => {
              const to = last.current && spot(e);
              if (!to) return;
              rub(to);
              if (++strokes.current % 14 === 0) check();
            }}
            onPointerUp={finish}
            onPointerCancel={finish}
          />
        </div>
      </div>
      <div className="mx-below" aria-live="polite">
        {open ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T33')}
          </button>
        ) : (
          <>
            <p className="jn-lead">{w.t('T22')}</p>
            <button type="button" className="mx-link" onClick={() => setOpen(true)}>
              {w.t('T23')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
