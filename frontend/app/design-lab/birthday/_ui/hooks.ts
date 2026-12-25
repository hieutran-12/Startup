'use client';
import { type PointerEvent, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(reducedQuery).matches, () => false);
// Gắn data-in cho các phần tử [data-reveal] khi cuộn tới
export function useReveal<T extends HTMLElement>(dependency: unknown = null) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const seen = new IntersectionObserver(
      (items) => {
        for (const item of items) {
          if (!item.isIntersecting) continue;
          item.target.setAttribute('data-in', '');
          seen.unobserve(item.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    host.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [dependency]);
  return ref;
}
// Parallax theo con trỏ: đặt --px, --py trong khoảng -1..1
export function usePointerDepth() {
  return useCallback((e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty('--py', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  }, []);
}
const draftKey = 'ketduyenBirthdayLab';
export type LabDraft = { kind: 'invite' | 'greet'; concept: string; opening?: string; steps?: string[]; values: Record<string, string>; config: Record<string, Record<string, string>> };
export const saveDraft = (draft: LabDraft) => {
  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
  } catch {}
};
export const readDraft = (kind: LabDraft['kind']): LabDraft | null => {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(draftKey) ?? 'null') as LabDraft | null;
    return parsed?.kind === kind ? parsed : null;
  } catch {
    return null;
  }
};
export function useDraft(kind: LabDraft['kind']): LabDraft | null {
  const [draft, setDraft] = useState<LabDraft | null>(null);
  useEffect(() => setDraft(readDraft(kind)), [kind]);
  return draft;
}
