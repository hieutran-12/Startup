'use client';
import { type CSSProperties, useEffect, useState } from 'react';
import { Goat, Lantern, Pic, Plate, Reveal, Scene, Tag, winOf } from './parts';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { buzz, catchSound, ringPrize } from './sound';
import { treats, wishes } from './wishes';
import { useNight } from './Night';
const floaters: [name: string, x: number, y: number, size: number, seconds: number][] = [
  ['skyRound', -128, 24, 82, 5.2],
  ['skyTall', 130, 26, 66, 6.1],
  ['skyTilt', -146, 42, 74, 5.6],
  ['skyLow', 142, 44, 78, 4.8],
  ['skyTall', -108, 59, 62, 6.6],
  ['skyRound', 122, 62, 74, 5.4],
];
const loot = ['coin', 'envelope', 'coinTilt', 'plum', 'ingot', 'coin', 'petal', 'coinTilt', 'envelope', 'plum'];
export function Sky({ w, still, next }: ScreenProps) {
  const { wish: chosen, caught, collect } = useNight();
  const wish = chosen ?? wishes[0];
  const [popped, setPopped] = useState<number[]>([]);
  const [patient, setPatient] = useState(false);
  const later = useTimers();
  const all = popped.length === floaters.length;
  useEffect(() => {
    if (!w.edit) later(() => setPatient(true), 12000);
  }, [w.edit, later]);
  const pop = (index: number, node: Element) => {
    if (w.edit || popped.includes(index)) return;
    const win = winOf(node);
    setPopped((before) => [...before, index]);
    collect(index);
    catchSound(win, popped.length * 2);
    buzz(win, 22);
    if (popped.length === floaters.length - 1) later(() => ringPrize(win), 350);
  };
  const last = popped.at(-1);
  const open = popped.length > 2 || patient || caught.length > 2 || w.edit;
  return (
    <Scene name="sky" view="sky" w={w} data-all={all || undefined}>
      <h2 className="tl-title">
        <Reveal w={w} name="T10" from={0.2} />
      </h2>
      <span className="tl-lantern tl-mine" aria-hidden="true">
        <span className="tl-float">
          <Lantern word={wish.short} lit>
            <Tag wish={wish} className="tl-tied" />
          </Lantern>
        </span>
      </span>
      <div className="tl-floaters">
        {floaters.map(([name, x, y, size, seconds], i) => (
          <button
            key={i}
            type="button"
            className="tl-floater"
            data-popped={popped.includes(i) || undefined}
            aria-label={popped.includes(i) ? treats[i] : `Đèn Lộc ${i + 1}`}
            style={{ '--x': x, '--y': y, '--s': size, '--t': `${seconds}s`, '--i': i } as CSSProperties}
            onClick={(e) => pop(i, e.currentTarget)}
          >
            <span className="tl-bob">
              <Pic name={name} />
            </span>
            {popped.includes(i) && !still && (
              <span className="tl-loot" aria-hidden="true">
                {loot.map((item, k) => (
                  <Pic key={k} name={item} style={{ '--k': k, '--a': `${((k * 137) % 200) - 100}`, '--r': `${((k * 83) % 360) - 180}deg` } as CSSProperties} />
                ))}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="tl-ask tl-cloudy">
        <span className="tl-rider">
          <Goat pose="leap" />
          <Pic name="cloud" className="tl-cloud" />
        </span>
        <div>
          <p key={last ?? 'none'} className="tl-bubble pt-pop" role="status">
            {last === undefined || w.edit ? w.say('T11') : `${treats[last]}! ${all ? 'Đủ Cả Rồi!' : `Còn ${floaters.length - popped.length} Đèn Nữa.`}`}
          </p>
          <p className="tl-count" aria-hidden="true">
            {floaters.map((_, i) => (
              <Pic key={i} name="plum" className={i < popped.length ? 'tl-got' : ''} />
            ))}
          </p>
          <Plate className={open ? 'tl-late' : 'tl-wait'} disabled={!open} onClick={() => !w.edit && next()}>
            {w.say('T12')}
          </Plate>
        </div>
      </div>
    </Scene>
  );
}