'use client';
import { type CSSProperties, type ReactNode, useId, useRef, useState } from 'react';
import { IconArrowBackUp, IconArrowForwardUp, IconArrowNarrowLeft, IconMusic } from '@tabler/icons-react';
import { type CardData, paragraphs } from '../kit';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { type Photo, Shot, Typed, photosOf, useMusic } from '../party/kit';

const asset = (name: string) => `/templates/oliveLetter/${name}.webp`;
// Ảnh mượn khi người dùng chưa thêm ảnh riêng
const borrowed = ['cherryDiary/photo1', 'wishCake/memory4', 'cherryDiary/photo3', 'wishCake/memory2', 'cherryDiary/photo2'];
const picturesOf = (d: CardData): Photo[] => {
  const all = photosOf(d, borrowed.length);
  const own = all.filter((photo) => photo.own);
  return own.length ? own : all.map((photo, i) => ({ ...photo, src: `/templates/${borrowed[i % borrowed.length]}.webp` }));
};

const Bit = ({ name, className }: { name: string; className: string }) => <img className={`ol-bit ${className}`} src={asset(name)} alt="" draggable={false} aria-hidden="true" />;
const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;

const Strip = ({ w, photos, from, frames, className }: { w: ScreenProps['w']; photos: Photo[]; from: number; frames: number; className: string }) => (
  <span className={`ol-strip ${className}`}>
    {Array.from({ length: frames }, (_, i) => (
      <Shot key={i} photo={photos[(from + i) % photos.length]} w={w} />
    ))}
  </span>
);

// Phong bì nhiều lớp: lưng, thứ bên trong, thân trước, nắp lật 3D
const Envelope = ({ open, className = '', children }: { open: boolean; className?: string; children?: ReactNode }) => (
  <div className={`ol-env ${className}`} data-open={open || undefined}>
    <img className="ol-paper" src={asset('env-back')} alt="" draggable={false} />
    <span className="ol-flap">
      <img src={asset('env-flap')} alt="" draggable={false} />
      <img src={asset('env-flapin')} alt="" draggable={false} />
    </span>
    {children}
    <img className="ol-paper ol-front" src={asset('env-front')} alt="" draggable={false} />
  </div>
);
const Closed = () => (
  <div className="ol-behind">
    <Envelope open />
    <Bit name="seal" className="ol-smallSeal" />
  </div>
);

type View = 'mail' | 'letter' | 'strips' | 'record' | 'flower';
export function Mailbox({ w, still }: ScreenProps) {
  const [view, setView] = useState<View>('mail');
  const [opened, setOpened] = useState(false);
  const [breaking, setBreaking] = useState(false);
  const later = useTimers();
  const music = useMusic();
  const root = useRef<HTMLDivElement>(null);
  const arc = useId();
  const photos = picturesOf(w.d);
  const parts = paragraphs(w.d.message);
  const go = (to: View) => {
    setView(to);
    root.current?.ownerDocument.defaultView?.scrollTo(0, 0);
  };
  const unseal = () => {
    if (breaking || w.edit) return;
    setBreaking(true);
    later(() => setOpened(true), still ? 0 : 480);
  };
  const reseal = () => {
    setBreaking(false);
    setOpened(false);
  };
  const say = (key: string, speed: number, wait: number) => (w.edit ? w.say(key) : <Typed text={w.t(key)} still={still} speed={speed} delay={wait} />);
  const page = (name: View, children: ReactNode) =>
    (w.edit || view === name) && (
      <div key={name} className={`ol-page ol-${name}`}>
        {children}
        {!w.edit && (
          <button type="button" className="ol-back" onClick={() => go('mail')}>
            <IconArrowNarrowLeft size={26} stroke={2} />
            <span>Back!</span>
          </button>
        )}
      </div>
    );

  const mail = (open: boolean) => (
    <div key={open && w.edit ? 'opened' : 'mail'} className="ol-page ol-mail" data-open={open || undefined} data-breaking={(breaking && !open) || undefined}>
      <p className="ol-note ol-knock">{w.say('T1')}</p>
      <div className="ol-stage">
        <Bit name="orchid" className="ol-orchidStart" />
        <Bit name="calla-wine" className="ol-callaStart" />
        <Bit name="anthurium-mauve" className="ol-mauveEnd" />
        <Envelope open={open}>
          <button type="button" className="ol-in ol-inStrips" disabled={!open} onClick={() => go('strips')} aria-label={w.t('T5')}>
            <Strip w={w} photos={photos} from={1} frames={3} className="ol-in1" />
            <Strip w={w} photos={photos} from={2} frames={3} className="ol-in2" />
          </button>
          <button type="button" className="ol-in ol-inLetter" disabled={!open} onClick={() => go('letter')} aria-label={w.t('T4')}>
            <span className="ol-lace">
              <b>
                Dear {w.d.recipient},<br />
                {w.t('T3')}
              </b>
              <span>{w.d.message}</span>
            </span>
          </button>
          <button type="button" className="ol-in ol-inPhoto" disabled={!open} onClick={() => go('record')} aria-label={w.t('T7')}>
            <Shot photo={photos[0]} w={w} />
            <Bit name="clip" className="ol-clip" />
          </button>
        </Envelope>
        <Bit name="anthurium-wine" className="ol-wineStart" />
        <button type="button" className="ol-seal" onClick={open ? () => go('flower') : unseal} aria-label={open ? w.t('T6') : 'Mở thư'}>
          <img src={asset('seal')} alt="" draggable={false} />
        </button>
        {open && (
          <>
            <p className="ol-hint ol-h1">
              {w.say('T4')}
              <IconArrowForwardUp stroke={1} />
            </p>
            <p className="ol-hint ol-h2">
              {w.say('T5')}
              <IconArrowBackUp stroke={1} />
            </p>
            <p className="ol-hint ol-h3">
              {w.say('T6')}
              <IconArrowForwardUp stroke={1} />
            </p>
            <p className="ol-hint ol-h4">
              {w.say('T7')}
              <IconArrowBackUp stroke={1} />
            </p>
          </>
        )}
      </div>
      {open ? (
        <button type="button" className="ol-replay" onClick={reseal}>
          {w.say('T11')}
        </button>
      ) : (
        <p className="ol-note ol-touch">{w.say('T2')}</p>
      )}
    </div>
  );

  return (
    <div ref={root} className="pt-screen ol-box">
      {w.edit && mail(false)}
      {(w.edit || view === 'mail') && mail(w.edit || opened)}
      {page(
        'letter',
        <div className="ol-letterStage">
          <Closed />
          <article className="ol-lace ol-full">
            <h2 className="ol-dear">
              Dear {w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')},
              <br />
              {w.say('T3')}
            </h2>
            {(w.edit && !parts.length ? [''] : parts).map((part, i) => (
              <p key={i} className="pt-wrap">
                {w.fill('card:message', part, 'Chạm Để Viết Lá Thư', 'missing')}
              </p>
            ))}
            {(w.d.sender || w.edit) && <p className="pt-wrap">{w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}</p>}
          </article>
          <Bit name="orchid" className="ol-letterOrchid" />
          <Bit name="anthurium-wine" className="ol-letterWine" />
          <Bit name="ranunculus" className="ol-ran1" />
          <Bit name="ranunculus" className="ol-ran2" />
        </div>,
      )}
      {page(
        'strips',
        <div className="ol-stripStage">
          <p className="ol-note ol-thanks">{say('T8', 85, 700)}</p>
          <Closed />
          <Strip w={w} photos={photos} from={1} frames={4} className="ol-s2" />
          <Strip w={w} photos={photos} from={0} frames={4} className="ol-s1" />
          <Bit name="anthurium-mauve" className="ol-stripMauve1" />
          <Bit name="anthurium-mauve" className="ol-stripMauve2" />
        </div>,
      )}
      {page(
        'record',
        <>
          <div className="ol-recordStage" data-playing={music.playing || undefined}>
            <button ref={music.ref} data-music type="button" className="ol-vinyl" onClick={w.edit ? undefined : music.toggle} aria-pressed={music.playing} aria-label="Bật hoặc tắt nhạc">
              <span>
                <img src={asset('vinyl')} alt="" draggable={false} />
                <svg viewBox="0 0 200 200" aria-hidden="true">
                  <path id={arc} d="M100 34a66 66 0 0 1 66 66" fill="none" />
                  <text>
                    <textPath href={`#${arc}`} startOffset="50%" textAnchor="middle">
                      Happy birthday
                    </textPath>
                  </text>
                </svg>
              </span>
            </button>
            <span className="ol-polaroid ol-under">
              <Shot photo={photos[1 % photos.length]} w={w} />
            </span>
            <span className="ol-polaroid ol-over">
              <Shot photo={photos[0]} w={w} />
              <Bit name="clip" className="ol-clip" />
            </span>
            <Bit name="calla-wine" className="ol-recordCalla" />
            <Bit name="anthurium-wine" className="ol-recordWine" />
            <Bit name="calla-white" className="ol-white1" />
            <Bit name="calla-white" className="ol-white2" />
            <span className="ol-tune" aria-hidden="true">
              <IconMusic size={30} stroke={1.5} />
              <IconMusic size={22} stroke={1.5} />
              <IconMusic size={17} stroke={1.5} />
            </span>
          </div>
          <p className="ol-note pt-up" style={delay(0.8)}>
            {w.say('T9')}
          </p>
        </>,
      )}
      {page(
        'flower',
        <div className="ol-petal">
          <img src={asset('flower-card')} alt="" draggable={false} />
          <p className="pt-wrap">{say('T10', 60, 900)}</p>
        </div>,
      )}
    </div>
  );
}
