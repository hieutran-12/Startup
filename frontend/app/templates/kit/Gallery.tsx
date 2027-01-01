'use client';
import { type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
type Shown = { photos: () => string[]; opened: number | null; shut: () => void };
const mod = (i: number, n: number) => ((i % n) + n) % n;
const stiffness = 150;
const damping = 23;
const glide = 0.16;
type Paint = (at: number) => void;
type Drag = { id: number; x: number; y: number; from: number; held: boolean; trail: { t: number; x: number }[] };
function useSlide({ count, loop, stride, reach, tip, paint, onIndex }: { count: number; loop: boolean; stride: () => number; reach: number; tip: number; paint: Paint; onIndex: (i: number) => void }) {
  const at = useRef(0);
  const goal = useRef(0);
  const speed = useRef(0);
  const frame = useRef<{ win: Window; id: number } | null>(null);
  const drag = useRef<Drag | null>(null);
  const moved = useRef(false);
  const live = useRef({ count, loop, stride, reach, tip, paint, onIndex });
  useLayoutEffect(() => {
    live.current = { count, loop, stride, reach, tip, paint, onIndex };
  });
  const bound = (i: number) => (live.current.loop ? i : Math.max(0, Math.min(live.current.count - 1, i)));
  const show = useCallback((next: number) => {
    at.current = next;
    live.current.paint(next);
    live.current.onIndex(mod(Math.round(next), Math.max(1, live.current.count)));
  }, []);
  const halt = useCallback(() => {
    if (frame.current) frame.current.win.cancelAnimationFrame(frame.current.id);
    frame.current = null;
  }, []);
  useEffect(() => halt, [halt]);
  const jump = useCallback(
    (i: number) => {
      halt();
      speed.current = 0;
      goal.current = i;
      show(i);
    },
    [halt, show],
  );
  const settle = useCallback(
    (to: number, win: Window) => {
      halt();
      goal.current = to;
      if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) return jump(to);
      let last = win.performance.now();
      const tick = (now: number) => {
        let left = Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        let next = at.current;
        while (left > 0) {
          const dt = Math.min(left, 1 / 240);
          speed.current += (stiffness * (to - next) - damping * speed.current) * dt;
          next += speed.current * dt;
          left -= dt;
        }
        if (Math.abs(to - next) < 0.001 && Math.abs(speed.current) < 0.01) return jump(to);
        show(next);
        frame.current = { win, id: win.requestAnimationFrame(tick) };
      };
      frame.current = { win, id: win.requestAnimationFrame(tick) };
    },
    [halt, jump, show],
  );
  const step = (by: number, win: Window) => settle(bound(goal.current + by), win);
  const go = (i: number, win: Window) => {
    const n = live.current.count;
    const here = Math.round(goal.current);
    let by = i - mod(here, n);
    if (live.current.loop && Math.abs(by) > n / 2) by -= Math.sign(by) * n;
    const to = here + by;
    if (Math.abs(by) > 3) at.current = to - Math.sign(by) * 3;
    settle(to, win);
  };
  const winOf = (e: PointerEvent<HTMLElement>) => e.currentTarget.ownerDocument.defaultView ?? window;
  const end = (e: PointerEvent<HTMLElement>, dropped: boolean) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.held) {
      if (at.current !== goal.current) settle(goal.current, winOf(e));
      return;
    }
    const last = d.trail[d.trail.length - 1];
    const first = d.trail.find((p) => last.t - p.t < 90);
    const span = first ? (last.t - first.t) / 1000 : 0;
    const flick = !dropped && first && span > 0.004 && e.timeStamp - last.t < 90 ? -(last.x - first.x) / span / live.current.stride() : 0;
    const start = Math.round(d.from);
    let to = Math.round(at.current + flick * glide);
    const way = at.current - d.from;
    if (to === start && !dropped && (Math.abs(way) > live.current.tip || Math.abs(flick) > 0.9) && way * flick >= 0) to = start + Math.sign(way);
    to = Math.max(start - live.current.reach, Math.min(start + live.current.reach, to));
    speed.current = Math.max(-9, Math.min(9, flick));
    settle(bound(to), winOf(e));
  };
  const hold = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      moved.current = false;
      if (drag.current || count < 2 || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (frame.current) moved.current = Math.abs(goal.current - at.current) > 0.12;
      halt();
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, from: at.current, held: false, trail: [] };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (!d.held) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
        d.held = true;
        d.x = e.clientX;
        moved.current = true;
        speed.current = 0;
        ((e.target as Element).closest('button') ?? e.currentTarget).setPointerCapture(e.pointerId);
      }
      d.trail.push({ t: e.timeStamp, x: e.clientX });
      if (d.trail.length > 12) d.trail.shift();
      let next = d.from - (e.clientX - d.x) / live.current.stride();
      if (!live.current.loop) {
        const max = live.current.count - 1;
        if (next < 0) next *= 0.3;
        if (next > max) next = max + (next - max) * 0.3;
      }
      show(next);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => end(e, false),
    onPointerCancel: (e: PointerEvent<HTMLElement>) => end(e, true),
  };
  const dragged = (e: MouseEvent) => e.detail !== 0 && moved.current;
  return { at, hold, step, go, jump, dragged };
}
const winAt = (e: { currentTarget: Element }) => e.currentTarget.ownerDocument.defaultView ?? window;
const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'} />
  </svg>
);
function Photo({ src, alt, loading }: { src: string; alt: string; loading?: 'lazy' }) {
  const [ready, setReady] = useState('');
  return <img src={src} alt={alt} loading={loading} decoding="async" draggable={false} data-ready={ready === src || undefined} onLoad={() => setReady(src)} onError={() => setReady(src)} />;
}
function roomOf(root: HTMLElement) {
  const win = root.ownerDocument.defaultView ?? window;
  const box = root.getBoundingClientRect();
  const middle = box.left + box.width / 2;
  let side = Math.min(middle, root.ownerDocument.documentElement.clientWidth - middle);
  for (let el = root.parentElement; el && el !== root.ownerDocument.body; el = el.parentElement) {
    if (win.getComputedStyle(el).overflowX === 'visible') continue;
    const edge = el.getBoundingClientRect();
    side = Math.min(side, middle - edge.left - el.clientLeft, edge.right - el.clientLeft - middle);
  }
  return Math.max(120, Math.floor(side));
}
const curve = (d: number) => Math.sign(d) * (1 - Math.exp(-1.5 * Math.abs(d)));
export function Carousel({ photos, tone }: { photos: string[]; tone: string }) {
  const count = photos.length;
  const loop = count > 2;
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set());
  const [touched, setTouched] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);
  const paint = (at: number) => {
    const edge = loop ? Math.min(2.5, count / 2) : 2.5;
    cards.current.forEach((card, i) => {
      if (!card || i >= count) return;
      let d = i - at;
      if (loop) d -= Math.round(d / count) * count;
      const far = Math.abs(d);
      const off = far >= edge;
      card.style.visibility = off ? 'hidden' : 'visible';
      if (off) return;
      const c = curve(d);
      const near = far * far;
      card.style.transform = `translate(-50%,-50%) translateX(calc(var(--vgSpread) * ${c.toFixed(4)})) scale(${(1 - 0.2 * (near / (near + 0.35))).toFixed(4)}) rotateY(${(-62 * c).toFixed(2)}deg)`;
      card.style.zIndex = String(100 - Math.round(far * 20));
      card.style.opacity = String(Math.min(1, (edge - far) / 0.45));
      card.style.setProperty('--vgShade', (0.24 * (near / (near + 1.4))).toFixed(3));
      card.style.setProperty('--vgFront', Math.max(0, 1 - far * 2.5).toFixed(3));
    });
  };
  const filled = count > 0;
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => el.style.setProperty('--vgSide', `${roomOf(el)}px`);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    watch.observe(el.ownerDocument.documentElement);
    return () => watch.disconnect();
  }, [filled]);
  const stride = () => (cards.current[0]?.offsetWidth ?? 220) * 0.72;
  const { at, hold, step, go, jump, dragged } = useSlide({ count, loop, stride, reach: 3, tip: 0.5, paint, onIndex: setIndex });
  useLayoutEffect(() => paint(at.current));
  useEffect(() => {
    if (index >= count && count) jump(0);
  }, [index, count, jump]);
  const now = Math.min(index, Math.max(0, count - 1));
  const wanted = photos.map((_, i) => i).filter((i) => Math.min(mod(i - now, count), mod(now - i, count)) <= 3);
  if (wanted.some((i) => !seen.has(i))) setSeen(new Set([...seen, ...wanted]));
  const key = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    step(e.key === 'ArrowLeft' ? -1 : 1, winAt(e));
  };
  const tap = (i: number) => (e: MouseEvent) => {
    if (dragged(e)) return;
    if (i === now) setOpened(i);
    else go(i, winAt(e));
  };
  if (!count) return null;
  const shown = Math.min(7, count);
  const lead = Math.max(0, Math.min(count - shown, now - 3));
  return (
    <div ref={root} className="vgRoot" style={{ '--vgTone': tone } as CSSProperties}>
      <div className="vgStage" role="group" aria-roledescription="carousel" aria-label="Album Ảnh" onKeyDown={key} {...hold} onPointerUp={(e) => {
          if (dragged({ detail: 1 } as MouseEvent)) setTouched(true);
          hold.onPointerUp(e);
        }}>
        {photos.map((src, i) => (
          <button key={i} ref={(el) => void (cards.current[i] = el)} type="button" className="vgCard" tabIndex={i === now ? 0 : -1} aria-hidden={i === now ? undefined : true} aria-label={`Mở Ảnh ${i + 1}`} onClick={tap(i)}>
            {seen.has(i) && <Photo src={src} alt={`Ảnh Cưới ${i + 1}`} loading="lazy" />}
          </button>
        ))}
        {count > 1 && (
          <>
            <button type="button" className="vgArrow" data-back aria-label="Ảnh Trước" disabled={!loop && now === 0} onClick={(e) => step(-1, winAt(e))}>
              <Chevron back />
            </button>
            <button type="button" className="vgArrow" aria-label="Ảnh Sau" disabled={!loop && now === count - 1} onClick={(e) => step(1, winAt(e))}>
              <Chevron />
            </button>
            <span className="vgHint" data-gone={touched || undefined} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.7-2.3l-3-3.9a1.4 1.4 0 0 1 2.1-1.8L9 14.5" />
              </svg>
              Vuốt Để Xem Thêm Ảnh
            </span>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="vgFoot" data-count={count > 7 || undefined}>
          <div className="vgDots" style={{ '--vgShown': shown } as CSSProperties}>
            <div style={{ '--vgLead': lead } as CSSProperties}>
              {photos.map((_, i) => (
                <button key={i} type="button" className="vgDot" data-on={i === now || undefined} data-small={(i === lead && lead > 0) || (i === lead + shown - 1 && lead + shown < count) || undefined} tabIndex={i < lead || i >= lead + shown ? -1 : 0} aria-label={`Ảnh ${i + 1}`} aria-current={i === now || undefined} onClick={(e) => go(i, winAt(e))} />
              ))}
            </div>
          </div>
          {count > 7 && <span className="vgCount">{`${now + 1} / ${count}`}</span>}
        </div>
      )}
      {opened !== null && (
        <Lightbox
          photos={photos}
          start={opened}
          tone={tone}
          onClose={(i) => {
            setOpened(null);
            jump(i);
          }}
        />
      )}
    </div>
  );
}
export function Viewer({ x, tone }: { x: Shown; tone: string }) {
  return x.opened === null ? null : <Lightbox photos={x.photos()} start={x.opened} tone={tone} onClose={x.shut} />;
}
function Lightbox({ photos, start, tone, onClose }: { photos: string[]; start: number; tone: string; onClose: (i: number) => void }) {
  const count = photos.length;
  const loop = count > 2;
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = useState(start);
  const paint = (at: number) => {
    slides.current.forEach((slide, i) => {
      if (!slide || i >= count) return;
      let d = i - at;
      if (loop) d -= Math.round(d / count) * count;
      const far = Math.abs(d);
      slide.style.visibility = far >= 1 ? 'hidden' : 'visible';
      slide.style.transform = `translateX(${(d * 104).toFixed(3)}%) scale(${(1 - 0.06 * Math.min(1, far)).toFixed(4)})`;
    });
  };
  const { at, hold, step, go, jump, dragged } = useSlide({ count, loop, stride: () => stage.current?.offsetWidth ?? 360, reach: 1, tip: 0.18, paint, onIndex: setIndex });
  useLayoutEffect(() => {
    jump(start);
    const box = dialog.current;
    if (box && !box.open) box.showModal();
  }, [jump, start]);
  useLayoutEffect(() => paint(at.current));
  useEffect(() => {
    const row = strip.current;
    const thumb = row?.children[index] as HTMLElement | undefined;
    if (row && thumb) row.scrollTo({ left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2, behavior: 'smooth' });
  }, [index]);
  const close = () => dialog.current?.close();
  return (
    <dialog
      ref={dialog}
      className="vgBox"
      aria-label="Xem Ảnh Lớn"
      onClose={() => onClose(index)}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'ArrowLeft') step(-1, winAt(e));
        if (e.key === 'ArrowRight') step(1, winAt(e));
      }}
    >
      <div className="vgBar">
        <span className="vgTally" aria-live="polite">{`${index + 1} / ${count}`}</span>
        <button type="button" className="vgIcon" aria-label="Đóng" onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div ref={stage} className="vgView" {...hold} onClick={(e) => !dragged(e) && (e.target as Element).tagName !== 'IMG' && close()}>
        {photos.map((src, i) => (
          <div key={i} ref={(el) => void (slides.current[i] = el)} className="vgSlide" aria-hidden={i === index ? undefined : true}>
            {Math.min(mod(i - index, count), mod(index - i, count)) <= 1 && <Photo src={src} alt={`Ảnh Cưới ${i + 1}`} />}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <button type="button" className="vgIcon vgSide" data-back aria-label="Ảnh Trước" disabled={!loop && index === 0} onClick={(e) => step(-1, winAt(e))}>
            <Chevron back />
          </button>
          <button type="button" className="vgIcon vgSide" aria-label="Ảnh Sau" disabled={!loop && index === count - 1} onClick={(e) => step(1, winAt(e))}>
            <Chevron />
          </button>
          <div ref={strip} className="vgStrip" style={{ '--vgTone': tone } as CSSProperties}>
            {photos.map((src, i) => (
              <button key={i} type="button" aria-label={`Ảnh ${i + 1}`} aria-current={i === index || undefined} onClick={(e) => go(i, winAt(e))}>
                <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  );
}