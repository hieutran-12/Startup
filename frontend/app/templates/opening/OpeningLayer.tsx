'use client';
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { TemplateData } from '../kit/Fill';
import { giveUp, readyTimeout } from './timing';
import { startAutoScroll } from './autoscroll';
import { ambientParticles } from './particles';
import type { OpeningConfig } from './types';
import { useOpening } from './useOpening';
import { formatDate } from './text';
import { chime } from './chime';
import { Cover } from './Cover';
const CSS = '/templates/styles/Opening.css?v=2';
const linkID = 'cdo-css';
export const openingLockClass = 'cdo-lock';
const reduced = (win: Window) => !!win.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const firstFamily = (stack: string) => (stack.split(',')[0] ?? '').trim().replace(/^["']|["']$/g, '');
const canTakeFocus = (win: Window) => {
  const fe = win.frameElement;
  const a = fe?.ownerDocument.activeElement;
  return !a || a === fe || a === fe?.ownerDocument.body || a === fe?.ownerDocument.documentElement;
};
type Ready = 'wait' | 'ready' | 'skip';
export function OpeningLayer({ config, data }: { config: OpeningConfig; data: TemplateData | null }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const doc = anchor?.ownerDocument ?? null;
  const win = doc?.defaultView ?? null;
  const blocked = !doc || !win || data?.edit === true || reduced(win) || !!doc.getElementById('vowsMarks');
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
function AutoScroll({ doc, win }: { doc: Document; win: Window }) {
  useEffect(() => startAutoScroll(doc, win), [doc, win]);
  return null;
}
function Opening({ config, data, doc, win, onOver }: { config: OpeningConfig; data: TemplateData | null; doc: Document; win: Window; onOver: (opened: boolean) => void }) {
  const [styled, setStyled] = useState<Ready>('wait');
  const [assets, setAssets] = useState(false);
  const groom = data ? data.groom.short || data.groom.full : config.sample.groom;
  const bride = data ? data.bride.short || data.bride.full : config.sample.bride;
  const guestName = data?.guestCard?.guestName.trim();
  const date = formatDate(data ? data.banquet.date : config.sample.date);
  const ambient = useMemo(() => ambientParticles(`${config.id}:${groom}:${bride}`, config.particles.colors, config.particles.type), [config.id, config.particles.colors, config.particles.type, groom, bride]);
  const onOpen = () => {
    win.dispatchEvent(new CustomEvent('vows:open'));
    chime(win);
  };
  const { phase, burst, open } = useOpening({ doc, particles: config.particles, onOpen, onDone: onOver });
  useLayoutEffect(() => {
    let link = doc.getElementById(linkID) as HTMLLinkElement | null;
    const created = !link;
    if (!link) {
      link = doc.createElement('link');
      link.id = linkID;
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
      if (!now?.closest?.('.cdo-root')) return;
      if (before && before !== body && before !== doc.documentElement && before.isConnected && !before.closest('.cdo-root')) before.focus({ preventScroll: true });
      else {
        body.tabIndex = -1;
        body.focus({ preventScroll: true });
        body.removeAttribute('tabindex');
      }
    };
  }, [doc, win]);
  useLayoutEffect(() => {
    const root = doc.documentElement;
    root.classList.add(openingLockClass);
    return () => root.classList.remove(openingLockClass);
  }, [doc]);
  useEffect(() => {
    if (styled !== 'ready') return;
    let alive = true;
    const srcs = [...new Set([...config.images.map((i) => i.src), ...(config.seal.kind === 'image' ? [config.seal.src] : [])])];
    const imgs = srcs.map((s) => {
      const im = doc.createElement('img');
      im.src = s;
      return im.decode().catch(() => undefined);
    });
    const text = `${groom}${bride}${date}${guestName ?? ''} &❦`;
    const fonts = [config.fonts.couple, config.fonts.accent, config.fonts.ampersand].map((f) => doc.fonts.load(`18px "${firstFamily(f)}"`, text).catch(() => undefined));
    const timer = win.setTimeout(() => alive && setAssets(true), readyTimeout);
    void Promise.all([...imgs, ...fonts]).then(() => alive && setAssets(true));
    return () => {
      alive = false;
      win.clearTimeout(timer);
    };
  }, [styled, config, doc, win, groom, bride, date, guestName]);
  useEffect(() => {
    if (assets) return;
    const t = win.setTimeout(() => {
      const link = doc.getElementById(linkID) as HTMLLinkElement | null;
      if (link?.sheet) {
        setStyled('ready');
        setAssets(true);
      } else onOver(false);
    }, giveUp);
    return () => win.clearTimeout(t);
  }, [assets, doc, win, onOver]);
  if (styled !== 'ready' || !assets) {
    return <div data-cdo-veil style={{ position: 'fixed', inset: 0, zIndex: 999999, background: config.theme.background, ...(config.theme.baseColor ? { backgroundColor: config.theme.baseColor } : {}) }} />;
  }
  return <Cover config={config} autoFocus={canTakeFocus(win)} phase={phase} groom={groom} bride={bride} guestName={guestName} date={date} ambient={ambient} burst={burst} onOpen={open} />;
}