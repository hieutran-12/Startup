'use client';
import { Goat, Pic, Plaque, Scene, Shower, Stars, delay, winOf } from './parts';
import { Typed, useBeats } from '../party/kit';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { useEffect, useRef } from 'react';
import { buzz, paperSound, ringCoin } from './sound';
import { fortunes } from './fortunes';
import { useFair } from './luck';
export function Reading({ w, still, next }: ScreenProps) {
  const fair = useFair();
  const fortune = fair.fortune ?? fortunes[0];
  const quick = still || w.edit;
  const read = 1500 + fortune.verdict.length * 24;
  const beat = useBeats([900, 1500, read + 250, read + 900, read + 1300], true, quick);
  const ref = useRef<HTMLDivElement>(null);
  const later = useTimers();
  useEffect(() => {
    const win = ref.current && winOf(ref.current);
    if (!win || quick) return;
    paperSound(win);
    later(() => paperSound(win), 380);
    later(() => ringCoin(win), 1000);
    later(() => buzz(win, 24), 1000);
  }, [later, quick]);
  const shown = (n: number) => beat >= n || quick || undefined;
  return (
    <Scene name="reading" place="haze" w={w} still={still} data-rare={fortune.rare || undefined}>
      <div ref={ref} className="sf-scroll">
        <span className="sf-reader">
          <Goat pose={fortune.pose} mood="dance" />
          <Pic name={fortune.charm} className="sf-token" />
        </span>
        <span className="sf-sheet">
          <Pic name="rollPaper" />
        </span>
        <Pic name="rollTop" className="sf-rollTop" />
        <Pic name="rollEnd" className="sf-rollEnd" />
        <article className="sf-words" aria-live="polite">
          <p className="sf-tag" data-on={shown(1)}>
            {w.say('T12')} · {fortune.level}
          </p>
          <h2 className="sf-name" data-on={shown(1)}>
            {fortune.name}
          </h2>
          <div data-on={shown(1)}>
            <Stars fortune={fortune} />
          </div>
          <p className="sf-verdict">{beat >= 2 || quick ? <Typed text={fortune.verdict} still={quick} speed={24} /> : <span className="pt-ghost">{fortune.verdict}</span>}</p>
          <div className="sf-advice" data-on={shown(3)}>
            <h3>{w.say('T13')}</h3>
            <p>{fortune.advice}</p>
          </div>
        </article>
      </div>
      <Plaque className="sf-late" style={delay(0)} data-on={shown(5)} data-wait="" disabled={!shown(4)} onClick={next}>
        {w.say('T14')}
      </Plaque>
      {!still && !w.edit && <Shower behind burst={{ coin: 26, petal: 24 }} rain={{ petal: 34, blossom: 12, coin: fortune.stars * 7 }} seconds={8} origin={[0.5, 0.3]} power={1.1} />}
    </Scene>
  );
}