'use client';
import { IconCalendarHeart, IconClock, IconMapPinFilled, IconPlayerPauseFilled, IconPlayerPlayFilled, IconSparkles2 } from '@tabler/icons-react';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { type CardData, type CardMeta, calendarLink, mapLink, startOf, timeLeft } from '../kit';
import { useStill, useTimers, useWords } from '../journey/hooks';
import { linesOf, useMusic } from '../party/kit';
import type { Event, MarkState } from '../../kit/Fill';

const asset = (name: string) => `/templates/discoRouge/${name}.webp`;
const vars = (values: Record<string, string | number>) => values as CSSProperties;
const weekdays = ['CHỦ NHẬT', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU', 'THỨ BẢY'];
const blank: Event = { name: '', date: null, time: '', venue: '', address: '', mapsURL: '', lunar: null };

function useReveal(active: boolean) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    const win = root?.ownerDocument.defaultView as (Window & typeof globalThis) | null | undefined;
    if (!root || !win || !active) return;
    const seen = new win.IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-seen', '');
          seen.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    root.querySelectorAll('[data-reveal]').forEach((node) => seen.observe(node));
    return () => seen.disconnect();
  }, [active]);
  return ref;
}

function Countdown({ target }: { target: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const left = timeLeft(target, now);
  if (!left) return null;
  if (left.done) return <p className="dr-italic">Tiệc bắt đầu rồi, đến ngay thôi!</p>;
  return (
    <p className="dr-countdown">
      {(
        [
          [left.days, 'Ngày'],
          [left.hours, 'Giờ'],
          [left.minutes, 'Phút'],
          [left.seconds, 'Giây'],
        ] as const
      ).map(([value, unit]) => (
        <span key={unit}>
          <b>{value}</b>
          {unit}
        </span>
      ))}
    </p>
  );
}

type Spot = { name: string; x: string; y: string; size: number; turn?: number; d?: number };
// Sao nhũ, sao in chấm: vị trí tính theo mép giấy để không đè lên chữ
const sky: Spot[] = [
  { name: 'star-dots', x: '78%', y: '40px', size: 190, turn: 18, d: 0.2 },
  { name: 'star-dots', x: '-24%', y: '46%', size: 180, turn: -8, d: 0.35 },
  { name: 'star-rose', x: '25%', y: '74px', size: 42, turn: 14, d: 0.15 },
  { name: 'star-silver', x: '69%', y: '66px', size: 46, turn: -12, d: 0.3 },
  { name: 'star-silver', x: '7%', y: '196px', size: 26, turn: 10, d: 0.2 },
  { name: 'star-rose', x: '86%', y: '42%', size: 34, turn: -14, d: 0.4 },
  { name: 'star-silver', x: '3%', y: '39%', size: 38, turn: 22, d: 0.3 },
  { name: 'star-silver', x: '80%', y: '54%', size: 22, turn: 8, d: 0.45 },
  { name: 'star-silver', x: '17%', y: '57%', size: 32, turn: -18, d: 0.45 },
  { name: 'star-rose', x: '80%', y: '67%', size: 52, turn: -8, d: 0.5 },
  { name: 'star-rose', x: '38%', y: '94%', size: 22, turn: 18, d: 0.7 },
  { name: 'star-silver', x: '54%', y: '88%', size: 18, turn: -6, d: 0.7 },
];

const Ball = ({ name, className, wire }: { name: string; className: string; wire?: boolean }) => (
  <span className={`dr-ball ${className}`} aria-hidden="true">
    {wire && <i />}
    <img src={asset(name)} alt="" draggable={false} />
  </span>
);
const Cut = ({ name, className }: { name: string; className: string }) => (
  <span className={`dr-cut ${className}`} data-reveal aria-hidden="true">
    <img src={asset('star-black')} alt="" draggable={false} />
    <img src={asset(name)} alt="" draggable={false} />
  </span>
);
const Rays = () => (
  <svg viewBox="0 0 30 50" aria-hidden="true">
    <path d="M3 6 26 17M1 26l21 1M6 45l17-9" />
  </svg>
);

// Ứng dụng chưa nhận phản hồi của khách nên phiếu này soạn sẵn lời nhắn để khách tự gửi cho chủ tiệc
function Reply({ edit, title, occasion, yes, no, button, note }: { edit: boolean; title: ReactNode; occasion: string; yes: ReactNode; no: ReactNode; button: ReactNode; note: ReactNode }) {
  const [name, setName] = useState('');
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [status, setStatus] = useState('');
  const text = useRef<{ yes: HTMLSpanElement | null; no: HTMLSpanElement | null }>({ yes: null, no: null });
  const send = async () => {
    if (edit) return;
    if (!name.trim()) return setStatus('Bạn điền tên giúp mình nhé.');
    if (answer === null) return setStatus('Bạn chọn đi hay không đi nhé.');
    const choice = (answer ? text.current.yes : text.current.no)?.textContent ?? '';
    const message = `${name.trim()} gửi lời về ${occasion}: ${choice}`;
    try {
      const share = typeof navigator.share === 'function';
      if (share) await navigator.share({ text: message });
      else await navigator.clipboard.writeText(message);
      setStatus(share ? 'Đã mở phần chia sẻ, chọn chủ tiệc để gửi nhé.' : 'Đã chép lời nhắn. Dán và gửi cho chủ tiệc nhé.');
    } catch {
      setStatus(`Gửi cho chủ tiệc lời này nhé: ${message}`);
    }
  };
  return (
    <div className="dr-reply" data-reveal>
      <img className="dr-cheers" src={asset('cheers')} alt="" draggable={false} />
      <h2>{title}</h2>
      <div className="dr-form">
        <label>
          Tên của bạn*
          <input value={name} maxLength={60} autoComplete="name" onChange={(e) => setName(e.target.value)} />
        </label>
        <fieldset>
          <legend>Bạn đến chứ?*</legend>
          <button type="button" aria-pressed={answer === true} onClick={() => setAnswer(true)}>
            <span ref={(node) => void (text.current.yes = node)}>{yes}</span>
          </button>
          <button type="button" aria-pressed={answer === false} onClick={() => setAnswer(false)}>
            <span ref={(node) => void (text.current.no = node)}>{no}</span>
          </button>
        </fieldset>
        <button type="button" className="dr-send" onClick={send}>
          {button}
        </button>
        <p className="dr-note" aria-live="polite">
          {status || note}
        </p>
      </div>
    </div>
  );
}

export function Invite({ data, meta }: { data: CardData | null; meta: CardMeta }) {
  const [sample] = useState(meta.sample);
  const w = useWords(data ?? sample, meta);
  const { d, edit, say, t } = w;
  const still = useStill();
  const [phase, setPhase] = useState<'closed' | 'wiping' | 'open'>('closed');
  const later = useTimers();
  const music = useMusic();
  const opened = edit || phase === 'open';
  const ref = useReveal(opened && !edit);
  const main = d.events.find((e) => e.date) ?? d.events[0] ?? blank;
  const others = d.events.filter((e) => e !== main);
  const name = d.celebrant.short || d.celebrant.full;
  const age = d.celebrant.age;
  const parts = main.date ? main.date.split('-').map(Number) : null;
  const weekday = parts ? weekdays[new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])).getUTCDay()] : '';
  const target = startOf(main);
  const occasion = `tiệc sinh nhật của ${name}${parts ? ` ngày ${parts[2]}/${parts[1]}/${parts[0]}` : ''}`;
  const event = (e: Event, part: string, value: string, placeholder: string, state: MarkState) => w.fill(`event:${e.ID || 'new'}:${part}`, value, placeholder, state);
  const open = () => {
    if (phase !== 'closed') return;
    setPhase('wiping');
    later(() => setPhase('open'), still ? 0 : 380);
  };
  const go = (selector: string) => {
    if (!opened) return open();
    ref.current?.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };
  const gallery = d.cover ? [d.cover, ...d.photos] : d.photos;
  const map = mapLink(main);
  const calendar = calendarLink(main, `Sinh Nhật ${name}`);
  return (
    <main className="dr" ref={ref} data-board={edit || undefined}>
      {!edit && (
        <nav className="dr-pages" aria-label="Trang thiệp">
          <button type="button" data-on={!opened || undefined} onClick={() => (opened ? go('.dr-first') : undefined)}>
            Trang 1
          </button>
          <button type="button" data-on={opened || undefined} onClick={() => go('.dr-night')}>
            Trang 2
          </button>
        </nav>
      )}
      {!edit && phase !== 'open' && (
        <section className="dr-closed" data-leaving={phase === 'wiping' || undefined}>
          <button type="button" className="dr-letter" onClick={open} aria-label={t('T2')}>
            <span className="dr-invited">{t('T1')}</span>
            <span className="dr-envelope">
              <img src={asset('envelope')} alt="" draggable={false} />
              <img className="dr-seal" src={asset('seal')} alt="" draggable={false} />
            </span>
            <Ball name="ball2" className="dr-badge" />
            <span className="dr-cherry" aria-hidden="true">
              <svg viewBox="0 0 100 70">
                <path d="M92 6C62 14 38 26 24 50M92 6C80 26 72 40 68 58" />
              </svg>
              <Ball name="ball2" className="dr-c1" />
              <Ball name="ball2" className="dr-c2" />
            </span>
            <span className="dr-click">{t('T2')}</span>
          </button>
        </section>
      )}
      {opened && (
        <>
          <section className="dr-first">
            <div className="dr-sky" aria-hidden="true">
              {sky.map((star, i) => (
                <img key={i} className="dr-in" src={asset(star.name)} alt="" draggable={false} style={vars({ left: star.x, top: star.y, width: star.size, rotate: `${star.turn ?? 0}deg`, '--d': `${star.d ?? 0}s` })} />
              ))}
              <Ball name="ball1" className="dr-b1" />
              <Ball name="ball1" className="dr-b2" />
              <Ball name="ball2" className="dr-hang" wire />
            </div>
            <Ball name="ball1" className="dr-b3" />
            {edit && <p className="dr-italic">{say('T1')} · {say('T2')}</p>}
            {((d.celebrant.host && d.celebrant.host !== d.celebrant.full && d.celebrant.host !== name) || edit) && <p className="dr-host">{w.fill('celebrant:hostName', d.celebrant.host, 'Người Mời', 'empty')}</p>}
            <p className="dr-lead dr-in" style={vars({ '--d': '.35s' })}>
              {say('T3')}
            </p>
            <h1 className="dr-name dr-in" data-long={name.length > 13 || undefined} style={vars({ '--d': '.4s', '--t': '1s', '--n': name.length > 13 ? Math.ceil(name.length / 2) + 2 : Math.max(5, name.length) })}>
              {w.fill('celebrant:fullName', name, 'Họ & Tên', 'missing')}
            </h1>
            <p className="dr-party dr-in" style={vars({ '--d': '.6s' })}>
              {say('T4')}
              {age !== null && <> {age}!</>}
            </p>
            <p className="dr-rule dr-in" style={vars({ '--d': '.7s' })} aria-hidden="true">
              <svg viewBox="0 0 60 20">
                <path d="M30 1q1.2 7.800 9 9-7.800 1.200-9 9-1.200-7.800-9-9 7.800-1.200 9-9ZM8 6q.5 3.500 4 4-3.500.5-4 4-.5-3.500-4-4 3.500-.5 4-4Zm44 0q.5 3.500 4 4-3.500.5-4 4-.5-3.500-4-4 3.500-.5 4-4Z" />
              </svg>
            </p>
            {(age !== null || edit) && (
              <p className="dr-age dr-in" style={vars({ '--d': '.75s' })}>
                <Rays />
                <span>{w.fill('celebrant:age', age === null ? '' : String(age), '?', 'empty')}</span>
                <Rays />
              </p>
            )}
            <div className="dr-date dr-in" style={vars({ '--d': '.9s' })}>
              <span>{weekday || 'THỨ'}</span>
              <b>{event(main, 'date', parts ? String(parts[2]) : '', 'Chọn Ngày', 'missing')}</b>
              <span>{parts ? <>THÁNG {parts[1]}<br />{parts[0]}</> : 'THÁNG'}</span>
            </div>
            <p className="dr-italic dr-dash pt-wrap dr-in" style={vars({ '--d': '1.05s' })}>
              {say('T5')}
            </p>
            <button ref={music.ref} data-music type="button" className="dr-vinyl dr-in" style={vars({ '--d': '.95s' })} data-playing={music.playing || undefined} onClick={edit ? undefined : music.toggle} aria-pressed={music.playing} aria-label={t('T6')}>
              <span className="dr-disc" aria-hidden="true">
                <img src={asset('vinyl')} alt="" draggable={false} />
              </span>
              <span className="dr-play" aria-hidden="true">
                {music.playing ? <IconPlayerPauseFilled /> : <IconPlayerPlayFilled />}
              </span>
              <span className="dr-arm" aria-hidden="true" />
              {edit ? (
                <span className="dr-sound">{say('T6')}</span>
              ) : (
                <svg className="dr-curve" viewBox="0 0 200 200" aria-hidden="true">
                  <path id="dr-groove" d="M41 210A125 125 0 0 0 221 70" fill="none" />
                  <text>
                    <textPath href="#dr-groove" startOffset="50%" textAnchor="middle">
                      {t('T6')}
                    </textPath>
                  </text>
                </svg>
              )}
            </button>
          </section>
          <section className="dr-night">
            <span className="dr-beams" aria-hidden="true" />
            <div className="dr-collage">
              <img className="dr-back dr-k1" src={asset('star-black')} alt="" data-reveal="pop" draggable={false} />
              <img className="dr-back dr-k2" src={asset('star-black')} alt="" data-reveal="pop" draggable={false} />
              <img className="dr-hall" src={asset('hall')} alt="" data-reveal draggable={false} />
              <img className="dr-rose" src={asset('rose')} alt="" data-reveal="left" draggable={false} />
              <Cut name="lips" className="dr-lips" />
              <ul data-reveal="right">
                <li>
                  <IconClock aria-hidden="true" />
                  <span>{event(main, 'time', main.time, 'Chọn Giờ', 'missing')}</span>
                </li>
                <li>
                  <IconMapPinFilled aria-hidden="true" />
                  <span>{event(main, 'venue', main.venue, 'Tên Địa Điểm', 'empty')}</span>
                </li>
                {(d.texts.DressNote || edit) && (
                  <li>
                    <IconSparkles2 aria-hidden="true" />
                    <span>{w.fill('dress', d.texts.DressNote ?? '', 'Dress Code', 'empty')}</span>
                  </li>
                )}
              </ul>
            </div>
            <h2 className="dr-venue" data-reveal>
              <IconMapPinFilled aria-hidden="true" /> {event(main, 'venue', main.venue || main.address, 'Tên Địa Điểm', 'empty')}
            </h2>
            <p className="dr-address">{event(main, 'address', main.address, 'Địa Chỉ', 'missing')}</p>
            <p className="dr-actions">
              {map && (
                <a href={map} target="_blank" rel="noopener noreferrer">
                  {t('T7')}
                </a>
              )}
              {calendar && (
                <a href={calendar} target="_blank" rel="noopener noreferrer">
                  <IconCalendarHeart aria-hidden="true" /> Lưu vào lịch
                </a>
              )}
            </p>
            {edit && <p className="dr-italic">{say('T7')}</p>}
            {(d.countdown || edit) && !Number.isNaN(target) && (
              <div data-edit={edit ? 'countdown' : undefined} data-empty={edit && !d.countdown ? '' : undefined}>
                <Countdown target={target} />
              </div>
            )}
            {others.map((e, i) => (
              <div key={e.ID || i} className="dr-other" data-reveal>
                <h3>{event(e, 'name', e.name, 'Tên Sự Kiện', 'empty')}</h3>
                <p>
                  {event(e, 'time', e.time, 'Chọn Giờ', 'missing')} · {event(e, 'date', e.date ? e.date.split('-').reverse().join('/') : '', 'Chọn Ngày', 'missing')}
                </p>
                <p>{event(e, 'venue', e.venue, 'Tên Địa Điểm', 'empty')}</p>
                <p>{event(e, 'address', e.address, 'Địa Chỉ', 'missing')}</p>
                {mapLink(e) && (
                  <p className="dr-actions">
                    <a href={mapLink(e)} target="_blank" rel="noopener noreferrer">
                      {t('T7')}
                    </a>
                  </p>
                )}
              </div>
            ))}
            <div className="dr-rules dr-house" data-reveal>
              <Cut name="camera" className="dr-camera" />
              <h3>{say('T8')}</h3>
              <ul>
                {(edit ? [say('T9')] : linesOf(t('T9'))).map((rule, i) => (
                  <li key={i} className="pt-wrap">
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
            {(d.schedule.length > 0 || edit) && (
              <div className="dr-rules" data-reveal>
                <h3>Lịch trình</h3>
                <ul data-edit={edit ? 'schedule' : undefined}>
                  {(d.schedule.length ? d.schedule : [{ time: '19:00', title: 'Đón Khách' }]).map((item, i) => (
                    <li key={i}>
                      <b>{item.time}</b> {item.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(d.dressColors.length > 0 || edit) && (
              <p className="dr-swatches" data-edit={edit ? 'dress:colors' : undefined} aria-label="Màu trang phục">
                {(d.dressColors.length ? d.dressColors : ['#111111', '#7a0a16', '#f2e9e4']).map((color) => (
                  <span key={color} style={{ background: color }} />
                ))}
              </p>
            )}
            {gallery.length > 0 ? (
              <div className="dr-photos" data-reveal>
                {gallery.map((src, i) => (
                  <img key={`${src}${i}`} src={src} alt={`Ảnh ${i + 1}`} loading="lazy" draggable={false} />
                ))}
              </div>
            ) : (
              edit && (
                <p className="dr-italic" data-edit="media" data-empty="">
                  Thêm ảnh
                </p>
              )
            )}
            <Reply edit={edit} title={say('T10')} occasion={occasion} yes={say('T11')} no={say('T12')} button={say('T13')} note={say('T14')} />
            <p className="dr-end">{say('T15')}</p>
          </section>
        </>
      )}
    </main>
  );
}
