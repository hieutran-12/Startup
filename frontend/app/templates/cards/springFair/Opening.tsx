'use client';
import { Envelope, Goat, Pic, Plaque, Reveal, Scene, Shower, delay, usePreload, winOf } from './parts';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { buzz, fairTune, ringPrize } from './sound';
import { useState } from 'react';
export function Opening({ w, still, next }: ScreenProps) {
  const [open, setOpen] = useState(false);
  const later = useTimers();
  const preload = usePreload();
  const start = (node: Element) => {
    if (open || w.edit) return;
    const win = winOf(node);
    setOpen(true);
    fairTune(win);
    buzz(win, 30);
    later(() => ringPrize(win), still ? 0 : 650);
    later(next, still ? 0 : 1750);
  };
  return (
    <Scene
      name="opening"
      place="spring"
      w={w}
      still={still}
      data-open={open || undefined}
      decor={
        <>
          <Pic name="lanternOval" className="sf-hang sf-hangLeft" />
          <Pic name="starLamp" className="sf-hang sf-hangRight" />
        </>
      }
    >
      <span ref={preload} hidden />
      <header className="sf-head">
        <h1 className="sf-title sf-big">
          <Reveal w={w} name="Greeting" from={0.2} />
        </h1>
        <p className="sf-sub pt-up" style={delay(0.7)}>
          {w.say('T1')}
        </p>
      </header>
      <button type="button" className="sf-gift" aria-label="Mở Phong Bao Lì Xì" onClick={(e) => start(e.currentTarget)}>
        <span className="sf-giftIn">
          <Envelope word={w.say('T21')} open={open} />
          <Goat pose="peek" className="sf-peeker" />
          <Goat pose="leap" className="sf-jumper" />
          <Pic name="knot" className="sf-charm" />
        </span>
      </button>
      <Plaque className="sf-late" style={delay(1)} disabled={open} onClick={(e) => start(e.currentTarget)}>
        {w.say('T2')}
      </Plaque>
      <i className="sf-flash" />
      {open && !still && <Shower burst={{ petal: 46, blossom: 14, coin: 16, envelope: 5 }} origin={[0.5, 0.5]} power={1.15} />}
    </Scene>
  );
}