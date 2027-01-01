'use client';
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { Goat, Pic, Plaque, Reveal, Scene, Shower, Tube, winOf } from './parts';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { buzz, rattleSound, stickSound } from './sound';
import { useShake } from '../luckyGoat/parts';
import { linesOf } from '../party/kit';
import { useRattle } from './rattle';
import { useFair } from './luck';
const coins = [0, 1, 2, 3, 4];
export function Shake({ w, still, next }: ScreenProps) {
  const { draw } = useFair();
  const stage = useRef<HTMLDivElement>(null);
  const [lively, setLively] = useState(false);
  const [done, setDone] = useState(false);
  const [cheer, setCheer] = useState(0);
  const later = useTimers();
  const lines = linesOf(w.t('T10'));
  const { press, jolt } = useRattle({
    stage,
    active: !w.edit && !done,
    onBeat: (power) => {
      const win = stage.current && winOf(stage.current);
      if (win) {
        rattleSound(win, power);
        buzz(win, 12);
      }
      setLively(power > 0.3);
    },
    onDone: () => {
      const win = stage.current && winOf(stage.current);
      setDone(true);
      setLively(true);
      draw();
      if (win) {
        stickSound(win);
        buzz(win, [40, 60, 120]);
      }
      later(next, still ? 1200 : 3000);
    },
  });
  const { anchor, access, allow } = useShake(!w.edit && !done, jolt);
  useEffect(() => {
    if (!lively || done) return;
    const timer = window.setInterval(() => setCheer((n) => n + 1), 1500);
    const rest = window.setTimeout(() => setLively(false), 4000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(rest);
    };
  }, [lively, done]);
  const hold = (e: PointerEvent) => {
    if (e.button > 0) return;
    if (access === 'ask') void allow();
    press();
  };
  const holdKey = (e: KeyboardEvent) => {
    if (e.repeat || (e.key !== ' ' && e.key !== 'Enter')) return;
    e.preventDefault();
    jolt();
  };
  const grip = { onPointerDown: hold, onKeyDown: holdKey, onContextMenu: (e: { preventDefault: () => void }) => e.preventDefault() };
  return (
    <Scene name="shake" place="haze" w={w} still={still} data-lively={lively || undefined} data-done={done || undefined}>
      <span ref={anchor} hidden />
      <header className="sf-head">
        <h2 className="sf-title">{done ? w.say('T11') : <Reveal w={w} name="T7" from={0.2} />}</h2>
        <p className="sf-lead sf-hint">{w.say('T8')}</p>
        {w.edit && <p className="sf-lead">{w.say('T11')}</p>}
      </header>
      <div ref={stage} className="sf-arena">
        <i className="sf-rays" />
        <span className="sf-floor" />
        <button type="button" className="sf-grip" aria-label="Giữ Để Lắc Ống Xăm" disabled={done} {...grip}>
          <span className="sf-swing">
            <Tube word={w.say('T21')} chosen={done} />
          </span>
          <i className="sf-whoosh sf-whooshLeft" />
          <i className="sf-whoosh sf-whooshRight" />
        </button>
        <Goat pose={done ? 'leap' : lively ? 'thrilled' : 'nervous'} mood={done ? 'leap' : lively ? 'dance' : 'tremble'} className="sf-fan" />
        {w.edit ? (
          <p className="sf-bubble sf-list pt-wrap">{w.say('T10')}</p>
        ) : (
          lines.length > 0 &&
          !done && (
            <p key={cheer} className="sf-bubble pt-pop" role="status">
              {lines[cheer % lines.length]}
            </p>
          )
        )}
        <p className="sf-meter" aria-hidden="true">
          {coins.map((i) => (
            <span key={i} style={{ '--i': i } as CSSProperties}>
              <Pic name="coin" />
              <Pic name="coin" />
            </span>
          ))}
        </p>
      </div>
      <Plaque className="sf-hold" disabled={done} {...grip}>
        {w.say('T9')}
      </Plaque>
      {done && !still && <Shower burst={{ coin: 24, petal: 26, blossom: 8, paper: 30 }} origin={[0.5, 0.42]} />}
    </Scene>
  );
}