'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import UI from './shared.module.css';
import { m } from 'motion/react';
type Phase = 'idle' | 'going' | 'done';
let trip: { shown: boolean } | null = null;
const patience = 140;
const giveUp = 12000;
export const isArriving = () => trip !== null;
function leadsElsewhere(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link?.href || link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('aria-haspopup')) return false;
  const to = new URL(link.href, window.location.href);
  return to.origin === window.location.origin && to.pathname !== window.location.pathname;
}
export function RouteLine() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  useEffect(() => {
    if (!trip) return;
    setPhase(trip.shown ? 'done' : 'idle');
    trip = null;
  }, [pathname]);
  useEffect(() => {
    let show = 0;
    let stop = 0;
    const clear = () => {
      window.clearTimeout(show);
      window.clearTimeout(stop);
    };
    const onClick = (event: MouseEvent) => {
      if (!leadsElsewhere(event)) return;
      clear();
      trip = { shown: false };
      show = window.setTimeout(() => {
        if (!trip) return;
        trip.shown = true;
        setPhase('going');
      }, patience);
      stop = window.setTimeout(() => {
        trip = null;
        setPhase('idle');
      }, giveUp);
    };
    document.addEventListener('click', onClick);
    return () => {
      clear();
      document.removeEventListener('click', onClick);
    };
  }, [pathname]);
  if (phase === 'idle') return null;
  if (phase === 'going') return <m.span key="going" className={UI.routeLine} aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 0.82 }} transition={{ duration: 7, ease: [0.1, 0.7, 0.2, 1] }} />;
  return <m.span key="done" className={UI.routeLine} aria-hidden="true" initial={{ scaleX: 0.7, opacity: 1 }} animate={{ scaleX: 1, opacity: 0 }} transition={{ scaleX: { duration: 0.28 }, opacity: { duration: 0.22, delay: 0.24 } }} onAnimationComplete={() => setPhase('idle')} />;
}