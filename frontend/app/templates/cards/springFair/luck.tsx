'use client';
import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { type Fortune, drawFortune, fortuneOf } from './fortunes';
type Fair = { fortune: Fortune | null; draw: () => Fortune; reset: () => void };
const FairContext = createContext<Fair | null>(null);
export function useFair() {
  const fair = useContext(FairContext);
  if (!fair) throw new Error('useFair Cần Nằm Trong FairProvider');
  return fair;
}
type Saved = { key: string | null; previous: string | null };
const blank: Saved = { key: null, previous: null };
const storageKey = (slug: string) => `springFair:${slug}`;
function read(slug: string): Saved {
  try {
    const { key, previous } = JSON.parse(sessionStorage.getItem(storageKey(slug)) ?? '{}') as Partial<Saved>;
    return { key: fortuneOf(key ?? null)?.key ?? null, previous: previous ?? null };
  } catch {
    return blank;
  }
}
function write(slug: string, saved: Saved) {
  try {
    sessionStorage.setItem(storageKey(slug), JSON.stringify(saved));
  } catch {
  }
}
export function FairProvider({ slug, children }: { slug?: string; children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(blank);
  useEffect(() => {
    setSaved(read(slug ?? window.location.pathname));
  }, [slug]);
  const save = useCallback(
    (next: Saved) => {
      setSaved(next);
      write(slug ?? window.location.pathname, next);
    },
    [slug],
  );
  const value = useMemo<Fair>(
    () => ({
      fortune: fortuneOf(saved.key),
      draw: () => {
        const fortune = fortuneOf(saved.key) ?? drawFortune(saved.previous);
        save({ key: fortune.key, previous: saved.previous });
        return fortune;
      },
      reset: () => save({ key: null, previous: saved.key ?? saved.previous }),
    }),
    [saved, save],
  );
  return <FairContext value={value}>{children}</FairContext>;
}