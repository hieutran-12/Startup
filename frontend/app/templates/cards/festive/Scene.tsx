'use client';
import { type CSSProperties, type RefObject, useEffect, useState } from 'react';
import type { Words } from '../journey/hooks';
export const winOf = (node: Element) => node.ownerDocument.defaultView as Window & typeof globalThis;
export const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;
const patience = 2600;
export function useLoading(ref: RefObject<HTMLElement | null>, active: boolean, views: string) {
  const [loading, setLoading] = useState(active);
  useEffect(() => {
    const node = ref.current;
    if (!node || !active) return;
    const win = winOf(node);
    const open = () => setLoading(false);
    const timer = win.setTimeout(open, patience);
    const backdrops = [...node.querySelectorAll(views)].flatMap((view) => {
      const src = /url\("?([^")]+)/.exec(win.getComputedStyle(view).backgroundImage)?.[1];
      if (!src) return [];
      const image = new win.Image();
      image.src = src;
      return [image];
    });
    void Promise.allSettled([...backdrops, ...node.querySelectorAll('img')].map((image) => image.decode())).then(open);
    return () => win.clearTimeout(timer);
  }, [ref, active, views]);
  return loading;
}
export function Reveal({ w, name, from = 0, className }: { w: Words; name: string; from?: number; className: string }) {
  if (w.edit) return w.say(name);
  return w
    .t(name)
    .split(/([ \n\t]+)/)
    .map((word, i) =>
      word.trim() ? (
        <span key={i} className={className} style={delay(Number((from + i * 0.055).toFixed(2)))}>
          {word}
        </span>
      ) : (
        word
      ),
    );
}