'use client';
import type { ReactNode } from 'react';
import { formatDay, place } from '../kit';
import { LocationMap } from '../../kit/LocationMap';
import type { Words } from '../journey/hooks';
export type LetterProps = { w: Words; prefix: string; greeting: string; closing: string; children?: ReactNode };
export function LetterBody({ w, prefix, greeting, closing, children }: LetterProps) {
  const { d } = w;
  const shots = d.shots.filter((shot) => shot.src).slice(0, 4);
  const events = d.events.filter((event) => event.date || place(event));
  return (
    <>
      <p className={`${prefix}-to`}>
        {w.say(greeting)} {w.fill('card:recipient', d.recipient, 'Người Nhận', 'missing')},
      </p>
      <div className={`${prefix}-message pt-wrap`}>{w.fill('card:message', d.message, 'Chạm Để Viết Lời Chúc', 'missing')}</div>
      {(shots.length > 0 || w.edit) && (
        <div className={`${prefix}-shots`} data-edit={w.edit ? 'media' : undefined} data-count={shots.length}>
          {shots.length ? shots.map((shot) => <img key={shot.ID || shot.src} src={shot.src} alt={shot.caption || 'Ảnh Sum Vầy'} />) : <small>Thêm Ảnh Sum Vầy (Không Bắt Buộc)</small>}
        </div>
      )}
      {events.map((event) => (
        <p key={event.ID || event.name} className={`${prefix}-event`}>
          <b>{event.name || 'Hẹn Gặp Nhau'}</b>
          <span>{[event.time, event.date && formatDay(event.date)].filter(Boolean).join(' · ')}</span>
          {place(event) && <span>{place(event)}</span>}
          <LocationMap address={place(event)} mapsURL={event.mapsURL} />
        </p>
      ))}
      {children}
      <footer className={`${prefix}-sign`}>
        <span>{w.say(closing)}</span>
        <b>{w.fill('card:sender', d.sender, 'Người Gửi', 'missing')}</b>
      </footer>
    </>
  );
}