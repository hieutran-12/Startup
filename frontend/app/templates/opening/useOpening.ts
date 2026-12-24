import { useCallback, useEffect, useRef, useState } from 'react';
import { burstParticles, type Burst } from './particles';
import { awayAt, doneAt, watchdog } from './timing';
import type { ParticleType } from './types';
export type Phase = 'idle' | 'opening' | 'away' | 'done';
export function useOpening({ doc, particles, onOpen, onDone }: { doc: Document; particles: { type: ParticleType; colors: string[] }; onOpen: () => void; onDone: (opened: boolean) => void }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [burst, setBurst] = useState<Burst[]>([]);
  const phaseRef = useRef<Phase>('idle');
  const finished = useRef(false);
  const didOpen = useRef(false);
  const timers = useRef<number[]>([]);
  const cbs = useRef({ onOpen, onDone });
  useEffect(() => {
    cbs.current = { onOpen, onDone };
  }, [onOpen, onDone]);
  const win = doc.defaultView;
  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);
  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    phaseRef.current = 'done';
    setPhase('done');
    cbs.current.onDone(didOpen.current);
  }, []);
  const open = useCallback(() => {
    if (phaseRef.current !== 'idle') return;
    phaseRef.current = 'opening';
    didOpen.current = true;
    setPhase('opening');
    cbs.current.onOpen();
    timers.current.push(
      window.setTimeout(() => {
        try {
          setBurst(burstParticles(particles.colors, particles.type));
        } catch {
        }
        phaseRef.current = 'away';
        setPhase('away');
      }, awayAt),
      window.setTimeout(finish, doneAt),
    );
  }, [finish, particles.colors, particles.type]);
  useEffect(() => {
    if (phase !== 'opening' && phase !== 'away') return;
    let t = window.setTimeout(finish, watchdog);
    const visible = () => {
      if (doc.visibilityState !== 'visible') return;
      window.clearTimeout(t);
      t = window.setTimeout(finish, watchdog);
    };
    doc.addEventListener('visibilitychange', visible);
    return () => {
      window.clearTimeout(t);
      doc.removeEventListener('visibilitychange', visible);
    };
  }, [phase, doc, finish]);
  return { phase, burst, open, win };
}
