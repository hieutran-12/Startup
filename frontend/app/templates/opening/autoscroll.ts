import { AUTOSCROLL_DELAY, AUTOSCROLL_SPEED } from './timing';
// Tự cuộn sau khi mở thiệp — port từ hook tự cuộn của ChungDoi (chunk f4e394e6): xem ENGINE_ANALYSIS.md §7.1.
//  • bắt đầu sau AUTOSCROLL_DELAY (2000 ms) kể từ lúc bìa gỡ (= envelopeOpened ở bản gốc, tức onOpen);
//  • requestAnimationFrame, bước thời gian cắt tối đa 100 ms/khung, tốc độ AUTOSCROLL_SPEED (50 px/s), Math.round rồi scrollTo;
//  • TẠM DỪNG chứ không dừng hẳn (stopOnUserInteraction: false):
//      wheel tích lũy |deltaY| ≥ 50, touchstart, chạm vào phần tử tương tác (ảnh/nút/liên kết/hộp thoại…) → tạm dừng;
//      chạm/bấm vào nền → đảo trạng thái tạm dừng/tiếp tục (khoá 400 ms sau khi rời ô nhập liệu);
//      focus/mousedown vào ô nhập liệu → tạm dừng cho đến khi rời ô đó;
//  • dừng hẳn khi chạm đáy và chiều cao trang không đổi > 1200 ms, hoặc trang không cuộn được > 30 s;
//  • nếu scrollTo bị bỏ qua 5 lần liên tiếp thì chuyển sang gán scrollingElement.scrollTop (như bản gốc).
// Mọi DOM/sự kiện/rAF đi qua `doc`/`win` của iframe thiệp (không dùng window của trang cha). Không có ?scroll=N (chỉ dùng tốc độ mặc định).
const INTERACTIVE = 'img, button, a, input, textarea, select, video, audio, dialog, [role="menu"], [role="menuitem"], [role="listbox"], [role="option"], [role="dialog"], [role="alertdialog"], .modal, .dropdown-menu, [data-dropdown], [data-modal]';
const EDITABLE = 'input, textarea, select, [contenteditable="true"]';
export function startAutoScroll(doc: Document, win: Window, opts: { delay?: number; speed?: number } = {}): () => void {
  const delay = opts.delay ?? AUTOSCROLL_DELAY;
  const speed = opts.speed ?? AUTOSCROLL_SPEED;
  if (win.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return () => undefined;
  const ac = new AbortController();
  const { signal } = ac;
  let stopped = false;
  let paused = false; // `isPaused` của bản gốc (tạm dừng do người dùng)
  let editing = false;
  let editEnd = 0; // mốc rời ô nhập liệu (khoá 400 ms)
  let wheel = 0;
  let raf: number | undefined;
  let timer: number | undefined;
  let last: number | undefined; // mốc khung trước (undefined = cần đồng bộ lại)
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
    if (t?.matches?.(EDITABLE)) {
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
        if (stopped || doc.activeElement?.matches?.(EDITABLE)) return;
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
      if (t.closest(EDITABLE)) {
        if (!editing) {
          pause();
          editing = true;
        }
        return;
      }
      if (t.closest(INTERACTIVE)) {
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
