'use client';
import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { art } from '../data';
import { useReducedMotion } from '../_ui/hooks';
import { type ParticleHandle, Particles } from './particles';
import type { FxProps } from './types';
import styles from './opening.module.css';

export function Seal({ config, onState }: FxProps) {
  const [phase, setPhase] = useState<'closed' | 'holding' | 'open' | 'out'>('closed');
  const reduced = useReducedMotion();
  const timer = useRef(0);
  const bits = useRef<ParticleHandle>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const open = useCallback(() => {
    window.clearTimeout(timer.current);
    setPhase('open');
    bits.current?.burst({ x: 0.5, y: 0.55, count: 26, colors: ['#9b1b26', '#c2303a', '#6d0f18'], shape: 'flake', speed: 260, gravity: 700, size: 8, life: 1 });
    timer.current = window.setTimeout(
      () => {
        setPhase('out');
        onState?.('done');
      },
      reduced ? 0 : 1500,
    );
  }, [onState, reduced]);
  const hold = () => {
    if (phase !== 'closed') return;
    setPhase('holding');
    onState?.('active');
    timer.current = window.setTimeout(open, reduced ? 0 : 1000);
  };
  const release = () => {
    if (phase !== 'holding') return;
    window.clearTimeout(timer.current);
    setPhase('closed');
    onState?.('start');
  };
  return (
    <div className={styles.seal} data-phase={phase}>
      <div className={styles.envelope}>
        <div className={styles.back} />
        <div className={styles.letterCard}>
          <p>Trân trọng mời bạn đến tiệc tuổi</p>
          <b>{config.age}</b>
          <strong>{config.name}</strong>
          <i aria-hidden="true" />
        </div>
        <div className={styles.pocket} />
        <div className={styles.flap} />
        <button
          type="button"
          className={styles.wax}
          aria-label="Giữ để phá dấu sáp và mở thư"
          disabled={phase === 'open' || phase === 'out'}
          onPointerDown={hold}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onClick={(e) => e.detail === 0 && open()}
          onContextMenu={(e) => e.preventDefault()}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="47" pathLength="100" />
          </svg>
          <img src={art('waxSeal')} alt="" draggable={false} />
          <img src={art('waxSeal')} alt="" draggable={false} />
        </button>
      </div>
      <p className={styles.hint} aria-live="polite">
        {phase === 'closed' ? 'Giữ dấu sáp để mở thư' : phase === 'holding' ? 'Giữ thêm một chút…' : phase === 'open' ? 'Thư đang mở' : ''}
      </p>
      {phase === 'out' && (
        <button type="button" className={styles.again} onClick={() => { setPhase('closed'); onState?.('start'); }}>
          Niêm phong lại
        </button>
      )}
      <Particles ref={bits} />
    </div>
  );
}

export function Popup({ config, onState }: FxProps) {
  const [open, setOpen] = useState(0);
  const [tilt, setTilt] = useState(0);
  const drag = useRef<{ x: number; open: number; width: number } | null>(null);
  const report = useRef<'start' | 'active' | 'done'>('start');
  const apply = (value: number) => {
    const next = Math.max(0, Math.min(1, value));
    setOpen(next);
    const state = next > 0.92 ? 'done' : next > 0.02 ? 'active' : 'start';
    if (state !== report.current) {
      report.current = state;
      onState?.(state);
    }
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, open, width: e.currentTarget.clientWidth };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setTilt(((e.clientX - box.left) / box.width) * 2 - 1);
    if (drag.current) apply(drag.current.open + (drag.current.x - e.clientX) / (drag.current.width * 0.55));
  };
  const up = () => {
    if (!drag.current) return;
    drag.current = null;
    apply(open > 0.45 ? 1 : 0);
  };
  return (
    <div className={styles.popup} style={{ '--open': open, '--tilt': tilt } as CSSProperties} data-dragging={drag.current ? '' : undefined}>
      <div className={styles.stageArea} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className={styles.book}>
          <div className={styles.inside}>
            <div className={styles.sky} />
            <p className={styles.insideText}>Mời bạn đến bữa tiệc của</p>
            <div className={`${styles.layer} ${styles.layerAge}`}><b>{config.age}</b></div>
            <img className={`${styles.layer} ${styles.layerBalloons}`} src={art('balloons')} alt="" draggable={false} />
            <img className={`${styles.layer} ${styles.layerBouquet}`} src={art('bouquet')} alt="" draggable={false} />
            <img className={`${styles.layer} ${styles.layerGift}`} src={art('giftButter')} alt="" draggable={false} />
            <img className={`${styles.layer} ${styles.layerBunny}`} src={art('bunny')} alt="" draggable={false} />
            <div className={`${styles.layer} ${styles.layerName}`}><strong>{config.name}</strong></div>
            <div className={styles.ground} />
          </div>
          <div className={styles.cover}>
            <div className={styles.coverFront}>
              <img src={art('star')} alt="" draggable={false} />
              <p>Có một bữa tiệc<br />đang gấp trong này</p>
              <span>Vuốt sang trái</span>
            </div>
            <div className={styles.coverBack} />
          </div>
        </div>
      </div>
      <input className={styles.slider} type="range" min={0} max={100} value={Math.round(open * 100)} onChange={(e) => apply(Number(e.target.value) / 100)} aria-label="Góc mở thiệp" />
    </div>
  );
}

export function Ticket({ config, onState }: FxProps) {
  const [pull, setPull] = useState(0);
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  const start = useRef<{ x: number; width: number } | null>(null);
  const bits = useRef<ParticleHandle>(null);
  const accept = () => {
    setAnswer('yes');
    setPull(1);
    onState?.('done');
    bits.current?.burst({ x: 0.7, y: 0.45, count: 70, colors: ['#e8482f', '#f6c453', '#2747c9', '#f7efe3'], speed: 420 });
  };
  const reset = () => {
    setAnswer(null);
    setPull(0);
    onState?.('start');
  };
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (answer) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, width: e.currentTarget.parentElement?.clientWidth ?? 320 };
    onState?.('active');
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (!start.current) return;
    const next = Math.max(0, Math.min(1, (e.clientX - start.current.x) / (start.current.width * 0.28)));
    setPull(next);
    if (next >= 1) {
      start.current = null;
      accept();
    }
  };
  const up = () => {
    if (!start.current) return;
    start.current = null;
    setPull(0);
    onState?.('start');
  };
  return (
    <div className={styles.ticketScene} data-answer={answer ?? undefined} style={{ '--pull': pull } as CSSProperties}>
      <p className={styles.ticketLead}>Vé vào cửa dành riêng cho bạn</p>
      <div className={styles.ticket}>
        <div className={styles.ticketBody}>
          <span>KetDuyen · Vé mời</span>
          <strong>{config.name}</strong>
          <em>{config.when}</em>
          {answer === 'yes' && <b className={styles.stamp}>Đã giữ chỗ</b>}
          {answer === 'no' && <b className={`${styles.stamp} ${styles.stampNo}`}>Hẹn dịp khác</b>}
        </div>
        <button type="button" className={styles.stub} aria-label="Kéo sang phải để xác nhận tham dự" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={(e) => e.detail === 0 && accept()} disabled={!!answer}>
          <span>{answer === 'yes' ? 'Đã xé vé' : answer === 'no' ? 'Còn giữ vé' : 'Kéo để đến'}</span>
          <i aria-hidden="true" />
        </button>
      </div>
      {answer ? (
        <button type="button" className={styles.textButton} onClick={reset}>Đổi câu trả lời</button>
      ) : (
        <div className={styles.replies}>
          {/* Kéo cuống vé không phải cách duy nhất: ai khó kéo vẫn trả lời được bằng một chạm */}
          <button type="button" className={styles.textButton} onClick={accept}>Mình sẽ đến</button>
          <button type="button" className={styles.textButton} onClick={() => { setAnswer('no'); onState?.('done'); }}>Tiếc quá, mình bận</button>
        </div>
      )}
      <Particles ref={bits} />
    </div>
  );
}
