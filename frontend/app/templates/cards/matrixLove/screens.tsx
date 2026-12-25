'use client';
import { type CSSProperties, useEffect, useState } from 'react';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { type Photo, Shot, Typed, captionOf, linesOf, photosOf } from '../party/kit';
import { Dots, EmberHeart, asset } from './paint';

export function Countdown({ w, still, next }: ScreenProps) {
  const words = [...linesOf(w.t('T2')), '♥'];
  const list = ['3', '2', '1', ...words];
  const [at, setAt] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!started || w.edit) return;
    const last = at >= list.length - 1;
    const timer = window.setTimeout(() => (last ? next() : setAt(at + 1)), last ? 2100 : at < 3 ? 1300 : 1700);
    return () => window.clearTimeout(timer);
  }, [at, started, w.edit, list.length, next]);
  if (!started && !w.edit)
    return (
      <div className="pt-screen ml-start">
        {w.d.recipient && <p className="ml-for">{w.d.recipient}</p>}
        <button type="button" className="ml-button" onClick={() => setStarted(true)}>
          {w.t('T1')}
        </button>
      </div>
    );
  return (
    <div className="pt-screen ml-count" onClick={w.edit ? undefined : () => setAt((i) => Math.min(list.length - 1, i + 1))}>
      <Dots text={w.edit ? '♥' : list[at]} still={still} />
      <p className="pt-sr" aria-live="assertive">
        {list[at]}
      </p>
      {w.edit && (
        <div className="ml-edit">
          <p className="ml-for">{w.fill('card:recipient', w.d.recipient, 'Tên Người Nhận', 'missing')}</p>
          <span className="ml-button">{w.say('T1')}</span>
          <p className="pt-wrap">{w.say('T2')}</p>
        </div>
      )}
    </div>
  );
}

// Đầu bấc của từng cây nến trong ảnh, tính theo phần trăm bức ảnh
const wicks = [[41.2, 22.4, 1], [44.1, 23.8, 0.86], [45.7, 22.2, 1], [49.7, 22.4, 0.95], [51.4, 22.4, 1.05], [56.4, 23.7, 0.9], [58.8, 23.5, 1]];
export function Party({ w, next, still }: ScreenProps) {
  const later = useTimers();
  useEffect(() => {
    if (!still) later(next, 7000);
  }, [later, next, still]);
  return (
    <div className="pt-screen ml-party" onClick={w.edit ? undefined : next}>
      <p className="ml-banner">{w.say('T3')}</p>
      <div className="ml-kittens">
        <img src={asset('kittens')} alt="Hai chú mèo ngồi bên bánh sinh nhật" draggable={false} />
        <span className="ml-candlelight" aria-hidden="true" />
        {wicks.map(([x, y, size], i) => (
          <i key={x} className="ml-flame" style={{ left: `${x}%`, top: `${y}%`, '--s': size, '--d': `${i * -0.37}s` } as CSSProperties} aria-hidden="true" />
        ))}
      </div>
    </div>
  );
}

const Page = ({ photo, w }: { photo?: Photo; w: ScreenProps['w'] }) => (photo ? <Shot photo={photo} w={w} /> : <span className="ml-blank" />);

export function Book({ w, still, next }: ScreenProps) {
  const notes = linesOf(w.t('T5'));
  // Ảnh mượn khi người dùng chưa thêm ảnh riêng
  const photos = photosOf(w.d, 4).map((photo, i) => (photo.own ? photo : { ...photo, src: `/templates/wishCake/memory${(i % 5) + 1}.webp` }));
  const spreads = Math.ceil(photos.length / 2);
  const [turned, setTurned] = useState(0);
  const flip = () => (turned >= spreads ? next() : setTurned(turned + 1));
  const caption = (i: number) => [photos[i * 2], photos[i * 2 + 1]].map((photo) => (photo?.own ? photo.caption : '')).filter(Boolean).join(' · ');
  const line = turned ? caption(turned - 1) || notes[(turned - 1) % Math.max(1, notes.length)] || '' : w.t('T4');
  if (w.edit)
    return (
      <div className="pt-screen ml-bookScreen">
        <p className="ml-note">{w.say('T4')}</p>
        <img className="ml-coverStill" src={asset('cover')} alt="" />
        <p className="ml-hint">{w.say('T6')}</p>
        <div className="ml-spreads">
          {photos.map((photo, i) => (
            <figure key={i}>
              <Shot photo={photo} w={w} />
              {photo.own && <figcaption>{captionOf(w, photo)}</figcaption>}
            </figure>
          ))}
        </div>
        <p className="pt-wrap ml-note">{w.say('T5')}</p>
        <span className="ml-button">{w.say('T7')}</span>
      </div>
    );
  return (
    <div className="pt-screen ml-bookScreen">
      <p className="ml-note" aria-live="polite" key={turned}>
        <Typed text={line} still={still} speed={34} delay={turned ? 500 : 900} />
      </p>
      <div className="ml-stage">
        <button type="button" className="ml-book" data-open={turned > 0 || undefined} onClick={flip} aria-label={`${w.t('T6')} ${turned}/${spreads}`}>
          {Array.from({ length: spreads + 1 }, (_, i) => {
            const over = i < turned;
            return (
              <span key={i} className="ml-leaf" data-over={over || undefined} style={{ '--z': over ? i : spreads + 1 - i, '--i': i } as CSSProperties} aria-hidden="true">
                <span className="ml-face">{i ? <Page photo={photos[i * 2 - 1]} w={w} /> : <img src={asset('cover')} alt="" draggable={false} />}</span>
                {i < spreads && (
                  <span className="ml-face ml-behind">
                    <Page photo={photos[i * 2]} w={w} />
                  </span>
                )}
              </span>
            );
          })}
        </button>
      </div>
      <p className="ml-hint" data-hide={turned >= spreads || undefined}>
        {w.t('T6')}
      </p>
      <button type="button" className="ml-button" data-hide={turned < spreads || undefined} disabled={turned < spreads} onClick={next}>
        {w.t('T7')}
      </button>
    </div>
  );
}

export function Finale({ w, still, next }: ScreenProps) {
  const wait = (seconds: number) => ({ '--d': still ? '0s' : `${seconds}s` }) as CSSProperties;
  return (
    <div className="pt-screen ml-final">
      <div className="ml-heart">
        <EmberHeart still={still} />
        <p className="ml-love pt-in" style={wait(4.5)}>
          {w.say('T8')}
        </p>
        {(w.d.sender || w.edit) && (
          <p className="ml-sign pt-in" style={wait(5)}>
            {w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}
          </p>
        )}
      </div>
      <div className="ml-words pt-up" style={wait(5.5)}>
        {(w.d.message || w.edit) && <p className="ml-message pt-wrap">{w.fill('card:message', w.d.message, 'Chạm Để Viết Lời Nhắn', 'missing')}</p>}
        <button type="button" className="ml-button" onClick={next}>
          {w.say('T9')}
        </button>
      </div>
    </div>
  );
}
