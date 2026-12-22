'use client';
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { TemplateData } from '../kit/Fill';
import { startAutoScroll } from './autoscroll';
import { chime } from './chime';
import { Cover } from './Cover';
import { ambientParticles } from './particles';
import { formatDate } from './text';
import { GIVE_UP, READY_TIMEOUT } from './timing';
import type { OpeningConfig } from './types';
import { useOpening } from './useOpening';
const CSS = '/templates/styles/opening.css';
const LINK_ID = 'cdo-css';
const LOCK = 'cdo-lock';
const reduced = (win: Window) => !!win.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const firstFamily = (stack: string) => (stack.split(',')[0] ?? '').trim().replace(/^["']|["']$/g, '');
// Chỉ tự focus nút mở khi trang cha không đang giữ focus ở một điều khiển khác (không giành focus của người dùng).
const canTakeFocus = (win: Window) => {
  const fe = win.frameElement;
  const a = fe?.ownerDocument.activeElement;
  return !a || a === fe || a === fe?.ownerDocument.body || a === fe?.ownerDocument.documentElement;
};
type Ready = 'wait' | 'ready' | 'skip';
// Cổng vào: chỉ chạy ở guest view. Được TemplateView mount với điều kiện `motion && !data?.edit`; ở đây kiểm thêm lớp thứ ba (xem blocked).
export function OpeningLayer({ config, data }: { config: OpeningConfig; data: TemplateData | null }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const doc = anchor?.ownerDocument ?? null;
  const win = doc?.defaultView ?? null;
  const blocked = !doc || !win || data?.edit === true || reduced(win) || !!doc.getElementById('vowsMarks');
  // 'on' = bìa đang chạy; 'skipped' = bìa kết thúc mà không qua lần bấm mở (CSS lỗi/quá hạn): không tự cuộn; 'opened' = khách đã mở thiệp.
  const [end, setEnd] = useState<'on' | 'skipped' | 'opened'>('on');
  const onOver = useCallback((opened: boolean) => setEnd(opened ? 'opened' : 'skipped'), []);
  return (
    <>
      <span ref={setAnchor} hidden />
      {doc && win && !blocked && end === 'on' && <Opening config={config} data={data} doc={doc} win={win} onOver={onOver} />}
      {doc && win && !blocked && end === 'opened' && config.autoScroll !== false && <AutoScroll doc={doc} win={win} />}
    </>
  );
}
// Tự cuộn chạy tiếp sau khi bìa đã gỡ; gỡ hết bộ lắng nghe khi dừng hoặc khi mẫu bị thay/ngắt.
function AutoScroll({ doc, win }: { doc: Document; win: Window }) {
  useEffect(() => startAutoScroll(doc, win), [doc, win]);
  return null;
}
function Opening({ config, data, doc, win, onOver }: { config: OpeningConfig; data: TemplateData | null; doc: Document; win: Window; onOver: (opened: boolean) => void }) {
  const [styled, setStyled] = useState<Ready>('wait');
  const [assets, setAssets] = useState(false);
  const groom = data ? data.groom.short || data.groom.full : config.sample.groom;
  const bride = data ? data.bride.short || data.bride.full : config.sample.bride;
  const date = formatDate(data ? data.banquet.date : config.sample.date);
  const ambient = useMemo(() => ambientParticles(`${config.id}:${groom}:${bride}`, config.particles.colors, config.particles.type), [config.id, config.particles.colors, config.particles.type, groom, bride]);
  const { phase, burst, open } = useOpening({ doc, particles: config.particles, onOpen: () => chime(win), onDone: onOver });
  // 1) Nạp CSS vào <head> của iframe (CSS của trang cha không áp vào iframe). Gỡ khi bìa kết thúc.
  useLayoutEffect(() => {
    let link = doc.getElementById(LINK_ID) as HTMLLinkElement | null;
    const created = !link;
    if (!link) {
      link = doc.createElement('link');
      link.id = LINK_ID;
      link.rel = 'stylesheet';
      link.href = CSS;
      doc.head.append(link);
    }
    const ok = () => setStyled('ready');
    const fail = () => {
      setStyled('skip');
      onOver(false);
    };
    if (link.sheet) ok();
    else {
      link.addEventListener('load', ok, { once: true });
      link.addEventListener('error', fail, { once: true });
    }
    return () => {
      link.removeEventListener('load', ok);
      link.removeEventListener('error', fail);
      if (created) link.remove();
    };
  }, [doc, onOver]);
  // 2a) Phần thiệp nằm sau bìa không được nhận phím Tab/trình đọc màn hình: đặt `inert` tạm thời lên mọi phần tử con của body (kể cả phần tử thêm vào sau, qua MutationObserver) trừ tấm che/bìa; gỡ khi bìa kết thúc.
  // Khôi phục focus: nếu lúc gỡ bìa focus còn nằm trong bìa thì trả về phần tử đã focus trước đó (nếu còn dùng được), không thì đặt điểm bắt đầu điều hướng bàn phím ở đầu tài liệu để Tab đi vào nội dung thiệp.
  useLayoutEffect(() => {
    const body = doc.body;
    const before = doc.activeElement as HTMLElement | null;
    const marked = new Set<Element>();
    const mark = (el: Element) => {
      if (el.hasAttribute('inert') || el.matches('[data-cdo-veil], .cdo-root')) return;
      el.setAttribute('inert', '');
      marked.add(el);
    };
    Array.from(body.children).forEach(mark);
    const mo = new (win as unknown as typeof globalThis).MutationObserver((recs) => recs.forEach((r) => r.addedNodes.forEach((n) => n.nodeType === 1 && mark(n as Element))));
    mo.observe(body, { childList: true });
    return () => {
      mo.takeRecords();
      mo.disconnect();
      marked.forEach((el) => el.removeAttribute('inert'));
      const now = doc.activeElement;
      if (!now?.closest?.('.cdo-root')) return; // focus không còn ở bìa (người dùng đã chuyển đi chỗ khác): không động tới
      if (before && before !== body && before !== doc.documentElement && before.isConnected && !before.closest('.cdo-root')) before.focus({ preventScroll: true });
      else {
        body.tabIndex = -1;
        body.focus({ preventScroll: true });
        body.removeAttribute('tabindex');
      }
    };
  }, [doc, win]);
  // 2) Khoá cuộn thiệp bên dưới cho tới khi bìa kết thúc.
  useLayoutEffect(() => {
    const root = doc.documentElement;
    root.classList.add(LOCK);
    return () => root.classList.remove(LOCK);
  }, [doc]);
  // 3) Chờ ảnh bìa (giải mã) + phông của bìa, tối đa READY_TIMEOUT; quá GIVE_UP mà CSS chưa tới thì bỏ bìa, hiện thiệp luôn.
  useEffect(() => {
    if (styled !== 'ready') return;
    let alive = true;
    const srcs = [...new Set([...config.images.map((i) => i.src), ...(config.seal.kind === 'image' ? [config.seal.src] : [])])];
    const imgs = srcs.map((s) => {
      const im = doc.createElement('img');
      im.src = s;
      return im.decode().catch(() => undefined);
    });
    const text = `${groom}${bride}${date} &❦`;
    const fonts = [config.fonts.couple, config.fonts.accent, config.fonts.ampersand].map((f) => doc.fonts.load(`18px "${firstFamily(f)}"`, text).catch(() => undefined));
    const timer = win.setTimeout(() => alive && setAssets(true), READY_TIMEOUT);
    void Promise.all([...imgs, ...fonts]).then(() => alive && setAssets(true));
    return () => {
      alive = false;
      win.clearTimeout(timer);
    };
  }, [styled, config, doc, win, groom, bride, date]);
  // Quá GIVE_UP mà vẫn chưa sẵn sàng thì bỏ bìa (không để tấm che chặn thiệp). Máy chậm: sự kiện `load` của CSS có thể xếp hàng sau timer này, nên nếu stylesheet đã có (`sheet`) thì coi như sẵn sàng thay vì bỏ bìa.
  useEffect(() => {
    if (assets) return;
    const t = win.setTimeout(() => {
      const link = doc.getElementById(LINK_ID) as HTMLLinkElement | null;
      if (link?.sheet) {
        setStyled('ready');
        setAssets(true);
      } else onOver(false);
    }, GIVE_UP);
    return () => win.clearTimeout(t);
  }, [assets, doc, win, onOver]);
  if (styled !== 'ready' || !assets) {
    // Tấm che cùng màu nền (style nội tuyến, không cần CSS) để thiệp không nháy ra trước khi bìa sẵn sàng.
    return <div data-cdo-veil style={{ position: 'fixed', inset: 0, zIndex: 999999, background: config.theme.background, ...(config.theme.baseColor ? { backgroundColor: config.theme.baseColor } : {}) }} />;
  }
  return <Cover config={config} autoFocus={canTakeFocus(win)} phase={phase} groom={groom} bride={bride} date={date} ambient={ambient} burst={burst} onOpen={open} />;
}
