'use client';
import { type ComponentType, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { type ScreenProps, type Words, useStill, useTimers, useWords } from './hooks';
import type { CardData, CardMeta } from '../kit';
export type Screen = ComponentType<ScreenProps>;
const fade = 420;
function Play({ w, screens, loop }: { w: Words; screens: Screen[]; loop: number }) {
  const still = useStill();
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const busy = useRef(false);
  const moved = useRef(false);
  const later = useTimers();
  const next = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    setLeaving(true);
    later(() => {
      busy.current = false;
      moved.current = true;
      setLeaving(false);
      setIndex((i) => (i + 1 < screens.length ? i + 1 : loop));
    }, still ? 0 : fade);
  }, [later, still, screens, loop]);
  useEffect(() => {
    if (!moved.current || !stage.current) return;
    stage.current.ownerDocument.defaultView?.scrollTo({ top: 0, behavior: 'instant' });
    stage.current.focus({ preventScroll: true });
  }, [index]);
  const Screen = screens[index];
  return (
    <>
      <p className="jn-steps" role="img" aria-label={`Màn ${index + 1} Trên ${screens.length}`}>
        {screens.map((_, i) => (
          <i key={i} data-on={i <= index || undefined} />
        ))}
      </p>
      <section key={index} ref={stage} tabIndex={-1} className="jn-screen" data-leaving={leaving || undefined}>
        <Screen w={w} still={still} next={next} />
      </section>
    </>
  );
}
export function Journey({ data, meta, screens, board: Board, backdrop, loop = 0 }: { data: CardData | null; meta: CardMeta; screens: Screen[]; board: ComponentType<{ w: Words }>; backdrop?: ReactNode; loop?: number }) {
  const [sample] = useState(meta.sample);
  const w = useWords(data ?? sample, meta);
  return (
    <main className="jn-card">
      {backdrop}
      {w.edit ? <Board w={w} /> : <Play w={w} screens={screens} loop={loop} />}
    </main>
  );
}