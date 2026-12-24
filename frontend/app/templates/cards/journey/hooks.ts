import { type ReactNode, useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import type { CardData, CardMeta } from '../kit';
import { type MarkState, mark } from '../../kit/Fill';
export type Words = {
  d: CardData;
  edit: boolean;
  t: (key: string) => string;
  say: (key: string) => ReactNode;
  fill: (target: string, value: string, placeholder: string, state: MarkState) => ReactNode;
};
export type ScreenProps = { w: Words; still: boolean; next: () => void };
export function useWords(d: CardData, meta: CardMeta): Words {
  return useMemo(() => {
    const edit = !!d.edit;
    const t = (key: string) => d.texts[key] ?? meta.texts[key] ?? '';
    const m = (target: string, value: ReactNode, state?: MarkState) => (edit ? mark(target, value, state) : value);
    return { d, edit, t, say: (key) => m(`text:${key}`, t(key)), fill: (target, value, placeholder, state) => (edit ? m(target, value || placeholder, value ? undefined : state) : value) };
  }, [d, meta]);
}
// Hẹn giờ tự hủy khi rời màn
export function useTimers() {
  const timers = useRef(new Set<number>());
  useEffect(() => {
    const active = timers.current;
    return () => {
      active.forEach((ID) => window.clearTimeout(ID));
      active.clear();
    };
  }, []);
  return useCallback((run: () => void, delay: number) => {
    const ID = window.setTimeout(() => {
      timers.current.delete(ID);
      run();
    }, delay);
    timers.current.add(ID);
  }, []);
}
const query = '(prefers-reduced-motion: reduce)';
const watch = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
export const useStill = () => useSyncExternalStore(watch, () => window.matchMedia(query).matches, () => false);
