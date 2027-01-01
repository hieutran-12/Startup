'use client';
import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { type Wish, type WishKey, wishOf } from './wishes';
export type View = 'town' | 'wish' | 'bank' | 'sky' | 'moon';
type Saved = { wish: WishKey | null; caught: number[] };
type Night = { wish: Wish | null; caught: number[]; choose: (key: WishKey) => void; collect: (index: number) => void; restart: () => void; view: View; lit: boolean; look: (view: View, lit: boolean) => void };
const NightContext = createContext<Night | null>(null);
export function useNight() {
  const night = useContext(NightContext);
  if (!night) throw new Error('useNight Cần Nằm Trong NightProvider');
  return night;
}
const blank: Saved = { wish: null, caught: [] };
const storageKey = (slug?: string) => `skyLantern:${slug ?? window.location.pathname}`;
function read(slug?: string): Saved {
  try {
    const { wish, caught } = JSON.parse(sessionStorage.getItem(storageKey(slug)) ?? '{}') as Partial<Saved>;
    return { wish: wishOf(wish ?? null)?.key ?? null, caught: Array.isArray(caught) ? caught.filter((i) => Number.isInteger(i) && i >= 0 && i < 6) : [] };
  } catch {
    return blank;
  }
}
export function NightProvider({ slug, children }: { slug?: string; children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(blank);
  const [scene, setScene] = useState<{ view: View; lit: boolean }>({ view: 'town', lit: false });
  useEffect(() => setSaved(read(slug)), [slug]);
  const save = useCallback(
    (change: (before: Saved) => Saved) =>
      setSaved((before) => {
        const after = change(before);
        try {
          sessionStorage.setItem(storageKey(slug), JSON.stringify(after));
        } catch {
        }
        return after;
      }),
    [slug],
  );
  const look = useCallback((view: View, lit: boolean) => setScene((before) => (before.view === view && before.lit === lit ? before : { view, lit })), []);
  const value = useMemo<Night>(
    () => ({
      ...scene,
      look,
      wish: wishOf(saved.wish),
      caught: saved.caught,
      choose: (key) => save(() => ({ wish: key, caught: [] })),
      collect: (index) => save((before) => (before.caught.includes(index) ? before : { ...before, caught: [...before.caught, index] })),
      restart: () => save(() => blank),
    }),
    [scene, look, saved, save],
  );
  return <NightContext value={value}>{children}</NightContext>;
}