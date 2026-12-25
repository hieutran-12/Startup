'use client';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { IconHeart, IconHeartFilled, IconPlayerPauseFilled, IconPlayerPlayFilled } from '@tabler/icons-react';
import { paragraphs } from '../kit';
import { type ScreenProps, type Words, useTimers } from '../journey/hooks';
import { type Photo, Shot, Typed, captionOf, linesOf, photosOf as ownPhotos, useBeats, useMusic, usePaint } from '../party/kit';
import { type Tag, asset, drawTag, flowerNames, gardenScene } from './paint';

const vars = (values: Record<string, string | number>) => values as CSSProperties;
// Chỗ chủ thiệp chưa tải ảnh thì mượn ảnh sinh nhật có giấy phép
const photosOf = (w: Words, least: number): Photo[] => ownPhotos(w.d, least).map((photo, i) => (photo.own ? photo : { ...photo, src: `/templates/wishCake/memory${(i % 5) + 1}.webp` }));

const Sprite = ({ name, className = '', style }: { name: string; className?: string; style?: CSSProperties }) => <img src={asset(`px-${name}`)} alt="" aria-hidden="true" draggable={false} className={`px-art ${className}`} style={style} />;

let garden: Promise<HTMLImageElement[]> | null = null;
const loadGarden = () =>
  (garden ??= Promise.all(
    flowerNames.map(
      (name) =>
        new Promise<HTMLImageElement>((done, fail) => {
          const image = new Image();
          image.onload = () => done(image);
          image.onerror = fail;
          image.src = asset(name);
        }),
    ),
  ).catch((error) => {
    garden = null;
    throw error;
  }));

// Chạm hoặc lướt tay tới đâu, trái tim nhỏ bay lên tới đó
function Hearts({ off }: { off: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const later = useTimers();
  useEffect(() => {
    const doc = ref.current?.ownerDocument;
    if (off || !doc) return;
    let last = 0;
    let count = 0;
    const add = (e: PointerEvent) => {
      if (e.type === 'pointermove' && (e.pointerType !== 'mouse' || e.timeStamp - last < 260)) return;
      last = e.timeStamp;
      const id = ++count;
      setHearts((now) => [...now.slice(-7), { id, x: e.clientX, y: e.clientY }]);
      later(() => setHearts((now) => now.filter((heart) => heart.id !== id)), 950);
    };
    doc.addEventListener('pointerdown', add);
    doc.addEventListener('pointermove', add);
    return () => {
      doc.removeEventListener('pointerdown', add);
      doc.removeEventListener('pointermove', add);
    };
  }, [later, off]);
  return (
    <span ref={ref} className="px-hearts" aria-hidden="true">
      {hearts.map(({ id, x, y }) => (
        <IconHeart key={id} size={16} stroke={1.6} style={{ left: x, top: y }} />
      ))}
    </span>
  );
}

function Garden({ images, still }: { images: HTMLImageElement[]; still: boolean }) {
  return <canvas ref={usePaint(gardenScene(images, 0.44, still), still)} aria-hidden="true" />;
}

export function Bloom({ w, still, next }: ScreenProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'bloom' | 'full' | 'leaving'>('closed');
  const [images, setImages] = useState<HTMLImageElement[] | null>(null);
  const later = useTimers();
  useEffect(() => {
    if (w.edit) return;
    let alive = true;
    loadGarden()
      .then((ready) => alive && setImages(ready))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [w.edit]);
  const open = () => {
    if (w.edit || phase !== 'closed') return;
    setPhase('opening');
    later(() => setPhase('bloom'), still ? 0 : 1750);
    later(() => setPhase('full'), still ? 0 : 5200);
  };
  const leave = () => {
    setPhase('leaving');
    later(next, still ? 0 : 900);
  };
  const blooming = phase === 'bloom' || phase === 'full' || phase === 'leaving';
  return (
    <div className="pt-screen px-cream px-bloom" data-phase={phase}>
      {blooming && images && (
        <div className="px-garden">
          <Garden images={images} still={still} />
        </div>
      )}
      <button type="button" className="px-mail" onClick={open} disabled={phase !== 'closed'}>
        <span className="px-envelope" aria-hidden="true">
          <img className="px-back" src={asset('env-back')} alt="" />
          <span className="px-page">
            <img src={asset('env-letter')} alt="" />
            <span>{paragraphs(w.d.message).join(' ')}</span>
          </span>
          <img className="px-front" src={asset('env-front')} alt="" />
          <span className="px-flap">
            <img src={asset('env-flap')} alt="" />
            <img src={asset('env-flapin')} alt="" />
          </span>
          <img className="px-seal" src={asset('env-seal')} alt="" />
          <img className="px-seal" src={asset('env-seal')} alt="" />
        </span>
        <span className="px-hint">{w.say('T1')}</span>
      </button>
      {(phase === 'full' || w.edit) && (
        <button type="button" className="px-reveal" onClick={w.edit ? undefined : leave}>
          {w.say('T2')}
        </button>
      )}
      <Hearts off={still || w.edit} />
    </div>
  );
}

const Win = ({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <div className={`px-win ${className}`} style={style}>
    <p className="px-bar" aria-hidden="true">
      <i data-kind="min" />
      <i data-kind="close" />
    </p>
    <div className="px-body">
      <span className="px-decor" aria-hidden="true">
        <Sprite name="str-pink" />
        <Sprite name="str-gold" />
        <Sprite name="bits1" />
        <Sprite name="arc-pink" />
        <Sprite name="arc-gold" />
        <Sprite name="popper" />
        <Sprite name="daisy" />
        <Sprite name="daisy" />
        <Sprite name="daisy" />
        <Sprite name="bits3" />
      </span>
      {children}
    </div>
  </div>
);

const Cake = ({ className = '' }: { className?: string }) => (
  <span className={`px-cake ${className}`} aria-hidden="true">
    <Sprite name="cake" />
    <i />
  </span>
);

const steps = 12;
export function Ask({ w, still, next }: ScreenProps) {
  const [step, setStep] = useState(0);
  const [tries, setTries] = useState(0);
  const [loading, setLoading] = useState(0);
  const later = useTimers();
  const load = () => {
    if (loading) return;
    let n = 0;
    const tick = () => {
      n += 1;
      setLoading(n);
      if (n < steps) later(tick, still ? 0 : 90 + (n % 4) * 45);
      else later(next, still ? 0 : 650);
    };
    tick();
  };
  const asks = [
    [w.say('T3'), w.say('T4'), w.say('T5')],
    [w.say('T6'), w.say('T7'), w.say('T8')],
    [w.say('T9'), w.say('T10'), w.say('T5')],
  ];
  const head = (w.d.recipient || w.edit) && <>{w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}, </>;
  const loader = (
    <Win className="px-loader">
      <button type="button" onClick={w.edit ? undefined : load} disabled={loading > 0}>
        <span className="px-progress" role="progressbar" aria-label={w.t('T11')} aria-valuemin={0} aria-valuemax={steps} aria-valuenow={loading}>
          {Array.from({ length: steps }, (_, i) => (
            <i key={i} data-on={i < loading || undefined} />
          ))}
        </span>
        <span className="px-load">{w.say('T11')}</span>
      </button>
    </Win>
  );
  return (
    <div className="pt-screen px-cream px-ask">
      {step === 3 && !w.edit ? (
        loader
      ) : (
        <div className="px-stack" style={vars({ '--n': Math.min(step, 2) })}>
          {asks.slice(0, w.edit ? 3 : step + 1).map(([ask, yes, no], i) => (
            <div key={i} className="px-dialog" inert={!w.edit && i < step} style={vars({ '--i': i })}>
              <Win>
                <Cake />
                <p className="px-question pt-wrap">
                  {i === 0 && head}
                  {ask}
                </p>
                <div className="px-buttons" data-level={i} style={vars({ '--grow': 1 + Math.min(4, tries) * 0.06 })}>
                  <button type="button" onClick={() => !w.edit && setStep(3)}>
                    {yes}
                  </button>
                  <button key={tries} type="button" data-shy={(i === 2 && tries > 0) || undefined} onClick={() => (w.edit ? undefined : i < 2 ? setStep(i + 1) : setTries((n) => n + 1))}>
                    {no}
                  </button>
                </div>
              </Win>
            </div>
          ))}
        </div>
      )}
      {w.edit && loader}
      <Hearts off={still || w.edit} />
    </div>
  );
}

const tones: Tag[] = [
  { paper: '#fff0a6', fold: '#f7e291', rim: '#e4c55f', lit: '#fffbe0', hi: '#ff9ccb', ink: '#f23d92', low: '#bf1c6c' },
  { paper: '#cbb2fa', fold: '#bda1f1', rim: '#9d7edb', lit: '#e8dcff', hi: '#fff0a8', ink: '#ffcf33', low: '#d99412' },
  { paper: '#ffc2dc', fold: '#f9b0d0', rim: '#e38bb3', lit: '#ffe6f1', hi: '#aee4ff', ink: '#3fb4f2', low: '#1f7fc4' },
];
function Ribbon({ text, tone }: { text: string; tone: Tag }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let alive = true;
    const paint = () => alive && drawTag(canvas, text, tone);
    paint();
    void canvas.ownerDocument.fonts?.load('700 40px Handjet', text).then(paint, () => {});
    return () => {
      alive = false;
    };
  }, [text, tone]);
  return <canvas ref={ref} role="img" aria-label={text} />;
}

const Forest = () => (
  <span className="px-forest" aria-hidden="true">
    {['cloud-pink', 'cloud-white', 'cloud-rose', 'cloud-white', 'cloud-pink'].map((name, i) => (
      <Sprite key={i} name={name} className="px-cloud" />
    ))}
    <i className="px-hills" />
    <i className="px-grass" />
    <Sprite name="trees-back" className="px-far" />
    <Sprite name="trees-left" className="px-left" />
    <Sprite name="trees-right" className="px-right" />
    {['green', 'lilac', 'pink', 'gold', 'lilac', 'pink'].map((color, i) => (
      <Sprite key={i} name={`balloon-${color}`} className="px-balloon" />
    ))}
    {Array.from({ length: 14 }, (_, i) => (
      <b key={i} className="px-mote" style={vars({ '--x': `${(i * 37 + 9) % 100}%`, '--y': `${(i * 53 + 14) % 92}%`, '--d': `${-(i * 1.7) % 9}s` })} />
    ))}
  </span>
);

type Panel = 'songs' | 'book' | 'letter' | 'wish';
const panels: [Panel, string, string][] = [
  ['songs', 'vinyl', 'Danh sách nhạc'],
  ['book', 'camera', 'Sổ ảnh'],
  ['letter', 'letter', 'Lá thư'],
  ['wish', 'block', 'Bất ngờ'],
];

function Songs({ w }: { w: Words }) {
  const music = useMusic();
  const photos = photosOf(w, 4).slice(0, 4);
  const toggle = w.edit ? undefined : music.toggle;
  return (
    <div className="px-songs" data-playing={music.playing || undefined}>
      <div className="px-list">
        <div className="px-listHead">
          <span className="px-cover">
            {photos.map((photo, i) => (
              <Shot key={i} photo={photo} w={w} />
            ))}
          </span>
          <p>
            <b>{w.say('T16')}</b>
            <span>
              {w.say('T17')} {w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}
            </span>
          </p>
          <button ref={music.ref} data-music type="button" onClick={toggle} aria-pressed={music.playing} aria-label={music.playing ? 'Tạm dừng nhạc' : 'Phát nhạc'}>
            {music.playing ? <IconPlayerPauseFilled size={18} /> : <IconPlayerPlayFilled size={18} />}
          </button>
        </div>
        <ol className="pt-wrap">
          {w.edit ? (
            <li>{w.say('T18')}</li>
          ) : (
            linesOf(w.t('T18')).map((song, i) => (
              <li key={i} data-on={i === 0 || undefined}>
                {i === 0 && music.playing ? (
                  <i className="px-bars" aria-hidden="true">
                    <b />
                    <b />
                    <b />
                  </i>
                ) : (
                  <i aria-hidden="true">{i + 1}</i>
                )}
                <span>{song}</span>
              </li>
            ))
          )}
        </ol>
      </div>
      <button type="button" className="px-disc" data-music onClick={toggle} aria-label="Bật hoặc tắt nhạc">
        <Sprite name="vinyl" />
      </button>
    </div>
  );
}

function Book({ w }: { w: Words }) {
  const photos = photosOf(w, 5);
  const [big, setBig] = useState<number | null>(null);
  const title = w.t('T19').trim().split(/\s+/);
  return (
    <div className="px-book">
      <p className="px-bookTitle">
        <span>{w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}</span>
        {w.edit ? (
          <b>{w.say('T19')}</b>
        ) : (
          <>
            <span>{title.slice(0, -1).join(' ')}</span>
            <b>{title[title.length - 1]}</b>
          </>
        )}
      </p>
      <div className="px-stamps">
        {photos.map((photo, i) => (
          <figure key={i} data-big={big === i || undefined} style={vars({ '--d': `${0.15 + i * 0.13}s`, '--r': `${[-3, 2.4, -1.6, 3, -2.6, 1.8][i % 6]}deg` })}>
            <button type="button" onClick={() => !w.edit && setBig(big === i ? null : i)} aria-pressed={big === i} aria-label={photo.caption || `Ảnh ${i + 1}`}>
              <Shot photo={photo} w={w} />
            </button>
            {(photo.caption || (w.edit && photo.own)) && <figcaption>{captionOf(w, photo)}</figcaption>}
          </figure>
        ))}
      </div>
      <p className="px-bookNote pt-wrap">{w.say('T20')}</p>
    </div>
  );
}

function Letter({ w, still }: { w: Words; still: boolean }) {
  const parts = paragraphs(w.d.message);
  let before = 500;
  return (
    <div className="px-letter">
      <p className="pt-in">{w.say('T21')}</p>
      {(w.edit && !parts.length ? [''] : parts).map((part, i) => {
        const delay = before;
        before += Array.from(part).length * 24 + 260;
        return (
          <p key={i} className="pt-wrap">
            {w.edit ? w.fill('card:message', part, 'Chạm Để Viết Lá Thư', 'missing') : <Typed text={part} still={still} speed={24} delay={delay} />}
          </p>
        );
      })}
      {(w.d.sender || w.edit) && (
        <p className="pt-in" style={vars({ '--d': `${before / 1000}s` })}>
          — {w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}
        </p>
      )}
    </div>
  );
}

// Chừa góc dưới bên trái cho chiếc bánh và mép dưới cho dòng chữ.
const starAngles = [14, 57, 92, 122, 150, 284, 329];
const starColors = ['red', 'gold', 'blue', 'green', 'pink', 'gold', 'blue', 'red'];
function Wish({ w, next }: { w: Words; next: () => void }) {
  const words = linesOf(w.t('T22'));
  const half = Math.ceil(words.length / 2);
  const praise = (list: string[], from: number) => (
    <ul>
      {list.map((word, i) => (
        <li key={i} className="pt-in" style={vars({ '--d': `${0.7 + (i * 2 + from) * 0.18}s`, '--k': i })}>
          {word}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="px-wish">
      <div className="px-orbit">
        {praise(words.slice(0, half), 0)}
        <div className="px-portrait">
          <Shot photo={photosOf(w, 1)[0]} w={w} />
          <Sprite name="hat" className="px-hat" />
          <Cake />
          {starAngles.map((angle, i) => (
            <Sprite key={angle} name={`star-${starColors[i % starColors.length]}`} className="px-star" style={vars({ '--a': `${angle}deg`, '--d': `${0.2 + i * 0.09}s` })} />
          ))}
        </div>
        {praise(words.slice(half), 1)}
      </div>
      {w.edit && <p className="pt-wrap">{w.say('T22')}</p>}
      <p className="px-foot">{w.say('T23')}</p>
      <div className="px-buttons">
        <button type="button" onClick={next}>
          {w.say('T24')}
        </button>
      </div>
    </div>
  );
}

function Sheet({ name, w, still, next, onClose }: { name: Panel; w: Words; still: boolean; next: () => void; onClose?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!onClose) return;
    const node = ref.current;
    node?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    node?.ownerDocument.addEventListener('keydown', key);
    return () => node?.ownerDocument.removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div ref={ref} className="px-sheet" tabIndex={-1} role={onClose ? 'dialog' : undefined} aria-label={panels.find(([key]) => key === name)?.[2]} data-kind={name}>
      <p className="px-sheetBar">
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Đóng cửa sổ">
            <i data-kind="min" />
            <i data-kind="close" />
          </button>
        )}
      </p>
      <div className="px-sheetBody">
        {name === 'songs' ? <Songs w={w} /> : name === 'book' ? <Book w={w} /> : name === 'letter' ? <Letter w={w} still={still} /> : <Wish w={w} next={next} />}
      </div>
    </div>
  );
}

const wave = [7, 12, 18, 10, 15, 21, 13, 8, 16, 11, 6];
export function Scene({ w, still, next }: ScreenProps) {
  const [open, setOpen] = useState<Panel | null>(null);
  const [seen, setSeen] = useState<Panel[]>([]);
  const [more, setMore] = useState(false);
  const music = useMusic();
  const beat = useBeats([700, 1200, 1700, 4600, 5150], true, still);
  const close = useRef(() => setOpen(null)).current;
  const name = w.d.recipient && `${w.d.recipient}!`;
  const banners: [ReactNode, string, string, string][] = [
    [w.say('T12'), w.t('T12'), 'star-blue', 'star-red'],
    [w.say('T13'), w.t('T13'), 'star-green', 'star-gold'],
    [w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing'), name, 'candle', 'star-gold'],
  ];
  const show = (panel: Panel) => {
    if (w.edit) return;
    setMore(false);
    setOpen(panel);
    setSeen((now) => (now.includes(panel) ? now : [...now, panel]));
  };
  return (
    <div className="pt-screen px-scene">
      <div className="px-stage">
        <Forest />
        {(beat < 5 || w.edit) && (
          <h1 className="px-banners" data-leaving={(beat >= 4 && !w.edit) || undefined}>
            {banners.map(([node, text, one, two], i) =>
              text || w.edit ? (
                <span key={i} className="px-banner" data-on={beat > i || w.edit || undefined}>
                  {w.edit ? <span style={{ background: tones[i].paper, color: tones[i].low }}>{node}</span> : <Ribbon text={text} tone={tones[i]} />}
                  <Sprite name={one} />
                  <Sprite name={two} />
                  <Sprite name="spark" />
                </span>
              ) : null,
            )}
          </h1>
        )}
        {(beat >= 5 || w.edit) && (
          <nav className="px-icons" aria-label="Quà trong thiệp">
            {panels.map(([key, sprite, label], i) => (
              <button key={key} type="button" style={vars({ '--d': `${i * 0.13}s` })} onClick={() => show(key)} aria-label={label}>
                <Sprite name={sprite} />
                {seen.includes(key) && <Sprite name="star-gold" className="px-seen" />}
              </button>
            ))}
          </nav>
        )}
      </div>
      {w.edit ? panels.map(([key]) => <Sheet key={key} name={key} w={w} still next={next} />) : open && <Sheet key={open} name={open} w={w} still={still} next={next} onClose={close} />}
      {(beat >= 5 || w.edit) && (
        <>
          {(more || w.edit) && (
            <aside className="px-more">
              <button ref={music.ref} data-music type="button" className="px-voice" onClick={w.edit ? undefined : music.toggle} aria-pressed={music.playing} data-playing={music.playing || undefined}>
                <b>{music.playing ? <IconPlayerPauseFilled size={15} /> : <IconPlayerPlayFilled size={15} />}</b>
                <span>{w.say('T14')}</span>
                <i aria-hidden="true">
                  {wave.map((tall, i) => (
                    <u key={i} style={vars({ height: `${tall}px`, '--d': `${i * -0.13}s` })} />
                  ))}
                </i>
              </button>
              <div className="px-bouquet">
                <b>{w.say('T15')}</b>
                {w.d.sender && (
                  <small>
                    {w.t('T17')} {w.d.sender}
                  </small>
                )}
                <img src={asset('bouquet')} alt="Bó hoa gói giấy" />
              </div>
            </aside>
          )}
          <button type="button" className="px-heart" onClick={() => !w.edit && setMore((m) => !m)} aria-expanded={more}>
            <b aria-hidden="true">
              <IconHeartFilled size={20} />
            </b>
            <span>{w.say('T25')}</span>
          </button>
        </>
      )}
      <Hearts off={still || w.edit} />
    </div>
  );
}
