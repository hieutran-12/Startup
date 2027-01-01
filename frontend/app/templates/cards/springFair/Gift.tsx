'use client';
import { Envelope, Goat, Pic, Plaque, Reveal, Scene, Shower, delay, winOf } from './parts';
import { buzz, drumSound, paperSound, ringPrize } from './sound';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { formatDay, place } from '../kit';
import { LocationMap } from '../../kit/LocationMap';
import { Burst } from '../journey/Burst';
import { shareResult } from './share';
import { fortunes } from './fortunes';
import { useRef, useState } from 'react';
import { useFair } from './luck';
export function Gift({ w, still, next }: ScreenProps) {
  const { d } = w;
  const fair = useFair();
  const fortune = fair.fortune ?? fortunes[0];
  const [phase, setPhase] = useState<'shut' | 'open' | 'letter'>(w.edit ? 'letter' : 'shut');
  const [told, setTold] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const sheet = useRef<HTMLElement>(null);
  const shots = d.shots.filter((shot) => shot.src).slice(0, 4);
  const events = d.events.filter((event) => event.date || place(event));
  const start = (node: Element) => {
    if (phase !== 'shut') return;
    const win = winOf(node);
    setPhase('open');
    drumSound(win);
    buzz(win, [30, 40, 90]);
    later(() => ringPrize(win), still ? 0 : 520);
    later(() => paperSound(win), still ? 0 : 1300);
    later(() => setPhase('letter'), still ? 0 : 1900);
  };
  const share = async () => {
    if (w.edit || busy || !sheet.current) return;
    setBusy(true);
    setTold(await shareResult(sheet.current.ownerDocument, fortune, w.t('T15'), w.t('T3')));
    setBusy(false);
  };
  const again = () => {
    if (w.edit) return;
    fair.reset();
    next();
  };
  const letter = phase === 'letter';
  return (
    <Scene
      name="gift"
      place="stage"
      w={w}
      still={still}
      data-phase={phase}
      decor={
        <>
          <Pic name="crackers" className="sf-hang sf-hangLeft" />
          <Pic name="crackers" className="sf-hang sf-hangRight" />
        </>
      }
    >
      <h2 className="sf-title sf-gold">
        <Reveal key={letter ? 'wish' : 'hello'} w={w} name={letter ? 'T15' : 'T16'} from={letter ? 0.1 : 0.25} />
      </h2>
      {w.edit && <p className="sf-lead sf-onRed">{w.say('T16')}</p>}
      {!letter && (
        <button type="button" className="sf-gift" aria-label="Mở Phong Bao Lì Xì" onClick={(e) => start(e.currentTarget)}>
          <i className="sf-rays" />
          <span className="sf-giftIn">
            <Envelope word={w.t('T22')} open={phase === 'open'}>
              <span className="sf-slip" />
            </Envelope>
          </span>
          <Goat pose={phase === 'open' ? 'leap' : 'thrilled'} mood={phase === 'open' ? 'leap' : 'dance'} className="sf-fan" />
        </button>
      )}
      {letter && (
        <article ref={sheet} className="sf-letter">
          <p className="sf-to">
            {w.say('T17')} {w.fill('card:recipient', d.recipient, 'Người Nhận', 'missing')},
          </p>
          <div className="sf-message pt-wrap">{w.fill('card:message', d.message, 'Chạm Để Viết Lời Chúc', 'missing')}</div>
          {(shots.length > 0 || w.edit) && (
            <div className="sf-shots" data-edit={w.edit ? 'media' : undefined} data-count={shots.length}>
              {shots.length ? shots.map((shot) => <img key={shot.ID || shot.src} src={shot.src} alt={shot.caption || 'Ảnh Sum Vầy'} />) : <small>Thêm Ảnh Sum Vầy (Không Bắt Buộc)</small>}
            </div>
          )}
          {events.map((event) => (
            <p key={event.ID || event.name} className="sf-event">
              <b>{event.name || 'Hẹn Gặp Nhau'}</b>
              <span>{[event.time, event.date && formatDay(event.date)].filter(Boolean).join(' · ')}</span>
              {place(event) && <span>{place(event)}</span>}
              <LocationMap address={place(event)} mapsURL={event.mapsURL} />
            </p>
          ))}
          <footer className="sf-sign2">
            <span>{w.say('T18')}</span>
            <b>{w.fill('card:sender', d.sender, 'Người Gửi', 'missing')}</b>
          </footer>
        </article>
      )}
      {letter && (
        <div className="sf-after">
          <Goat pose="leap" mood="leap" className="sf-winner" />
          <p className="sf-omen pt-pop" style={delay(0.7)}>
            <Pic name={fortune.charm} />
            <span>
              <small>{w.say('T23')}</small>
              <b>{fortune.name}</b>
            </span>
          </p>
        </div>
      )}
      {told && (
        <p className="sf-told pt-up" role="status">
          {told}
        </p>
      )}
      {letter ? (
        <div className="sf-pair pt-up" style={delay(0.9)}>
          <Plaque className="sf-soft" onClick={again}>
            {w.say('T19')}
          </Plaque>
          <Plaque disabled={busy} data-busy={busy || undefined} onClick={() => void share()}>
            {w.say('T20')}
          </Plaque>
        </div>
      ) : (
        <Plaque className="sf-late" style={delay(0.8)} disabled={phase === 'open'} onClick={(e) => start(e.currentTarget)}>
          {w.say('T24')}
        </Plaque>
      )}
      {w.edit && <p className="sf-lead sf-onRed">{w.say('T24')}</p>}
      {phase !== 'shut' && !still && !w.edit && <Shower key="burst" burst={{ coin: 58, ingot: 8, envelope: 8, paper: 34, petal: 12 }} origin={[0.5, 0.46]} power={1.25} />}
      {letter && !still && !w.edit && <Shower key="rain" behind rain={{ coin: 26, petal: 40, paper: 46, blossom: 10 }} seconds={9} />}
      {letter && !still && !w.edit && <Burst kind="fireworks" waves={7} />}
    </Scene>
  );
}