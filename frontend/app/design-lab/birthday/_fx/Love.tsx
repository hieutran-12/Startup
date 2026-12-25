'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { art } from '../data';
import { useReducedMotion } from '../_ui/hooks';
import { type ParticleHandle, Particles } from './particles';
import type { FxProps } from './types';
import styles from './love.module.css';

const hearts = ['#ff5c7a', '#ff9db0', '#d81e4a', '#fff1f4'];
const pleas = ['Chắc chưa đó?', 'Nghĩ lại đi mà', 'Nút này hơi ngại', 'Bắt được đâu', 'Thỏ sắp khóc rồi', 'Thôi, chọn “Có” nha'];
export function LoveMe({ config, onState }: FxProps) {
  const [tries, setTries] = useState(0);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const [yes, setYes] = useState(false);
  const bits = useRef<ParticleHandle>(null);
  const flee = () => {
    if (yes || tries >= pleas.length) return;
    const next = tries + 1;
    setTries(next);
    onState?.('active');
    const x = next % 2 ? 58 + Math.random() * 28 : 14 + Math.random() * 28;
    const y = next % 3 === 0 ? 92 : next % 3 === 1 ? 61 : 84;
    setSpot({ x, y });
  };
  const agree = () => {
    setYes(true);
    onState?.('done');
    bits.current?.burst({ x: 0.5, y: 0.62, count: 140, colors: hearts, shape: 'heart', speed: 560, gravity: 480, size: 18, life: 2.6 });
  };
  const gaveUp = tries >= pleas.length;
  return (
    <div className={styles.loveMe} data-yes={yes || undefined}>
      <img className={styles.mascot} src={art('bunny')} alt="" style={{ '--tries': tries } as CSSProperties} draggable={false} />
      <p className={styles.question}>{yes ? config.answer : config.question}</p>
      <p className={styles.plea} aria-live="polite">{yes ? '' : tries ? pleas[tries - 1] : 'Trả lời thật lòng nha'}</p>
      {yes ? (
        <button type="button" className={styles.again} onClick={() => { setYes(false); setTries(0); setSpot(null); onState?.('start'); }}>Hỏi lại lần nữa</button>
      ) : (
        <div className={styles.answers}>
          <button type="button" className={styles.yes} style={{ scale: 1 + Math.min(tries, 6) * 0.11 }} onClick={agree}>Có</button>
          {!gaveUp && (
            <button type="button" className={styles.no} data-loose={spot ? '' : undefined} style={spot ? { left: `${spot.x}%`, top: `${spot.y}%`, rotate: `${tries % 2 ? 9 : -9}deg` } : undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && flee()} onClick={flee}>
              Không
            </button>
          )}
        </div>
      )}
      <Particles ref={bits} />
    </div>
  );
}

export function HeartBurst({ config, onState }: FxProps) {
  const [charge, setCharge] = useState(0);
  const [pops, setPops] = useState(0);
  const bits = useRef<ParticleHandle>(null);
  const holding = useRef(false);
  const value = useRef(0);
  const frame = useRef(0);
  const reduced = useReducedMotion();
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const grow = (last: number) => (now: number) => {
    if (!holding.current) return;
    value.current = Math.min(1, value.current + (now - last) / 1100);
    setCharge(value.current);
    frame.current = requestAnimationFrame(grow(now));
  };
  const start = () => {
    if (holding.current || pops >= 3) return;
    holding.current = true;
    onState?.('active');
    frame.current = requestAnimationFrame(grow(performance.now()));
  };
  const release = () => {
    if (!holding.current) return;
    holding.current = false;
    cancelAnimationFrame(frame.current);
    const power = Math.max(0.25, value.current);
    value.current = 0;
    setCharge(0);
    const next = pops + 1;
    setPops(next);
    bits.current?.burst({ x: 0.5, y: 0.42, count: Math.round(70 + power * 180), colors: hearts, shape: 'heart', speed: 240 + power * 520, gravity: 260, size: 10 + power * 14, life: 2.4 });
    if (next === 3) {
      onState?.('done');
      // Tim bay theo đường viền trái tim lớn
      const points = Array.from({ length: 60 }, (_, i): [number, number] => {
        const t = (i / 60) * Math.PI * 2;
        return [Math.pow(Math.sin(t), 3), -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16];
      });
      window.setTimeout(() => bits.current?.burst({ x: 0.5, y: 0.4, count: 120, colors: ['#fff1f4', '#ff9db0'], shape: 'heart', speed: 420, gravity: 30, size: 13, life: 3.6, points }), reduced ? 0 : 450);
    }
  };
  return (
    <div className={styles.burst} data-done={pops >= 3 || undefined}>
      <p className={styles.counter}>{pops >= 3 ? 'Tim nổ tung rồi' : `Còn ${3 - pops} lần bơm`}</p>
      <button type="button" className={styles.pump} style={{ '--charge': charge } as CSSProperties} data-charging={charge > 0 || undefined} aria-label="Giữ để bơm tim, thả để nổ" disabled={pops >= 3} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start(); }} onPointerUp={release} onPointerCancel={release} onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } }} onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && release()} onContextMenu={(e) => e.preventDefault()}>
        <img src={art('heartBalloon')} alt="" draggable={false} />
      </button>
      <p className={styles.instruction}>{pops >= 3 ? config.message : charge > 0 ? 'Thả tay để nổ' : 'Nhấn giữ quả tim'}</p>
      {pops >= 3 && <button type="button" className={styles.again} onClick={() => { setPops(0); onState?.('start'); }}>Bơm lại</button>}
      <Particles ref={bits} />
    </div>
  );
}

const wrap = (text: string, size: number) => {
  const lines: string[] = [];
  let line = '';
  for (const word of text.trim().split(/\s+/)) {
    if (line && `${line} ${word}`.length > size) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  return line ? [...lines, line] : lines;
};
export function Letter({ config, onState }: FxProps) {
  const [phase, setPhase] = useState<'sealed' | 'writing' | 'signed'>('sealed');
  const reduced = useReducedMotion();
  const lines = [`${config.to} ơi,`, ...wrap(config.message, 24)];
  const perLine = 1.05;
  const total = lines.length * perLine;
  useEffect(() => {
    if (phase !== 'writing') return;
    const timer = window.setTimeout(() => { setPhase('signed'); onState?.('done'); }, reduced ? 0 : (total + 0.8) * 1000);
    return () => window.clearTimeout(timer);
  }, [phase, total, reduced, onState]);
  return (
    <div className={styles.letter} data-phase={phase}>
      <div className={styles.paperFit}>
        <img className={styles.paper} src={art('letter')} alt="" draggable={false} />
        {phase !== 'sealed' && (
          <div className={styles.writing} style={{ '--count': lines.length } as CSSProperties} onClick={() => { if (phase === 'writing') { setPhase('signed'); onState?.('done'); } }}>
            {lines.map((line, i) => (
              <p key={i} style={{ animationDelay: `${0.5 + i * perLine}s`, animationDuration: `${perLine}s` }}>{line}</p>
            ))}
            <p className={styles.sign} style={{ animationDelay: `${0.5 + total}s`, animationDuration: '.7s' }}>{config.from}</p>
          </div>
        )}
      </div>
      <button type="button" className={styles.cover} onClick={() => { setPhase('writing'); onState?.('active'); }} disabled={phase !== 'sealed'} tabIndex={phase === 'sealed' ? 0 : -1}>
        <span className={styles.coverFlap} aria-hidden="true" />
        <span className={styles.coverTo}>Gửi {config.to}</span>
        <span className={styles.coverHint}>Chạm để mở thư</span>
      </button>
      {phase === 'signed' && <button type="button" className={styles.reread} onClick={() => { setPhase('sealed'); onState?.('start'); }}>Đọc lại từ đầu</button>}
    </div>
  );
}
