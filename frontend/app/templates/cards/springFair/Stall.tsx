'use client';
import { Goat, Pic, Plaque, Reveal, Scene, Tube, delay, winOf } from './parts';
import { Typed, linesOf } from '../party/kit';
import type { ScreenProps } from '../journey/hooks';
import { buzz, drumSound } from './sound';
import { useState } from 'react';
export function Stall({ w, still, next }: ScreenProps) {
  const [line, setLine] = useState(0);
  const lines = linesOf(w.t('T5'));
  const chat = (node: Element) => {
    if (w.edit) return;
    setLine((n) => n + 1);
    drumSound(winOf(node));
    buzz(winOf(node), 18);
  };
  return (
    <Scene name="stall" place="street" w={w} still={still}>
      <h2 className="sf-guide pt-up" style={delay(0.25)}>
        <Reveal w={w} name="T4" from={0.3} />
      </h2>
      <div className="sf-booth">
        <span className="sf-inside">
          <i />
          <Pic name="lanternOval" className="sf-lampLeft" />
          <Pic name="lanternOval" className="sf-lampRight" />
        </span>
        <button type="button" className="sf-hostSeat" aria-label="Trò Chuyện Với Chú Dê" onClick={(e) => chat(e.currentTarget)}>
          <span key={line} className="sf-poke">
            <Goat pose={line % 3 === 2 ? 'thrilled' : 'host'} />
          </span>
        </button>
        <Pic name="stall" className="sf-stallArt" />
        <strong className="sf-sign">{w.say('T3')}</strong>
        <span className="sf-counterTube">
          <Tube word="" />
        </span>
        {w.edit ? (
          <p className="sf-bubble sf-list pt-wrap">{w.say('T5')}</p>
        ) : (
          lines.length > 0 && (
            <p key={line} className="sf-bubble pt-pop" style={delay(line ? 0 : 1)} role="status">
              <Typed text={lines[line % lines.length]} still={still} speed={26} delay={line ? 0 : 1100} />
            </p>
          )
        )}
        <Plaque className="sf-late" style={delay(0.9)} onClick={next}>
          {w.say('T6')}
        </Plaque>
      </div>
      <Pic name="cluster" className="sf-corner sf-cornerLeft" />
      <Pic name="cluster" className="sf-corner sf-cornerRight" />
    </Scene>
  );
}