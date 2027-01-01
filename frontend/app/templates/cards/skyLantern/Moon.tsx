'use client';
import { Goat, Pic, Plate, Reveal, Scene, Shower, Tag, delay } from './parts';
import { useRef, useState } from 'react';
import { Burst } from '../journey/Burst';
import { LetterBody } from '../festive/Letter';
import type { ScreenProps } from '../journey/hooks';
import { shareWish } from './share';
import { useNight } from './Night';
import { wishes } from './wishes';
export function Moon({ w, still, next }: ScreenProps) {
  const night = useNight();
  const wish = night.wish ?? wishes[0];
  const sheet = useRef<HTMLElement>(null);
  const [told, setTold] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const share = async () => {
    if (w.edit || busy || !sheet.current) return;
    setBusy(true);
    setTold(await shareWish(sheet.current.ownerDocument, wish, w.t('T13')));
    setBusy(false);
  };
  return (
    <Scene name="moon" view="moon" w={w}>
      <h2 className="tl-title">
        <span>
          <Reveal w={w} name="T13" from={0.3} />
        </span>
      </h2>
      <article ref={sheet} className="tl-letter">
        <LetterBody w={w} prefix="tl" greeting="T14" closing="T15">
          <div className="tl-omen">
            <Tag wish={wish} />
            <p>
              <small>{w.say('T16')}</small>
              <span>{wish.blessing}</span>
            </p>
          </div>
        </LetterBody>
      </article>
      <div className="tl-after">
        <Goat pose="leap" className="tl-cheer" />
        {told ? (
          <p className="tl-bubble pt-pop" role="status">
            {told}
          </p>
        ) : (
          (night.caught.length > 0 || w.edit) && (
            <p className="tl-bubble tl-purse pt-pop" style={delay(1)}>
              <Pic name="envelope" />
              <span>
                {w.say('T17')} <b>{w.edit ? 6 : night.caught.length} Lộc</b>
              </span>
            </p>
          )
        )}
      </div>
      <div className="tl-pair tl-late" style={delay(0.9)}>
        <Plate
          className="tl-soft"
          onClick={() => {
            if (w.edit) return;
            night.restart();
            next();
          }}
        >
          {w.say('T18')}
        </Plate>
        <Plate disabled={busy} onClick={() => void share()}>
          {w.say('T19')}
        </Plate>
      </div>
      {!still && !w.edit && <Shower behind rain={{ coin: 6, petal: 26, blossom: 14 }} seconds={9} />}
      {!still && !w.edit && <Burst kind="fireworks" waves={6} />}
    </Scene>
  );
}