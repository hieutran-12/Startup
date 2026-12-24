'use client';
import { IconArrowNarrowLeft, IconArrowNarrowRight, IconMusic } from '@tabler/icons-react';
import { type CSSProperties, type ReactNode, useRef, useState } from 'react';
import { type ScreenProps, type Words, useTimers } from '../journey/hooks';
import { type Photo, Shot, Typed, photosOf, useMusic } from '../party/kit';
import { type CardData, paragraphs } from '../kit';
const asset = (name: string) => `/templates/cherryDiary/${name}.webp`;
const borrowed = ['cherryDiary/photo1', 'wishCake/memory2', 'cherryDiary/photo2', 'wishCake/memory4', 'cherryDiary/photo3', 'wishCake/memory1', 'wishCake/memory5', 'wishCake/memory3'];
const picturesOf = (d: CardData, least: number): Photo[] => photosOf(d, least).map((photo, i) => (photo.own ? photo : { ...photo, src: `/templates/${borrowed[i % borrowed.length]}.webp` }));
const Bit = ({ name, className, style }: { name: string; className: string; style?: CSSProperties }) => <img className={`cd-bit ${className}`} src={asset(name)} alt="" style={style} draggable={false} aria-hidden="true" />;
const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;
const dateOf = (w: Words) => {
  const [d, m, y] = w.t('T4').split(/[/.\-]/).map((part) => parseInt(part, 10));
  const year = y > 2000 && y < 2100 ? y : new Date().getFullYear();
  const month = m >= 1 && m <= 12 ? m : 1;
  return { day: d >= 1 && d <= 31 ? d : 1, month, year };
};
const two = (n: number) => String(n).padStart(2, '0');
const Doily = ({ w, className }: { w: Words; className: string }) => {
  const { day, month } = dateOf(w);
  return (
    <span className={`cd-doily ${className}`}>
      <img src={asset('doily')} alt="" draggable={false} />
      <b>
        {two(day)}
        <i>/{two(month)}</i>
      </b>
    </span>
  );
};
export function Lock({ w, next }: ScreenProps) {
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(0);
  const photo = picturesOf(w.d, 1)[0];
  const secret = w.t('T2').replace(/\D/g, '').slice(0, 4);
  const press = (key: string) => {
    if (w.edit) return;
    setCode((c) => (/\d/.test(key) ? (c.length < 4 ? c + key : c) : c.slice(0, -1)));
  };
  const enter = () => {
    if (!secret || code === secret.padEnd(4, '0')) return next();
    setWrong((n) => n + 1);
    setCode('');
  };
  return (
    <div className="pt-screen cd-lock">
      <div className="cd-hero pt-up">
        <div className="cd-polaroid">
          <Shot photo={photo} w={w} />
        </div>
        <Bit name="bow" className="cd-heroBow" />
        <Bit name="star" className="cd-star" style={{ left: '-13%', top: '3%', rotate: '-12deg' }} />
        <Bit name="star" className="cd-star" style={{ right: '-12%', top: '37%', rotate: '14deg' }} />
        <Bit name="star" className="cd-star" style={{ left: '-8%', bottom: '3%', rotate: '8deg' }} />
        <h1 className="cd-happy">{w.say('Greeting')}</h1>
        <Bit name="cake" className="cd-heroCake" />
      </div>
      <div className="cd-pad pt-up" style={delay(0.2)}>
        <p className="cd-ask">{w.say('T1')}</p>
        <p key={wrong} className="cd-code" data-wrong={wrong > 0 && !code ? '' : undefined} aria-label={`Đã Nhập ${code.length} Trên 4 Số`}>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} data-on={code[i] ? '' : undefined}>
              {code[i] ?? '*'}
            </span>
          ))}
        </p>
        <div className="cd-keys">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((key) => (
            <button key={key} type="button" onClick={() => press(key)} aria-label={key === '*' || key === '#' ? 'Xóa Số Cuối' : key}>
              {key}
            </button>
          ))}
        </div>
        <div className="cd-after">
          <button type="button" className="cd-enter" data-show={code.length === 4 || w.edit ? '' : undefined} disabled={code.length < 4} onClick={enter}>
            Enter
          </button>
          <p className="cd-hint" data-show={(wrong > 0 && code.length < 4) || w.edit ? '' : undefined} aria-live="polite">
            {w.say('T3')}
          </p>
        </div>
        {w.edit && (
          <p className="cd-hint" data-show="">
            Mật mã: {w.say('T2')}
          </p>
        )}
      </div>
    </div>
  );
}
export function Calendar({ w, next }: ScreenProps) {
  const { day, month, year } = dateOf(w);
  const photos = picturesOf(w.d, 3);
  const names = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const around = [-1, 0, 1].map((step) => {
    const at = new Date(Date.UTC(year, month - 1, day + step));
    return { n: at.getUTCDate(), name: names[at.getUTCDay()] };
  });
  return (
    <div className="pt-screen cd-calendarScreen">
      <div className="cd-calendar pt-up">
        <span className="cd-rings" aria-hidden="true" />
        <p className="cd-month">
          <span>THÁNG {month}</span>
          <img src={asset('star')} alt="" />
          <span>{year}</span>
        </p>
        <div className="cd-days">
          {around.map(({ n, name }, i) => (
            <div key={i} data-special={i === 1 || undefined}>
              <b>{name}</b>
              <span>{two(n)}</span>
              {i === 1 && <em>{w.say('T7')}</em>}
            </div>
          ))}
        </div>
        <Bit name="cherryPrint" className="cd-calPrint" />
        <Bit name="bow" className="cd-dayBow" />
        <span className="cd-mini cd-miniStart pt-pop" style={delay(0.7)}>
          <Shot photo={photos[1]} w={w} />
        </span>
        <span className="cd-mini cd-miniEnd pt-pop" style={delay(0.95)}>
          <Shot photo={photos[2]} w={w} />
        </span>
        <Bit name="cherries" className="cd-calCherry pt-pop" style={delay(1.2)} />
      </div>
      <div className="cd-side">
        <h2 className="cd-script pt-wrap pt-up" style={delay(0.5)}>
          {w.say('T5')}
        </h2>
        <div className="cd-collage pt-pop" style={delay(0.9)}>
          <Bit name="burst" className="cd-burst" />
          <span className="cd-stamp">
            <Shot photo={photos[0]} w={w} />
          </span>
          <Bit name="star" className="cd-star" style={{ left: '2%', top: '4%', rotate: '-12deg' }} />
        </div>
        <p className="cd-script cd-bright pt-up" style={delay(1.3)}>
          {w.say('T6')}
        </p>
      </div>
      {w.edit && (
        <p className="cd-hint" data-show="">
          Ngày sinh: {w.say('T4')}
        </p>
      )}
      <button type="button" className="cd-nav cd-next" onClick={next}>
        <span>Next</span>
        <IconArrowNarrowRight size={24} stroke={2} />
      </button>
    </div>
  );
}
const Envelope = ({ children }: { children?: ReactNode }) => (
  <span className="cd-env" aria-hidden="true">
    <img src={asset('envBack')} alt="" draggable={false} />
    <span className="cd-envLetter" />
    <img src={asset('envFront')} alt="" draggable={false} />
    <span className="cd-envFlap">
      <img src={asset('envFlap')} alt="" draggable={false} />
      <img src={asset('envFlapIn')} alt="" draggable={false} />
    </span>
    <img className="cd-envSeal" src={asset('seal')} alt="" draggable={false} />
    {children}
  </span>
);
type View = 'choose' | 'letter' | 'vinyl' | 'card' | 'end';
export function Gifts({ w, still, next }: ScreenProps) {
  const [view, setView] = useState<View>('choose');
  const [opened, setOpened] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const later = useTimers();
  const music = useMusic();
  const root = useRef<HTMLDivElement>(null);
  const photos = picturesOf(w.d, 8).slice(0, 10);
  const parts = paragraphs(w.d.message);
  const views: View[] = ['letter', 'vinyl', 'card'];
  const go = (to: View) => {
    setView(to);
    root.current?.ownerDocument.defaultView?.scrollTo(0, 0);
  };
  const open = (i: number) => {
    if (w.edit || opened !== null) return;
    setOpened(i);
    later(
      () => {
        setOpened(null);
        setSeen((list) => (list.includes(i) ? list : [...list, i]));
        go(views[i]);
      },
      still ? 0 : 1350,
    );
  };
  const back = (to: View = 'choose') => (
    <button type="button" className="cd-nav cd-back" onClick={() => go(to)}>
      <IconArrowNarrowLeft size={24} stroke={2} />
      <span>Back</span>
    </button>
  );
  const page = (name: View, children: ReactNode) => (w.edit || view === name) && <div className={`cd-page cd-${name}`}>{children}</div>;
  return (
    <div ref={root} className="pt-screen cd-gifts">
      {page(
        'choose',
        <>
          <h2 className="cd-title pt-up">{w.say('T8')}</h2>
          <div className="cd-envelopes">
            {views.map((name, i) => (
              <button key={name} type="button" className="pt-up" style={delay(0.2 + i * 0.18)} data-open={opened === i || undefined} data-seen={seen.includes(i) || undefined} onClick={() => open(i)} aria-label={`Mở Phong Bì Số ${i + 1}`}>
                <Envelope />
                <b>{i + 1}</b>
              </button>
            ))}
          </div>
        </>,
      )}
      {page(
        'letter',
        <>
          <div className="cd-letterWrap">
            <span className="cd-letterEnv">
              <img src={asset('envFlapIn')} alt="" draggable={false} />
              <img src={asset('envBack')} alt="" draggable={false} />
              <img src={asset('envFront')} alt="" draggable={false} />
            </span>
            <Bit name="burst" className="cd-letterBurst" />
            <div className="cd-lace pt-up">
              <article className="cd-paperLetter">
                <p className="cd-dear">
                  Dear
                  <br />
                  {w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}
                </p>
                {(w.edit && !parts.length ? [''] : parts).map((part, i) => (
                  <p key={i} className="pt-wrap">
                    {w.fill('card:message', part, 'Chạm Để Viết Lá Thư', 'missing')}
                  </p>
                ))}
                {(w.d.sender || w.edit) && <p className="cd-sign">{w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}</p>}
                <Bit name="cherryPrint" className="cd-letterPrint" />
              </article>
              <Bit name="bow" className="cd-letterBow" />
              <Bit name="cherries" className="cd-letterCherry" />
              <Doily w={w} className="cd-letterDate" />
            </div>
          </div>
          {!w.edit && back()}
        </>,
      )}
      {page(
        'vinyl',
        <>
          <div className="cd-wheel">
            <button ref={music.ref} data-music type="button" className="cd-record" data-playing={music.playing || undefined} onClick={w.edit ? undefined : music.toggle} aria-pressed={music.playing} aria-label="Bật Hoặc Tắt Nhạc">
              <img src={asset('vinyl')} alt="" draggable={false} />
              <svg viewBox="0 0 400 400" aria-hidden="true">
                <path id="cdGroove" d="M116 131A108 108 0 0 0 284 269" fill="none" />
                <text textLength={w.t('T9').length > 24 ? 300 : undefined} lengthAdjust="spacingAndGlyphs">
                  <textPath href="#cdGroove" startOffset="50%" textAnchor="middle">
                    {w.t('T9')}
                  </textPath>
                </text>
              </svg>
            </button>
            {photos.map((photo, i) => (
              <span key={i} className="cd-around pt-pop" style={{ '--a': `${(i * 360) / photos.length}deg`, '--d': `${0.3 + i * 0.12}s` } as CSSProperties}>
                <Shot photo={photo} w={w} />
              </span>
            ))}
          </div>
          <p className="cd-side1">
            {w.say('T10')}
            <Bit name="star" className="cd-star" />
          </p>
          <p className="cd-side2 pt-wrap">
            <Bit name="star" className="cd-star" />
            {w.say('T11')}
          </p>
          <span className="cd-tune" data-playing={music.playing || undefined} aria-hidden="true">
            <IconMusic size={30} stroke={1.5} />
            <IconMusic size={22} stroke={1.5} />
            <IconMusic size={26} stroke={1.5} />
          </span>
          {w.edit && <p className="cd-hint" data-show="">Chữ trên đĩa: {w.say('T9')}</p>}
          {!w.edit && back()}
        </>,
      )}
      {page(
        'card',
        <>
          <div className="cd-post">
            <div className="cd-airmail pt-up">
              <div className="cd-postLeft">
                <span className="cd-heartFrame">
                  <img src={asset('doily')} alt="" draggable={false} />
                  <Shot photo={photos[0]} w={w} />
                </span>
                <p className="cd-bubble">
                  HAPPY
                  <br />
                  BIRTHDAY
                </p>
              </div>
              <div className="cd-postRight">
                <span className="cd-stamp cd-postStamp">
                  <Shot photo={photos[1]} w={w} />
                </span>
                <Bit name="postmark" className="cd-postmark" />
                <p className="cd-thanks pt-wrap">{w.say('T12')}</p>
              </div>
            </div>
            <div className="cd-redCard pt-up" style={delay(0.35)}>
              <p className="cd-age">{w.say('T13')}</p>
              <Shot photo={photos[2]} w={w} className="cd-oval" />
              <p className="cd-glow">{w.say('T6')}</p>
            </div>
            <Bit name="bow" className="cd-postBow pt-pop" style={delay(0.8)} />
            <Bit name="cherries" className="cd-postCherry pt-pop" style={delay(1)} />
            <Bit name="cake" className="cd-postCake pt-pop" style={delay(1.2)} />
            <Doily w={w} className="cd-postDate" />
          </div>
          {!w.edit && (
            <>
              {back()}
              <button type="button" className="cd-nav cd-next" onClick={() => go('end')}>
                <span>Next</span>
                <IconArrowNarrowRight size={24} stroke={2} />
              </button>
            </>
          )}
        </>,
      )}
      {page(
        'end',
        <>
          <p className="cd-final pt-wrap">{w.edit ? w.say('T14') : <Typed text={w.t('T14')} still={still} speed={48} delay={400} />}</p>
          <span className="cd-hang pt-pop" aria-hidden="true">
            <img src={asset('bow')} alt="" draggable={false} />
            <img src={asset('cherries')} alt="" draggable={false} />
          </span>
          {!w.edit && back('card')}
          <button type="button" className="cd-nav cd-next" onClick={next}>
            {w.say('T15')}
          </button>
        </>,
      )}
    </div>
  );
}
