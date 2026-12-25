'use client';
import { type CSSProperties, Suspense, useEffect, useState } from 'react';
import { type EffectID, effectOf, formatDate, inviteConcepts, moodOf, root, weekdayOf } from '../data';
import { useDraft, usePointerDepth, useReveal } from '../_ui/hooks';
import { themeVars } from '../_ui/themes';
import { Poster } from '../_ui/Poster';
import { FxStage } from '../_fx/FxStage';
import { useSearchParams } from 'next/navigation';
import base from '../_ui/base.module.css';
import styles from './invite.module.css';
import Link from 'next/link';

const sampleSchedule = '17:30 Đón khách\n18:15 Khai tiệc\n19:30 Cắt bánh và chụp ảnh\n20:30 Trò chơi';
const sampleDress = 'Một chút màu của thiệp là đủ vui';
function Countdown({ target }: { target: number }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  if (now === null || Number.isNaN(target)) return null;
  const left = Math.max(0, Math.floor((target - now) / 1000));
  if (!left) return <p className={styles.today}>Tiệc đang diễn ra, đến ngay thôi</p>;
  const units = [['ngày', Math.floor(left / 86400)], ['giờ', Math.floor(left / 3600) % 24], ['phút', Math.floor(left / 60) % 60], ['giây', left % 60]] as const;
  return (
    <div className={styles.countdown} role="timer" aria-label={`Còn ${units[0][1]} ngày ${units[1][1]} giờ`}>
      {units.map(([label, value]) => (
        <div key={label}>
          <b key={value}>{String(value).padStart(2, '0')}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
function Invitation() {
  const params = useSearchParams();
  const draft = useDraft('invite');
  const id = params.get('c') ?? draft?.concept;
  const embed = params.get('embed') === '1';
  const found = inviteConcepts.find((c) => c.id === id) ?? inviteConcepts[6];
  const own = draft && draft.concept === found.id ? draft : null;
  const v = own?.values ?? {};
  const concept = { ...found, person: v.name ?? found.person, age: v.age !== undefined ? Number(v.age) || 0 : found.age, host: v.host ?? found.host, date: v.date ?? found.date, time: v.time ?? found.time, venue: v.venue ?? found.venue, address: v.address ?? found.address, kicker: v.kicker ?? found.kicker };
  const opening = (own?.opening as EffectID | undefined) ?? concept.opening;
  const extras = (own?.steps as EffectID[] | undefined) ?? concept.effects.filter((e) => e !== 'seal' && e !== 'popup' && e !== 'ticket');
  const [phase, setPhase] = useState<'closed' | 'ready' | 'card'>(params.get('view') === 'card' ? 'card' : 'closed');
  const ref = useReveal<HTMLDivElement>(`${phase}${extras.join()}`);
  const depth = usePointerDepth();
  const schedule = (v.schedule ?? sampleSchedule).split('\n').map((line) => line.trim()).filter(Boolean).map((line) => line.match(/^(\S+)\s+(.*)$/)).filter((m): m is RegExpMatchArray => !!m);
  const colors = (v.colors ?? '').split(',').filter(Boolean);
  const target = new Date(`${concept.date}T${concept.time || '00:00'}`).getTime();
  const show = () => {
    setPhase('card');
    window.scrollTo({ top: 0 });
  };
  const config = (fx: EffectID) => ({ name: concept.person, age: String(concept.age), when: [formatDate(concept.date), concept.time].filter(Boolean).join(' · '), title: 'Vé quà bí mật', secret: `Đến sớm 15 phút để nhận quà ở cửa`, message: `Hẹn gặp bạn ở ${concept.venue}`, ...own?.config[fx], ...(fx === 'ticket' ? { name: `Sinh nhật ${concept.person}` } : {}) });
  return (
    <div ref={ref} className={`${base.lab} ${styles.page}`} style={themeVars(concept) as CSSProperties}>
      {!embed && (
        <Link href={`${root}/template/${concept.id}`} className={styles.exit}>Thoát xem thử</Link>
      )}
      {phase !== 'card' ? (
        <div className={styles.opening}>
          <FxStage id={opening} config={{ name: concept.person, age: String(concept.age) }} onState={(s) => setPhase(s === 'done' ? 'ready' : 'closed')} />
          {phase === 'ready' ? (
            <button type="button" className={`${base.button} ${styles.enter}`} onClick={show}>Xem lời mời</button>
          ) : (
            <button type="button" className={styles.skip} onClick={show}>Bỏ qua mở thiệp</button>
          )}
        </div>
      ) : (
        <main className={styles.card}>
          <header className={styles.hero} onPointerMove={depth} style={{ '--scene': `url(${moodOf(concept.mood).image})` } as CSSProperties}>
            <div className={styles.heroPoster}>
              <Poster concept={concept} eager />
            </div>
          </header>

          <section className={styles.block} data-reveal>
            <p className={styles.lead}>{concept.host} trân trọng mời bạn đến chung vui.</p>
            {v.photo && <img className={styles.photo} src={v.photo} alt={`Ảnh của ${concept.person}`} />}
            {v.countdown !== 'off' && <Countdown target={target} />}
          </section>

          <section className={styles.block} data-reveal>
            <h2>Hẹn ở đâu, lúc nào</h2>
            <div className={styles.stub}>
              <div className={styles.day}>
                <span>{weekdayOf(concept.date)}</span>
                <b>{concept.date.slice(8)}</b>
                <span>tháng {Number(concept.date.slice(5, 7))}</span>
              </div>
              <div>
                {concept.time && <p className={styles.time}>{concept.time}</p>}
                <p><strong>{concept.venue}</strong></p>
                {concept.address && <p>{concept.address}</p>}
              </div>
            </div>
            {concept.address && <a className={styles.map} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(concept.address)}`} target="_blank" rel="noopener noreferrer">Chỉ đường</a>}
          </section>

          {schedule.length > 0 && (
            <section className={styles.block}>
              <h2 data-reveal>Buổi tiệc diễn ra thế này</h2>
              <ol className={styles.timeline}>
                {schedule.map(([line, time, title], i) => (
                  <li key={line} data-reveal style={{ '--i': i } as CSSProperties}>
                    <b>{time}</b>
                    <span>{title}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className={styles.block} data-reveal>
            <h2>Mặc gì cho hợp</h2>
            <p>{v.dress ?? sampleDress}</p>
            <div className={styles.swatches}>
              {(colors.length ? colors : ['var(--accent)', 'var(--fg)', 'var(--panel)']).map((color) => (
                <span key={color} style={{ background: color }} />
              ))}
            </div>
          </section>

          {extras.map((fx) => (
            <section key={fx} className={styles.extra} data-reveal>
              <h2>{effectOf(fx)?.name}</h2>
              <div className={styles.extraStage}>
                <FxStage id={fx} config={config(fx)} />
              </div>
            </section>
          ))}

          <section className={styles.extra} data-reveal>
            <h2>Bạn đến chứ?</h2>
            <div className={styles.rsvp}>
              <FxStage id="ticket" config={config('ticket')} />
            </div>
            <p className={styles.note}>Bản thiết kế: câu trả lời chưa được gửi đi. Tính năng nhận lời cần thêm API, chờ bạn duyệt.</p>
          </section>

          <footer className={styles.closing} data-reveal>
            <p>Hẹn gặp bạn</p>
            <button type="button" className={styles.map} onClick={() => { setPhase('closed'); window.scrollTo({ top: 0 }); }}>Mở lại thiệp</button>
          </footer>
        </main>
      )}
    </div>
  );
}
export default function InvitePage() {
  return (
    <Suspense>
      <Invitation />
    </Suspense>
  );
}
