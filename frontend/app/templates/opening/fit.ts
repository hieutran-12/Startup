import { type RefObject, useLayoutEffect, useState } from 'react';
// Tự co tên cặp đôi (cờ coupleNamesAutoFit, 7 mẫu). Chuyển thể từ hook `J` của ChungDoi (module 20376): tên một dòng, cỡ chữ gốc 30px (36px từ 768px),
// co theo bề rộng ô chứa (hệ số 0,95; sàn = max(12, 50% cỡ gốc)), đo bằng một <span> ẩn có cùng phông. Hai tên dùng chung cỡ nhỏ hơn (min) ở nơi gọi.
const SMALL = 30;
const LARGE = 36;
const PAD = 0.95;
function measure(doc: Document, text: string, size: number, family: string): number {
  const s = doc.createElement('span');
  s.style.visibility = 'hidden';
  s.style.position = 'absolute';
  s.style.whiteSpace = 'nowrap';
  s.style.fontSize = `${size}px`;
  s.style.fontFamily = family;
  s.textContent = text;
  doc.body.appendChild(s);
  const w = s.offsetWidth;
  doc.body.removeChild(s);
  return w;
}
export function useAutoFit(text: string, ref: RefObject<HTMLElement | null>, family: string, enabled: boolean): number {
  const [size, setSize] = useState(SMALL);
  useLayoutEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    const doc = el?.ownerDocument;
    const win = doc?.defaultView;
    if (!el || !doc || !win) return;
    if (!text) {
      setSize(win.innerWidth >= 768 ? LARGE : SMALL);
      return;
    }
    let dead = false;
    const run = () => {
      if (dead || !ref.current) return;
      const w = ref.current.offsetWidth;
      if (w === 0) return;
      const u = win.innerWidth >= 768 ? LARGE : SMALL;
      const min = Math.max(12, 0.5 * u);
      let x = u;
      const g = measure(doc, text, u, family);
      if (g > w) x = Math.max(min, Math.min(u, (w / g) * u * PAD));
      let b = Math.round(x);
      let y = measure(doc, text, b, family);
      if (y > w && b > min) {
        b = Math.max(min, Math.round((x = (w / y) * b * PAD)));
        y = measure(doc, text, b, family);
        if (y > w && b > min) b = Math.max(min, Math.floor((w / y) * b * PAD));
      }
      while (b > min && measure(doc, text, b, family) > w) b -= 1;
      setSize(b);
    };
    (async () => {
      try {
        await doc.fonts?.ready;
        const first = (family.split(',')[0] ?? '').trim().replace(/^["']|["']$/g, '').trim();
        if (first && doc.fonts?.load) {
          const n = win.innerWidth >= 768 ? LARGE : SMALL;
          try {
            await doc.fonts.load(first.includes(' ') ? `${n}px "${first}"` : `${n}px ${first}`, text);
          } catch {
            /* phông không nạp được: đo bằng phông dự phòng, như bản gốc */
          }
        }
      } finally {
        if (!dead)
          win.requestAnimationFrame(() => {
            win.requestAnimationFrame(() => {
              if (!dead) run();
            });
          });
      }
    })();
    const RO = (win as unknown as typeof globalThis).ResizeObserver;
    const ro = RO ? new RO(() => run()) : null;
    ro?.observe(el);
    const onResize = () => run();
    win.addEventListener('resize', onResize);
    return () => {
      dead = true;
      ro?.disconnect();
      win.removeEventListener('resize', onResize);
    };
  }, [text, ref, family, enabled]);
  return size;
}
