'use client';
import { type CSSProperties, Suspense, useCallback, useRef, useState } from 'react';
import { type EffectID, configOf, effectOf, greetings, root } from '../data';
import { useDraft } from '../_ui/hooks';
import { GreetCover } from '../_ui/Poster';
import { FxStage } from '../_fx/FxStage';
import { type ParticleHandle, Particles } from '../_fx/particles';
import type { FxState } from '../_fx/types';
import { useSearchParams } from 'next/navigation';
import base from '../_ui/base.module.css';
import styles from './greet.module.css';
import Link from 'next/link';

function Experience() {
  const params = useSearchParams();
  const draft = useDraft('greet');
  const embed = params.get('embed') === '1';
  const greeting = greetings.find((g) => g.id === (params.get('g') ?? draft?.concept)) ?? greetings[0];
  const own = draft && draft.concept === greeting.id ? draft : null;
  const sender = own?.values.sender || 'Minh';
  const recipient = own?.values.recipient || 'Lan';
  const message = own?.values.message || configOf('letter').message;
  const steps = (own?.steps as EffectID[] | undefined) ?? greeting.steps;
  const [at, setAt] = useState(Number(params.get('step') ?? -1));
  const [done, setDone] = useState(false);
  const bits = useRef<ParticleHandle>(null);
  const step = at >= 0 && at < steps.length ? steps[at] : null;
  const onState = useCallback((state: FxState) => state === 'done' && setDone(true), []);
  const go = (next: number) => {
    setDone(false);
    setAt(next);
    if (next >= steps.length) window.setTimeout(() => bits.current?.burst({ x: 0.5, y: 0.35, count: 130, colors: ['#f6c453', '#e8482f', '#c2415f', '#8fcbf0'], speed: 520, life: 3 }), 250);
  };
  const config = (fx: EffectID) => ({ name: recipient, to: recipient, from: sender, message, ...own?.config[fx] });
  return (
    <div className={`${base.lab} ${styles.page}`} style={{ '--tint': greeting.tint } as CSSProperties}>
      {!embed && (
        <Link href={`${root}/template/${greeting.id}`} className={styles.exit}>Thoát xem thử</Link>
      )}
      <div className={styles.column}>
        {at < 0 && (
          <section className={styles.intro}>
            <p className={styles.from}>{sender} gửi cho {recipient}</p>
            <button type="button" className={styles.gift} onClick={() => go(0)} aria-label="Mở món quà">
              <GreetCover greeting={greeting} message={message} />
            </button>
            <p className={styles.line}>Có {steps.length} bất ngờ đang đợi. Mở từ từ thôi, đừng vội.</p>
            <button type="button" className={`${base.button} ${base.berry}`} onClick={() => go(0)}>Mở quà</button>
          </section>
        )}
        {step && (
          <section key={at} className={styles.scene}>
            <FxStage id={step} config={config(step)} onState={onState} />
            <div className={styles.progress} aria-label={`Bước ${at + 1} trên ${steps.length}: ${effectOf(step)?.name}`}>
              {steps.map((s, i) => (
                <i key={s} data-on={i <= at || undefined} />
              ))}
            </div>
            <button type="button" className={styles.next} data-ready={done || undefined} onClick={() => go(at + 1)}>
              {done ? (at === steps.length - 1 ? 'Kết thúc' : 'Bất ngờ tiếp theo') : 'Bỏ qua'}
            </button>
          </section>
        )}
        {at >= steps.length && (
          <section className={styles.end}>
            <p className={styles.happy}>Chúc mừng sinh nhật</p>
            <h1>{recipient}</h1>
            {own?.values.photo && <img src={own.values.photo} alt={`Ảnh ${sender} gửi`} />}
            <p className={styles.words}>{message}</p>
            <p className={styles.sign}>{sender}</p>
            <button type="button" className={`${base.button} ${base.berry}`} onClick={() => go(-1)}>Xem lại món quà</button>
          </section>
        )}
        <Particles ref={bits} />
      </div>
    </div>
  );
}
export default function GreetPage() {
  return (
    <Suspense>
      <Experience />
    </Suspense>
  );
}
