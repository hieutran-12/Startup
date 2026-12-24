import { autoscrollDelay, autoscrollSpeed } from './timing';
const interactive = 'img, button, a, input, textarea, select, video, audio, dialog, [role="menu"], [role="menuitem"], [role="listbox"], [role="option"], [role="dialog"], [role="alertdialog"], .modal, .dropdown-menu, [data-dropdown], [data-modal]';
const editable = 'input, textarea, select, [contenteditable="true"]';
export function startAutoScroll(doc: Document, win: Window, opts: { delay?: number; speed?: number } = {}): () => void {
  const delay = opts.delay ?? autoscrollDelay;
  const speed = opts.speed ?? autoscrollSpeed;
  if (win.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return () => undefined;
  const ac = new AbortController();
  const { signal } = ac;
  let stopped = false;
  let paused = false;
  let editing = false;
  let editEnd = 0;
  let wheel = 0;
  let raf: number | undefined;
  let timer: number | undefined;
  let last: number | undefined;
  let pos = 0;
  let lastSet: number | undefined;
  let ignored = 0;
  let force = false;
  let height = 0;
  let heightAt = 0;
  let started = 0;
  const y = () => win.scrollY || doc.documentElement.scrollTop || doc.body.scrollTop || 0;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (raf !== undefined) win.cancelAnimationFrame(raf);
    if (timer !== undefined) win.clearTimeout(timer);
    raf = timer = undefined;
    ac.abort();
  };
  const pause = () => {
    if (!paused && !stopped) paused = true;
  };
  const resume = () => {
    if (!paused || stopped) return;
    pos = y();
    last = undefined;
    lastSet = undefined;
    ignored = 0;
    paused = false;
  };
  const frame = (now: number) => {
    if (stopped) return;
    if (paused) {
      last = undefined;
      raf = win.requestAnimationFrame(frame);
      return;
    }
    if (last === undefined) {
      last = now;
      pos = y();
      lastSet = undefined;
      ignored = 0;
    }
    const dt = Math.min(now - last, 100);
    last = now;
    const h = doc.documentElement.scrollHeight;
    const max = Math.max(0, h - win.innerHeight);
    if (Math.abs(h - height) > 1) {
      height = h;
      heightAt = now;
    }
    if (max <= 10) {
      if (now - started > 30000) return stop();
      raf = win.requestAnimationFrame(frame);
      return;
    }
    pos = Math.min(pos + (dt / 1000) * speed, max);
    const to = Math.round(pos);
    if (to !== lastSet) {
      if (lastSet !== undefined) {
        if (Math.abs(y() - lastSet) > 2) {
          ignored += 1;
          if (ignored >= 5) force = true;
        } else ignored = 0;
      }
      if (force) (doc.scrollingElement || doc.documentElement).scrollTop = to;
      else win.scrollTo(0, to);
      lastSet = to;
    }
    if (to >= max - 0.5 && now - heightAt > 1200) return stop();
    raf = win.requestAnimationFrame(frame);
  };
  const opt = { passive: true, signal } as const;
  win.addEventListener(
    'wheel',
    (e) => {
      if (paused || editing) return;
      wheel += Math.abs((e as WheelEvent).deltaY);
      if (wheel >= 50) pause();
    },
    opt,
  );
  win.addEventListener('touchstart', () => !editing && pause(), opt);
  const onEdit = (e: Event) => {
    const t = e.target as Element | null;
    if (t?.matches?.(editable)) {
      pause();
      editing = true;
    }
  };
  win.addEventListener('focusin', onEdit, opt);
  win.addEventListener('mousedown', onEdit, opt);
  win.addEventListener(
    'focusout',
    () => {
      if (!editing) return;
      win.setTimeout(() => {
        if (stopped || doc.activeElement?.matches?.(editable)) return;
        editEnd = Date.now();
        editing = false;
      }, 0);
    },
    opt,
  );
  win.addEventListener(
    'click',
    (e) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      if (t.closest(editable)) {
        if (!editing) {
          pause();
          editing = true;
        }
        return;
      }
      if (t.closest(interactive)) {
        if (!paused && !editing) pause();
        return;
      }
      if (!editing && Date.now() - editEnd >= 400) {
        if (paused) resume();
        else pause();
      }
    },
    { signal },
  );
  timer = win.setTimeout(() => {
    timer = undefined;
    if (stopped) return;
    last = undefined;
    lastSet = undefined;
    ignored = 0;
    height = 0;
    started = heightAt = win.performance.now();
    raf = win.requestAnimationFrame(frame);
  }, delay);
  return stop;
}
