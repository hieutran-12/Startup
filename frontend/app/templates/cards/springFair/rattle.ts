import { type RefObject, useCallback, useEffect, useRef } from 'react';
const goal = 2.4;
const joltWorth = 0.32;
const pressWorth = 0.18;
export function useRattle({ stage, active, onBeat, onDone }: { stage: RefObject<HTMLElement | null>; active: boolean; onBeat: (energy: number) => void; onDone: () => void }) {
  const held = useRef(false);
  const energy = useRef(0);
  const spent = useRef(0);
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
    let phase = 0;
    held.current = false;
    energy.current = 0;
    spent.current = 0;
    const loop = (now: number) => {
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0;
      before = now;
      energy.current = held.current ? Math.min(1, energy.current + dt * 2.6) : Math.max(0, energy.current - dt * 1.5);
      const power = energy.current;
      spent.current += dt * power;
      phase += dt * (10 + power * 14);
      node.style.setProperty('--swing', (Math.sin(phase) * power).toFixed(3));
      node.style.setProperty('--hop', (Math.abs(Math.sin(phase * 1.07)) * power).toFixed(3));
      node.style.setProperty('--power', power.toFixed(3));
      node.style.setProperty('--progress', Math.min(1, spent.current / goal).toFixed(3));
      beat += dt * power;
      if (beat > 0.11) {
        beat = 0;
        latest.current.onBeat(power);
      }
      if (spent.current >= goal) return latest.current.onDone();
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
      for (const name of ['--swing', '--hop', '--power', '--progress']) node.style.removeProperty(name);
    };
  }, [stage, active]);
  const press = useCallback(() => {
    held.current = true;
    energy.current = Math.max(energy.current, 0.6);
    spent.current += pressWorth;
  }, []);
  const jolt = useCallback(() => {
    energy.current = Math.min(1, energy.current + 0.55);
    spent.current += joltWorth;
  }, []);
  return { press, jolt };
}