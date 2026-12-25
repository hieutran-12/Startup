'use client';
import { type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { IconBalloon, IconHandFinger, IconHeart } from '@tabler/icons-react';
import { paragraphs } from '../kit';
import { type ScreenProps, type Words, useTimers } from '../journey/hooks';
import { type Paint, type Photo, Shot, Typed, captionOf, photosOf as ownPhotos, useBeats, usePaint } from '../party/kit';
import { airScene, confettiScene, flameScene, type FlameState, skyScene } from './paint';

const art = (name: string) => `/templates/wishCake/${name}.webp`;
const vars = (values: Record<string, string | number>) => values as CSSProperties;

export const birthDay = (w: Words) => {
  const [day, month] = w.t('T1').split(/[/.\-]/).map((part) => parseInt(part, 10));
  return { day: day >= 1 && day <= 31 ? day : 1, month: month >= 1 && month <= 12 ? month : 1 };
};
// Điều ước được chọn đi theo suốt hành trình của một lần xem
const chosen = new WeakMap<Words, string>();
const wishKeys = ['T12', 'T13', 'T14', 'T15'];

// Chỗ chủ thiệp chưa tải ảnh thì mượn ảnh sinh nhật có giấy phép
const photosOf = (w: Words, least: number): Photo[] => ownPhotos(w.d, least).map((photo, i) => (photo.own ? photo : { ...photo, src: art(`memory${(i % 5) + 1}`) }));

const loaded = new Map<string, HTMLImageElement>();
function useArt(name: string) {
  const [image, setImage] = useState(() => loaded.get(name) ?? null);
  useEffect(() => {
    if (image) return;
    let live = true;
    const next = new Image();
    next.src = art(name);
    next.decode().then(
      () => {
        loaded.set(name, next);
        if (live) setImage(next);
      },
      () => {},
    );
    return () => {
      live = false;
    };
  }, [image, name]);
  return image;
}
function Scene({ paint, still, className }: { paint: Paint; still: boolean; className: string }) {
  return <canvas ref={usePaint(paint, still)} className={className} aria-hidden="true" />;
}
function Air({ petals = 0, still }: { petals?: number; still: boolean }) {
  const image = useArt('petals');
  if (petals && !image) return null;
  return <Scene key={petals} paint={airScene(petals ? image : null, petals)} still={still} className="wc-air" />;
}

export function Wheel({ w, still, next }: ScreenProps) {
  const { day, month } = birthDay(w);
  const span = 18;
  const [landed, setLanded] = useState(still);
  const later = useTimers();
  // Nạp sẵn hình của màn bánh trong lúc vòng ngày đang quay
  useArt('cake');
  useArt('bunting');
  useArt('flame');
  useEffect(() => {
    if (still) return;
    later(() => setLanded(true), 2350);
    later(next, 6000);
  }, [later, next, still]);
  const numbers = Array.from({ length: span + 3 }, (_, i) => ((((day - span + i - 1) % 31) + 31) % 31) + 1);
  return (
    <div className="pt-screen wc-wheel" data-landed={landed || undefined} onClick={landed && !w.edit ? next : undefined}>
      <Air still={still} />
      <span className="wc-balloons" aria-hidden="true">
        <IconBalloon stroke={1.2} />
        <IconBalloon stroke={1.2} />
      </span>
      <h1 className="wc-happy">{w.say('Greeting')}</h1>
      <div className="wc-drum">
        <span className="wc-glow" aria-hidden="true" />
        <ol style={vars({ '--n': span })} aria-hidden="true">
          {numbers.map((n, i) => (
            <li key={i} data-hit={i === span || undefined}>
              <b>{n}</b>
            </li>
          ))}
        </ol>
        <p className="wc-arrow" aria-hidden="true">
          →
        </p>
        <p className="wc-month">Tháng {month}</p>
      </div>
      <p className="pt-sr">
        Sinh nhật ngày {day} tháng {month}
      </p>
      {w.edit && <p className="wc-small">Ngày sinh: {w.say('T1')}</p>}
      {(w.d.recipient || w.edit) && <p className="wc-for">{w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}</p>}
    </div>
  );
}

const holdTime = 2400;
const sheen = 1000 / 60;
function Candle({ state, still }: { state: { current: FlameState }; still: boolean }) {
  const flame = useArt('flame');
  return flame ? <Scene paint={flameScene(flame, state)} still={still} className="wc-fire" /> : null;
}
export function CakeWish({ w, still, next }: ScreenProps) {
  const quiet = still || w.edit;
  const [phase, setPhase] = useState<'dark' | 'lit' | 'out' | 'after'>(quiet ? 'lit' : 'dark');
  const [holding, setHolding] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const fire = useRef<FlameState>({ hold: 0, lit: quiet ? 1 : 0, out: 0, match: quiet ? 1 : 0 });
  const pressed = useRef(false);
  const later = useTimers();
  const lines = [w.say('T6'), w.say('T7'), w.say('T8'), w.say('T9')];
  const beat = useBeats([2300, 5300, 7900, 10200], phase === 'after' && !w.edit, false);
  useEffect(() => {
    if (beat >= 4) next();
  }, [beat, next]);
  useEffect(() => {
    if (quiet) return;
    later(() => setPhase((now) => (now === 'dark' ? 'lit' : now)), 2500);
  }, [later, quiet]);
  // Một vòng lặp điều khiển que diêm, độ cháy và tiến độ giữ nến
  useEffect(() => {
    if (w.edit || phase === 'after') return;
    let frame = 0;
    let last = 0;
    let matched = 0;
    let done = phase === 'out';
    const loop = (now: number) => {
      const dt = last ? Math.min(50, now - last) : sheen;
      last = now;
      const s = fire.current;
      if (s.match < 1 && (matched += dt) > 700) s.match = Math.min(1, s.match + dt / 2700);
      if (s.match > 0.6) s.lit = Math.min(1, s.lit + dt / 600);
      if (done) s.out = Math.min(1, s.out + dt / 1900);
      else {
        const goal = pressed.current ? dt / (still ? 300 : holdTime) : -dt / 700;
        s.hold = Math.min(1, Math.max(0, s.hold + goal));
        root.current?.style.setProperty('--p', s.hold.toFixed(3));
        if (s.hold >= 1) {
          done = true;
          s.out = 0.04;
          setPhase('out');
          return;
        }
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [phase, still, w.edit]);
  useEffect(() => {
    if (phase === 'out') later(() => setPhase('after'), still ? 300 : 2300);
  }, [phase, later, still]);
  const press = (on: boolean) => {
    if (w.edit || phase !== 'lit') return;
    pressed.current = on;
    setHolding(on);
  };
  if (phase === 'after' && !w.edit)
    return (
      <div className="pt-screen wc-after">
        <Air still={still} />
        {beat >= 1 && !still && <Scene paint={confettiScene} still={false} className="wc-confetti" />}
        <p key={beat} className="wc-line pt-wrap" aria-live="polite">
          {lines[Math.min(beat, 3)]}
        </p>
      </div>
    );
  const tip = phase === 'dark' ? 'T35' : holding || phase === 'out' ? 'T5' : 'T4';
  return (
    <div ref={root} className="pt-screen wc-cakeScreen" data-phase={phase} data-holding={holding || undefined}>
      <div className="wc-stage">
        <img className="wc-bunting" src={art('bunting')} alt="" draggable={false} />
        <div className="wc-cakeBox">
          <img className="wc-cake" src={art('cake')} alt="Bánh kem hai tầng phủ kem hồng phớt, cài hoa hồng" draggable={false} />
          <span className="wc-warmth" aria-hidden="true" />
          <img className="wc-candle" src={art('candle')} alt="" draggable={false} />
          <Candle state={fire} still={quiet} />
          <button
            type="button"
            className="wc-wick"
            aria-label={w.t('T4')}
            onPointerDown={(e: PointerEvent) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              press(true);
            }}
            onPointerUp={() => press(false)}
            onPointerCancel={() => press(false)}
            onBlur={() => press(false)}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (!e.repeat) press(true);
            }}
            onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(false)}
          >
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <circle cx="40" cy="40" r="38" />
              <circle cx="40" cy="40" r="38" pathLength="1" />
            </svg>
          </button>
        </div>
      </div>
      <div className="wc-words">
        <p className="wc-lead pt-wrap">{w.say('T2')}</p>
        <p className="wc-small pt-wrap">{w.say('T3')}</p>
        <p key={tip} className="wc-small wc-tip pt-wrap" aria-live="polite">
          {tip === 'T4' && <IconHandFinger size={17} stroke={1.5} aria-hidden="true" />}
          {w.say(tip)}
        </p>
      </div>
      {w.edit && (
        <div className="wc-script">
          <p className="wc-small">{w.say('T35')}</p>
          <p className="wc-small">{w.say('T5')}</p>
          {lines.map((line, i) => (
            <p key={i} className="wc-line pt-wrap">
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export function Wishes({ w, still, next }: ScreenProps) {
  const [picked, setPicked] = useState<string | null>(null);
  const later = useTimers();
  const pick = (key: string, e: MouseEvent<HTMLButtonElement>) => {
    if (picked || w.edit) return;
    const tag = e.currentTarget;
    const page = tag.ownerDocument.documentElement;
    const box = tag.getBoundingClientRect();
    tag.style.setProperty('--dx', `${page.clientWidth / 2 - box.left - box.width / 2}px`);
    tag.style.setProperty('--dy', `${page.clientHeight * 0.42 - box.top - box.height / 2}px`);
    chosen.set(w, key);
    setPicked(key);
    later(next, still ? 600 : 4300);
  };
  return (
    <div className="pt-screen wc-wishes" data-picked={picked ? '' : undefined}>
      <Air still={still} />
      <header className="wc-ask">
        <p className="wc-eyebrow pt-up">{w.say('T10')}</p>
        <h2 className="wc-lead pt-wrap pt-up">{w.say('T11')}</h2>
      </header>
      <div className="wc-tags">
        {wishKeys.map((key, i) => (
          <button key={key} type="button" className="wc-tag" style={vars({ '--d': `${0.3 + i * 0.16}s`, '--tilt': `${[-1.6, 1.4, 1.2, -1.5][i]}deg` })} data-picked={picked === key || undefined} data-dim={(picked && picked !== key) || undefined} onClick={(e) => pick(key, e)}>
            <span>{w.say(key)}</span>
          </button>
        ))}
      </div>
      <p className="wc-small wc-received pt-wrap" data-show={picked || w.edit ? '' : undefined} aria-live="polite">
        {w.say('T16')}
      </p>
    </div>
  );
}

const heartMask = ['01100000110', '11110001111', '11111011111', '11111111111', '11111111111', '01111111110', '00111111100', '00011111000', '00001110000', '00000100000'];
// Hướng bay của từng mảnh ảnh cố định theo thứ tự để máy chủ và trình duyệt dựng giống nhau
const wave = (i: number, seed: number) => {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};
export function Mosaic({ w, still, next }: ScreenProps) {
  const photos = photosOf(w, 5);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  let n = 0;
  return (
    <div className="pt-screen wc-mosaicScreen" data-open={open || undefined}>
      <Air still={still} petals={18} />
      <button type="button" className="wc-mosaic" data-edit={w.edit ? 'media' : undefined} aria-label={w.t('T36')} onClick={() => !w.edit && setOpen(true)}>
        {heartMask.flatMap((row, y) =>
          Array.from(row, (cell, x) => {
            if (cell !== '1') return <i key={`${x}-${y}`} />;
            const i = n++;
            return (
              <img
                key={`${x}-${y}`}
                style={vars({ '--at': `${(50 + wave(i, 7) * 50).toFixed(0)}%`, '--d': `${(0.05 + Math.abs(wave(i, 1)) * 0.7).toFixed(2)}s`, '--x': `${(wave(i, 2) * 130).toFixed(0)}px`, '--y': `${(wave(i, 3) * 150).toFixed(0)}px`, '--z': `${(wave(i, 4) * 260).toFixed(0)}px`, '--rx': `${(wave(i, 5) * 220).toFixed(0)}deg`, '--ry': `${(wave(i, 6) * 220).toFixed(0)}deg` })}
                src={photos[(i * 7 + y) % photos.length].src}
                alt=""
                draggable={false}
              />
            );
          }),
        )}
      </button>
      <p className="wc-tiny wc-tapHeart pt-in" style={vars({ '--d': '1.9s' })}>
        {w.say('T36')} <IconHeart size={13} stroke={1.5} aria-hidden="true" />
      </p>
      <div className="wc-blessing">
        <p className="wc-small pt-in" style={vars({ '--d': '.9s' })}>
          {w.say('T18')}
        </p>
        <h2 className="wc-title pt-wrap pt-up" style={vars({ '--d': '1.1s' })}>
          {w.say('T19')}
        </h2>
        <p className="wc-small pt-wrap pt-in" style={vars({ '--d': '1.5s' })}>
          {w.say('T20')}
        </p>
      </div>
      <button type="button" className="wc-outline pt-up" style={vars({ '--d': '1.9s' })} onClick={next}>
        {w.say('T21')}
      </button>
      {open && (
        <div className="wc-viewer" role="dialog" aria-label="Ảnh kỷ niệm">
          <Slides w={w} still={still} next={close} />
        </div>
      )}
    </div>
  );
}

export function Slides({ w, still, next }: ScreenProps) {
  const photos = photosOf(w, 4);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || still) return;
    const timer = window.setTimeout(() => setAt((i) => (i + 1) % photos.length), 2700);
    return () => window.clearTimeout(timer);
  }, [at, paused, still, photos.length]);
  return (
    <div className="pt-screen wc-slides">
      <Air still={still} petals={16} />
      <div className="wc-frame">
        <button type="button" className="wc-photos" onClick={() => !w.edit && setPaused((p) => !p)} aria-pressed={paused} aria-label={w.t('T22')}>
          {photos.map((photo, i) => (
            <figure key={i} data-on={i === at || undefined}>
              <Shot photo={photo} w={w} />
              {photo.caption || (w.edit && photo.own) ? <figcaption>{captionOf(w, photo)}</figcaption> : null}
            </figure>
          ))}
        </button>
        <p className="wc-dots" aria-label={`Ảnh ${at + 1} trên ${photos.length}`}>
          {photos.map((_, i) => (
            <button key={i} type="button" data-on={i === at || undefined} aria-label={`Ảnh ${i + 1}`} onClick={() => setAt(i)} />
          ))}
        </p>
      </div>
      <p className="wc-tiny">{w.say('T22')}</p>
      <button type="button" className="wc-outline" onClick={next}>
        {w.say('T23')}
      </button>
    </div>
  );
}

export function Note({ w, still, next }: ScreenProps) {
  const parts = paragraphs(w.d.message);
  const photo = photosOf(w, 1)[0];
  let before = 1900;
  return (
    <div className="pt-screen wc-note">
      <Air still={still} />
      <p className="wc-eyebrow pt-in">{w.say('T24')}</p>
      <article className="wc-letter">
        <span className="wc-clip">
          <Shot photo={photo} w={w} />
        </span>
        <div className="wc-paper">
          {(w.edit && !parts.length ? [''] : parts).map((part, i) => {
            const delay = before;
            before += part.length * 26 + 320;
            return (
              <p key={i} className="pt-wrap">
                {w.edit ? w.fill('card:message', part, 'Chạm Để Viết Lá Thư', 'missing') : <Typed text={part} still={still} speed={26} delay={delay} />}
              </p>
            );
          })}
          {(w.d.sender || w.edit) && (
            <p className="wc-sign pt-in" style={vars({ '--d': `${before / 1000}s` })}>
              {w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}
            </p>
          )}
        </div>
      </article>
      <button type="button" className="wc-outline pt-in" style={vars({ '--d': '3s' })} onClick={next}>
        {w.say('T25')}
      </button>
    </div>
  );
}

const Solid = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <button type="button" className="wc-solid" onClick={onClick}>
    {children}
  </button>
);
export function Sky({ w, still, next }: ScreenProps) {
  const [sky, setSky] = useState(false);
  const [sent, setSent] = useState(0);
  const launch = useRef({ count: 0, x: 0, y: 0 });
  const wish = w.t(chosen.get(w) ?? 'T12');
  const send = (e: MouseEvent<HTMLElement>) => {
    if (!launch.current.count) {
      const box = e.currentTarget.getBoundingClientRect();
      launch.current.x = box.left + box.width / 2;
      launch.current.y = box.top + box.height / 2;
    }
    launch.current.count += 1;
    setSent((n) => n + 1);
  };
  if (!sky || w.edit)
    return (
      <div className="pt-screen wc-finale">
        <Air still={still} petals={18} />
        <div className="wc-framed pt-up">
          <i aria-hidden="true" />
          <p className="wc-eyebrow">{w.say('T26')}</p>
          <h2 className="wc-title pt-wrap">{w.say('T27')}</h2>
          {(w.d.sender || w.edit) && <p className="wc-from">từ {w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}</p>}
          <hr />
          <p className="wc-small pt-wrap">{w.say('T28')}</p>
        </div>
        <Solid
          onClick={() => {
            launch.current = { count: 0, x: 0, y: 0 };
            setSent(0);
            setSky(true);
          }}
        >
          {w.say('T29')}
        </Solid>
        <button type="button" className="wc-under" onClick={next}>
          {w.say('T34')}
        </button>
        {w.edit && (
          <>
            <p className="wc-eyebrow">{w.say('T17')}</p>
            <h2 className="wc-lead">{w.say('T30')}</h2>
            <p className="wc-small">{w.say('T37')}</p>
            <p className="wc-lead">{w.say('T31')}</p>
            <p className="wc-small pt-wrap">{w.say('T32')}</p>
            <span className="wc-solid">{w.say('T33')}</span>
          </>
        )}
      </div>
    );
  return (
    <div className="pt-screen wc-sky" data-sent={sent ? '' : undefined} onClick={sent ? send : undefined}>
      <Scene paint={skyScene(launch)} still={still} className="wc-air" />
      <header>
        <p className="wc-eyebrow pt-in">{w.t('T17')}</p>
        <h2 className="wc-lead pt-up">{w.t('T30')}</h2>
      </header>
      <div className="wc-heaven">
        {sent ? (
          <div className="wc-gone" aria-live="polite">
            <p className="wc-lead">“{wish}”</p>
            <p className="wc-lead">{w.t('T31')}</p>
            <p className="wc-small pt-wrap">{w.t('T32')}</p>
          </div>
        ) : (
          <>
            <button type="button" className="wc-star" onClick={send} aria-label="Gửi điều ước lên trời">
              <i />
              <i />
            </button>
            <p className="wc-chip">“{wish}”</p>
            <p className="wc-small pt-wrap">{w.t('T37')}</p>
          </>
        )}
      </div>
      <Solid onClick={() => setSky(false)}>{w.t('T33')}</Solid>
      <button type="button" className="wc-under" onClick={next}>
        {w.t('T34')}
      </button>
    </div>
  );
}
