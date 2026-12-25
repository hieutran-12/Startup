'use client';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { paragraphs } from '../kit';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { Shot, Typed, photosOf, useBeats } from '../party/kit';
import { Dust, type Stage, asset } from './dust';
import { DriftHearts, HeartSphere } from './hearts';

const holdTime = 900;
const stages: Stage[] = ['wish', 'name', 'cake', 'photo', 'gone', 'gone'];

export function Gather({ w, still, next }: ScreenProps) {
  const [held, setHeld] = useState(false);
  const [started, setStarted] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const beat = useBeats([3300, 5900, 7100, 12400, 14300], started, still);
  useEffect(() => {
    if (beat >= 5) next();
  }, [beat, next]);
  const hold = (e?: PointerEvent) => {
    if (w.edit) return;
    e?.currentTarget.setPointerCapture(e.pointerId);
    setHeld(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStarted(true), still ? 0 : holdTime);
  };
  const release = () => {
    window.clearTimeout(timer.current);
    setHeld(false);
  };
  const name = `${w.d.recipient || ''}\u00a0♥`.trim();
  // Bảng sửa và chế độ giảm chuyển động: bày sẵn lời chúc và bánh, không qua bụi sao
  if (w.edit || still)
    return (
      <div className="pt-screen hg-gather" data-calm="">
        <p className="hg-words">{w.say('T2')}</p>
        <p className="hg-words">{w.fill('card:recipient', w.d.recipient, 'Tên Người Nhận', 'missing')} ♥</p>
        <img className="hg-cakeStill" src={asset('cake')} alt="Bánh sinh nhật dâu thắp nến" />
        <button type="button" className="hg-tap" onClick={next}>
          {w.edit ? w.say('T1') : w.t('T3')}
        </button>
      </div>
    );
  return (
    <div className="pt-screen hg-gather">
      <Dust stage={started ? stages[beat] : 'ring'} wish={w.t('T2')} name={name} held={held} still={still} />
      {!started && (
        <button type="button" className="hg-hold" data-held={held || undefined} onPointerDown={hold} onPointerUp={release} onPointerCancel={release} onContextMenu={(e) => e.preventDefault()} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && !e.repeat && hold()} onKeyUp={release}>
          {w.t('T1')}
          <svg viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="30" cy="30" r="26" />
            <circle className="hg-fill" cx="30" cy="30" r="26" pathLength="100" />
          </svg>
        </button>
      )}
      <p className="pt-sr" aria-live="polite">
        {started ? `${w.t('T2')} ${w.d.recipient || ''}` : ''}
      </p>
    </div>
  );
}

export function Sphere({ w, still, next }: ScreenProps) {
  const [burst, setBurst] = useState(false);
  const later = useTimers();
  const open = () => {
    if (burst || w.edit) return;
    setBurst(true);
    later(next, still ? 0 : 900);
  };
  return (
    <div className="pt-screen hg-sphereScreen">
      <HeartSphere burst={burst} still={still} />
      <button type="button" className="hg-tap" data-off={burst || undefined} onClick={open}>
        {w.say('T3')}
      </button>
    </div>
  );
}

const Butterfly = ({ className }: { className: string }) => (
  <span className={`hg-butterfly ${className}`} aria-hidden="true">
    <img src={asset('butterfly')} alt="" />
    <img src={asset('butterfly')} alt="" />
  </span>
);
const Mail = () => (
  <>
    <img className="hg-wing hg-wingL" src={asset('wing')} alt="" draggable={false} />
    <img className="hg-wing hg-wingR" src={asset('wing')} alt="" draggable={false} />
    <img className="hg-envelope" src={asset('envelope')} alt="" draggable={false} />
    <img className="hg-wax" src={asset('heart')} alt="" draggable={false} />
  </>
);

type Phase = 'mail' | 'opening' | 'letter' | 'full';
export function Courier({ w, still, next }: ScreenProps) {
  const [phase, setPhase] = useState<Phase>(w.edit ? 'full' : 'mail');
  const later = useTimers();
  const parts = paragraphs(w.d.message);
  const [first] = photosOf(w.d, 1);
  const photo = first.own ? first : { ...first, src: '/templates/wishCake/memory3.webp' };
  const opening = w.t('T4').length;
  const length = parts.join('').length + opening;
  // Thư dài gõ nhanh hơn để người nhận không phải chờ
  const speed = Math.max(9, Math.min(36, 9000 / length));
  const read = () => {
    if (phase !== 'mail') return;
    setPhase('opening');
    later(() => setPhase('letter'), still ? 0 : 620);
    later(() => setPhase('full'), still ? 0 : length * speed + 2300);
  };
  const full = phase === 'full';
  return (
    <div className="pt-screen hg-letterScreen">
      {!w.edit && !(still && phase !== 'mail') && <DriftHearts calm={phase !== 'mail'} still={still} />}
      {(phase === 'mail' || phase === 'opening' || w.edit) && (
        <button type="button" className="hg-mail" data-open={phase === 'opening' || undefined} onClick={read} aria-label="Mở thư" disabled={w.edit}>
          <Mail />
        </button>
      )}
      {(phase === 'letter' || full) && (
        <article className="hg-card" data-full={full || undefined}>
          <Butterfly className="hg-left" />
          <Butterfly className="hg-right" />
          <p className="hg-to">{w.edit ? w.say('T4') : <Typed text={w.t('T4')} still={still} speed={speed} delay={900} />}</p>
          {(w.edit && !parts.length ? [''] : parts).map((part, i) => (
            <p key={i} className="pt-wrap">
              {w.edit ? w.fill('card:message', part, 'Chạm Để Viết Lời Nhắn', 'missing') : <Typed text={part} still={still} speed={speed} delay={1100 + (opening + parts.slice(0, i).join('').length) * speed} />}
            </p>
          ))}
          <div className="hg-more" inert={!full}>
            <div>
              <Shot photo={photo} w={w} className="hg-photo" />
              {(w.d.sender || w.edit) && <p className="hg-sign">{w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}</p>}
            </div>
          </div>
          <img className="hg-last" src={asset('heart')} alt="" />
        </article>
      )}
      {full && (
        <button type="button" className="hg-tap hg-again pt-in" onClick={next}>
          {w.say('T5')}
        </button>
      )}
    </div>
  );
}
