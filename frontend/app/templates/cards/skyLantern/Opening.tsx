'use client';
import { Goat, Plate, Reveal, Scene, delay, winOf } from './parts';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { buzz, lampSound } from './sound';
import { useState } from 'react';
export function Opening({ w, still, next }: ScreenProps) {
  const [lit, setLit] = useState(w.edit);
  const later = useTimers();
  const start = (node: Element) => {
    if (lit || w.edit) return;
    const win = winOf(node);
    setLit(true);
    lampSound(win);
    buzz(win, 24);
    later(next, still ? 500 : 3300);
  };
  return (
    <Scene name="opening" view="town" lit={lit} w={w}>
      <header className="tl-head">
        <h1 className="tl-title tl-big">
          <Reveal w={w} name="Greeting" from={0.4} />
        </h1>
        <p className="tl-sub tl-late" style={delay(1.1)}>
          {w.say('T1')}
        </p>
      </header>
      <button type="button" className="tl-boat" aria-label="Thắp Sáng Phố Đêm" onClick={(e) => start(e.currentTarget)}>
        <i className="tl-boatGlow" />
        <Goat pose="boat" />
      </button>
      <Plate className="tl-late" style={delay(1.4)} disabled={lit && !w.edit} onClick={(e) => start(e.currentTarget)}>
        {w.say('T2')}
      </Plate>
    </Scene>
  );
}