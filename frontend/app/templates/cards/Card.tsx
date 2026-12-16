'use client';
import { type CardData, type CardMeta, calendarLink, daysSince, formatDay, mapLink, paragraphs, shortDay, startOf, timeLeft } from './kit';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { type Event, type MarkState, mark } from '../kit/Fill';
type Hero = 'arch' | 'frame' | 'polaroid' | 'envelope' | 'badge' | 'split' | 'stamp' | 'ticket' | 'oval' | 'offset' | 'scallop' | 'diamond' | 'ring' | 'tape' | 'hexagon' | 'blob' | 'film' | 'heart' | 'stack' | 'gate';
type Art = { hero: ReactNode; divider: ReactNode; closing: ReactNode; fall?: ReactNode; corner?: ReactNode; placeholder?: ReactNode };
export type DesignProps = { data: CardData | null };
type Props = { data: CardData | null; meta: CardMeta; hero: Hero; art: Art };
const units = ['Ngày', 'Giờ', 'Phút', 'Giây'] as const;
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}
function Fall({ item }: { item: ReactNode }) {
  return (
    <div className="fall" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} style={{ '--i': i } as CSSProperties}>
          {item}
        </i>
      ))}
    </div>
  );
}
const sampleColors = ['#F3D6DB', '#9C3459', '#FFFFFF'];
function Countdown({ target, now }: { target: number; now: number }) {
  const left = timeLeft(target, now);
  if (!left) return null;
  if (left.done) return <p className="countdownDone">Ngày Vui Đã Đến</p>;
  const values = [left.days, left.hours, left.minutes, left.seconds];
  return (
    <div className="units">
      {units.map((label, i) => (
        <div key={label} className="unit">
          <b>{String(values[i]).padStart(2, '0')}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
function EventCard({ event, title, edit, required }: { event: Event; title: string; edit: boolean; required: boolean }) {
  const map = mapLink(event);
  const calendar = calendarLink(event, title);
  const target = (part: string) => `event:${event.ID || 'new'}:${part}`;
  const field = (part: string, value: string, placeholder: string, state: MarkState) => (edit ? mark(target(part), value || placeholder, value ? undefined : state) : value);
  const need: MarkState = required ? 'missing' : 'empty';
  return (
    <article className="event">
      <h3 className="eventName">{field('name', event.name, 'Tên Sự Kiện', 'empty')}</h3>
      {(event.date || edit) && <p className="eventDate">{field('date', event.date ? formatDay(event.date) : '', 'Chọn Ngày', need)}</p>}
      {(event.time || edit) && <p className="eventTime">{field('time', event.time, 'Chọn Giờ', need)}</p>}
      {(event.venue || edit) && <p className="venue">{field('venue', event.venue, 'Tên Địa Điểm', 'empty')}</p>}
      {(event.address || edit) && <p className="address">{field('address', event.address, 'Địa Chỉ', need)}</p>}
      {(map || calendar) && (
        <div className="actions">
          {map && (
            <a className="action" href={map} target="_blank" rel="noopener noreferrer">
              Chỉ Đường
            </a>
          )}
          {calendar && (
            <a className="action ghost" href={calendar} target="_blank" rel="noopener noreferrer">
              Lưu Vào Lịch
            </a>
          )}
        </div>
      )}
    </article>
  );
}
function Gallery({ photos, heading, placeholder, edit }: { photos: string[]; heading: ReactNode; placeholder?: ReactNode; edit: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const count = photos.length;
  const move = (step: number) => setCurrent((i) => (i + step + count) % count);
  if (!count && !placeholder) return null;
  return (
    <section className="section gallery">
      <h2 className="heading">{heading}</h2>
      {count ? (
        <div className="photos">
          {photos.map((src, i) => (
            <button
              key={`${src}${i}`}
              type="button"
              className="shot"
              aria-label={`Xem Ảnh ${i + 1}`}
              onClick={() => {
                setCurrent(i);
                dialog.current?.showModal();
              }}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      ) : (
        <div className="photos demoPhotos" data-edit={edit ? 'media' : undefined} data-empty={edit ? '' : undefined}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="shot">
              {placeholder}
              <span>Ảnh Của Bạn</span>
            </div>
          ))}
        </div>
      )}
      {count > 0 && (
        <dialog
          ref={dialog}
          className="lightbox"
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') move(-1);
            if (e.key === 'ArrowRight') move(1);
          }}
        >
          <img src={photos[current]} alt={`Ảnh ${current + 1} / ${count}`} />
          <div className="lightboxBar">
            <button type="button" onClick={() => move(-1)} aria-label="Ảnh Trước">
              ‹
            </button>
            <span>
              {current + 1} / {count}
            </span>
            <button type="button" onClick={() => move(1)} aria-label="Ảnh Sau">
              ›
            </button>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Đóng">
              ×
            </button>
          </div>
        </dialog>
      )}
    </section>
  );
}
export function CardPage({ data, meta, hero, art }: Props) {
  const [sample] = useState(meta.sample);
  const d = data ?? sample;
  const now = useNow();
  const letter = useRef<HTMLElement>(null);
  const t = (key: string) => d.texts[key] ?? meta.texts[key] ?? '';
  const edit = !!d.edit;
  const m = (target: string, value: ReactNode, state?: MarkState) => (edit ? mark(target, value, state) : value);
  const say = (key: string) => m(`text:${key}`, t(key));
  const fill = (target: string, value: string, placeholder: string, state: MarkState) => m(target, value || placeholder, value ? undefined : state);
  const birthday = d.product === 'birthday';
  const main = d.events.find((e) => e.date) ?? d.events[0];
  const target = main ? startOf(main) : NaN;
  const photo = d.cover || d.photos[0] || '';
  const gallery = d.cover ? d.photos : d.photos.slice(1);
  const name = d.celebrant.short || d.celebrant.full;
  const eventTitle = birthday ? `Sinh Nhật ${name}` : `${d.sender} & ${d.recipient}`;
  const showTogether = 'T3' in meta.texts && !birthday && (edit || !!d.togetherSince);
  const events = edit && !d.events.length ? [{ name: '', date: null, time: '', venue: '', address: '', mapsURL: '', lunar: null }] : d.events;
  return (
    <main className={`card hero${hero[0].toUpperCase()}${hero.slice(1)}`}>
      <header className="hero">
        {art.fall && <Fall item={art.fall} />}
        <div className="heroArt" aria-hidden="true">
          {art.hero}
        </div>
        {art.corner && (
          <>
            <span className="corner cornerStart" aria-hidden="true">
              {art.corner}
            </span>
            <span className="corner cornerEnd" aria-hidden="true">
              {art.corner}
            </span>
          </>
        )}
        <div className="heroBody">
          <p className="kicker">{say('Greeting')}</p>
          {birthday ? (
            <>
              {(d.celebrant.host || edit) && <p className="host">{fill('celebrant:hostName', d.celebrant.host, 'Người Mời', 'empty')}</p>}
              <p className="heroLead">{say('T1')}</p>
              <h1 className="heroName">{fill('celebrant:fullName', name, 'Họ & Tên', 'missing')}</h1>
              {(d.celebrant.age !== null || edit) && (
                <p className="age">
                  <span>Tròn</span>
                  <b>{fill('celebrant:age', d.celebrant.age === null ? '' : String(d.celebrant.age), '?', 'empty')}</b>
                  <span>Tuổi</span>
                </p>
              )}
            </>
          ) : (
            <>
              {(d.recipient || edit) && <p className="to">Gửi {fill('card:recipient', d.recipient, 'Người Nhận', 'missing')}</p>}
              <h1 className="heroTitle">{say('T1')}</h1>
            </>
          )}
          {photo && (
            <figure className="photo" data-edit={edit ? 'media:Cover' : undefined}>
              <img src={photo} alt="" />
            </figure>
          )}
          {birthday && main?.date && (
            <p className="heroDate">
              {formatDay(main.date)}
              {main.time && ` · ${main.time}`}
            </p>
          )}
          {!birthday && (
            <button type="button" className="open" onClick={() => letter.current?.scrollIntoView({ behavior: 'smooth' })}>
              Mở Thiệp
            </button>
          )}
        </div>
      </header>
      {birthday ? (
        <section className="section invite">
          <div className="divider" aria-hidden="true">
            {art.divider}
          </div>
          <h2 className="heading">{say('T2')}</h2>
          <p className="inviteText">{say('T3')}</p>
        </section>
      ) : (
        <section ref={letter} className="section letter">
          <div className="divider" aria-hidden="true">
            {art.divider}
          </div>
          <h2 className="heading">{say('T2')}</h2>
          <div className="paper">
            {(d.recipient || edit) && <p className="salutation">Gửi {fill('card:recipient', d.recipient, 'Người Nhận', 'missing')},</p>}
            {(edit && !d.message.trim() ? [''] : paragraphs(d.message)).map((part, i) => (
              <p key={i} className="message">
                {fill('card:message', part, 'Chạm Để Viết Lời Nhắn', 'missing')}
              </p>
            ))}
            {(d.sender || edit) && <p className="signature">{fill('card:sender', d.sender, 'Người Gửi', 'missing')}</p>}
          </div>
        </section>
      )}
      {showTogether && (
        <section className="section together">
          <h2 className="heading">{say('T3')}</h2>
          <p className="days">
            <b>{fill('card:togetherSince', d.togetherSince ? daysSince(d.togetherSince, now).toLocaleString('vi-VN') : '', '?', 'empty')}</b>
            <span>Ngày Bên Nhau</span>
          </p>
          <p className="since">Từ {fill('card:togetherSince', d.togetherSince ? shortDay(d.togetherSince) : '', 'Chọn Ngày', 'empty')}</p>
        </section>
      )}
      {events.length > 0 && (
        <section className="section events">
          <h2 className="heading">{say('T4')}</h2>
          <div className="eventList">
            {events.map((event, i) => (
              <EventCard key={i} event={event} title={eventTitle} edit={edit} required={birthday || !!event.ID} />
            ))}
          </div>
          {(d.countdown || edit) && !Number.isNaN(target) && (
            <div className="countdown" data-edit={edit ? 'countdown' : undefined} data-empty={edit && !d.countdown ? '' : undefined}>
              <Countdown target={target} now={now} />
            </div>
          )}
        </section>
      )}
      {birthday && (d.schedule.length > 0 || edit) && (
        <section className="section schedule">
          <h2 className="heading">Lịch Trình</h2>
          <ol className="timeline">
            {(d.schedule.length ? d.schedule : [{ time: '17:30', title: 'Đón Khách' }]).map((item, i) => (
              <li key={i}>
                <b>{m('schedule', item.time, d.schedule.length ? undefined : 'empty')}</b>
                <span>{m('schedule', item.title, d.schedule.length ? undefined : 'empty')}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      {birthday && (d.dressColors.length > 0 || !!d.texts.DressNote || edit) && (
        <section className="section dress">
          <h2 className="heading">Trang Phục</h2>
          {(d.texts.DressNote || edit) && <p className="dressNote">{fill('dress', d.texts.DressNote ?? '', meta.texts.DressNote ?? 'Ghi Chú Trang Phục', 'empty')}</p>}
          {(d.dressColors.length > 0 || edit) && (
            <div className="swatches" data-edit={edit ? 'dress:colors' : undefined} data-empty={edit && !d.dressColors.length ? '' : undefined}>
              {(d.dressColors.length ? d.dressColors : sampleColors).map((color) => (
                <span key={color} className="swatch" style={{ background: color }} title={color} />
              ))}
            </div>
          )}
        </section>
      )}
      <Gallery photos={gallery} heading={say('T5')} placeholder={data && !edit ? undefined : art.placeholder} edit={edit} />
      <footer className="section closing">
        <div className="closingArt" aria-hidden="true">
          {art.closing}
        </div>
        <p className="closingText">{say('T6')}</p>
        <p className="closingSign">{birthday ? fill(d.celebrant.host ? 'celebrant:hostName' : 'celebrant:fullName', d.celebrant.host || name, 'Người Mời', 'empty') : fill('card:sender', d.sender, 'Người Gửi', 'missing')}</p>
      </footer>
    </main>
  );
}