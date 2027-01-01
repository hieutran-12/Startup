import { type RefObject, useCallback, useEffect, useRef } from 'react';
const seconds = 2.3;
const tapLimit = 0.3;
export function useFlame({ stage, active, onBeat, onDone }: { stage: RefObject<HTMLElement | null>; active: boolean; onBeat: (glow: number) => void; onDone: (held: boolean) => void }) {
  const held = useRef(false);
  const glow = useRef(0);
  const latest = useRef({ onBeat, onDone });
  useEffect(() => {
    latest.current = { onBeat, onDone };
  });
  useEffect(() => {
    const node = stage.current;
    const win = node?.ownerDocument.defaultView;
    if (!node || !win || !active) return;
    let frame = 0;
    let before = 0;
    let beat = 0;
    let shown = 0;
    let heldFor = 0;
    held.current = false;
    glow.current = 0;
    const loop = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0;
      before = now;
      glow.current = held.current ? glow.current + dt / seconds : Math.max(0, glow.current - dt * 0.05);
      shown += (Math.min(1, glow.current) - shown) * Math.min(1, dt * 9);
      node.style.setProperty('--glow', shown.toFixed(3));
      node.style.setProperty('--burn', held.current ? '1' : '0');
      heldFor = held.current ? heldFor + dt : 0;
      beat += held.current ? dt : 0;
      if (beat > 0.14) {
        beat = 0;
        latest.current.onBeat(shown);
      }
      if (glow.current >= 1) {
        node.style.setProperty('--glow', '1');
        node.style.setProperty('--burn', '0');
        return latest.current.onDone(heldFor > tapLimit);
      }
      frame = win.requestAnimationFrame(loop);
    };
    frame = win.requestAnimationFrame(loop);
    const release = () => {
      held.current = false;
    };
    win.addEventListener('pointerup', release);
    win.addEventListener('pointercancel', release);
    win.addEventListener('blur', release);
    return () => {
      win.cancelAnimationFrame(frame);
      win.removeEventListener('pointerup', release);
      win.removeEventListener('pointercancel', release);
      win.removeEventListener('blur', release);
    };
  }, [stage, active]);
  const press = useCallback(() => {
    held.current = true;
    glow.current += 0.06;
  }, []);
  const puff = useCallback(() => {
    glow.current += 0.16;
  }, []);
  return { press, puff };
}