'use client';
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { Goat, Lantern, Pic, Plate, Reveal, Scene, Tag, delay, winOf } from './parts';
import { buzz, emberSound, glowSound, riseSound } from './sound';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { useFlame } from './flame';
import { useNight } from './Night';
import { wishes } from './wishes';
type Phase = 'dim' | 'ready' | 'away';
const lift = 46;
export function Light({ w, still, next }: ScreenProps) {
  const night = useNight();
  const wish = night.wish ?? wishes[0];
  const stage = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('dim');
  const later = useTimers();
  const from = useRef<number | null>(null);
  const [holding, setHolding] = useState(false);
  const { press, puff } = useFlame({
    stage,
    active: !w.edit && phase === 'dim',
    onBeat: (glow) => stage.current && emberSound(winOf(stage.current), glow),
    onDone: (held) => {
      setPhase('ready');
      setHolding(held);
      if (!stage.current) return;
      glowSound(winOf(stage.current));
      buzz(winOf(stage.current), [30, 50, 60]);
    },
  });
  const release = () => {
    if (phase !== 'ready' || !stage.current) return;
    stage.current.style.setProperty('--pull', '0px');
    setPhase('away');
    riseSound(winOf(stage.current));
    buzz(winOf(stage.current), 40);
    later(next, still ? 300 : 3500);
  };
  const letGo = useRef(release);
  useEffect(() => {
    letGo.current = release;
  });
  useEffect(() => {
    const win = stage.current && winOf(stage.current);
    if (!holding || !win) return;
    const open = () => letGo.current();
    win.addEventListener('pointerup', open, { once: true });
    return () => win.removeEventListener('pointerup', open);
  }, [holding]);
  const down = (e: PointerEvent) => {
    if (e.button > 0 || w.edit) return;
    if (phase === 'dim') press();
    if (phase === 'ready') {
      from.current = e.clientY;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  const move = (e: PointerEvent) => {
    if (from.current === null || phase !== 'ready') return;
    const pulled = Math.min(20, e.clientY - from.current);
    stage.current?.style.setProperty('--pull', `${pulled}px`);
    if (pulled < -lift) {
      from.current = null;
      release();
    }
  };
  const up = () => {
    from.current = null;
    stage.current?.style.setProperty('--pull', '0px');
  };
  const type = (e: KeyboardEvent) => {
    if (e.repeat || (e.key !== ' ' && e.key !== 'Enter')) return;
    e.preventDefault();
    if (phase === 'dim') puff();
    else release();
  };
  const hold = { onPointerDown: down, onKeyDown: type, onContextMenu: (e: { preventDefault: () => void }) => e.preventDefault() };
  const ready = phase !== 'dim';
  return (
    <Scene name="light" view={phase === 'away' ? 'sky' : 'bank'} w={w} data-phase={phase}>
      <h2 key={ready ? 'ready' : 'dim'} className="tl-title tl-ui">
        <Reveal w={w} name={ready ? 'T8' : 'T6'} from={ready ? 0 : 0.3} />
      </h2>
      {w.edit && <p className="tl-sub">{w.say('T8')}</p>}
      <div ref={stage} className="tl-stage tl-stay" style={w.edit ? ({ '--glow': 0.75 } as CSSProperties) : undefined}>
        <button type="button" className="tl-lantern" aria-label={ready ? 'Thả Đèn Lên Trời' : 'Giữ Để Thắp Đèn'} {...hold} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <span className="tl-float">
            <Lantern word={wish.short}>
              <Tag wish={wish} className="tl-tied" />
            </Lantern>
          </span>
        </button>
        <span className="tl-embers tl-ui" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ '--i': i, '--x': `${((i * 47) % 100) - 50}`, '--t': `${0.9 + ((i * 5) % 6) / 10}s` } as CSSProperties} />
          ))}
        </span>
        <span className="tl-holder">
          <Goat pose={phase === 'away' ? 'leap' : 'lift'}>
            {phase !== 'away' && (
              <span className="tl-candle">
                <Pic name="candle" />
              </span>
            )}
          </Goat>
        </span>
      </div>
      {phase === 'dim' ? (
        <Plate key="hold" className="tl-hold tl-late" style={delay(0.8)} {...hold}>
          {w.say('T7')}
        </Plate>
      ) : (
        <Plate key="free" className="tl-ui pt-pop" disabled={phase === 'away'} onClick={release}>
          {w.say('T9')}
        </Plate>
      )}
      {w.edit && <p className="tl-sub">{w.say('T9')}</p>}
    </Scene>
  );
}