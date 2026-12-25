'use client';
import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { art } from '../data';
import { useReducedMotion } from '../_ui/hooks';
import { type ParticleHandle, Particles } from './particles';
import type { FxProps } from './types';
import styles from './surprise.module.css';

const faces = ['front', 'back', 'left', 'right', 'top', 'bottom'] as const;
export function Gift({ config, onState }: FxProps) {
  const [taps, setTaps] = useState(0);
  const [yaw, setYaw] = useState(-28);
  const drag = useRef<{ x: number; yaw: number; moved: boolean } | null>(null);
  const bits = useRef<ParticleHandle>(null);
  const open = taps >= 3;
  const tap = () => {
    if (open) return;
    const next = taps + 1;
    setTaps(next);
    if (next < 3) {
      onState?.('active');
      bits.current?.burst({ x: 0.5, y: 0.52, count: 10, colors: ['#fff3d6', '#f6c453'], shape: 'star', speed: 240, size: 14, life: 1, gravity: 200 });
      return;
    }
    setYaw(-24);
    onState?.('done');
    bits.current?.burst({ x: 0.5, y: 0.5, count: 120, colors: ['#f6c453', '#fff3d6', '#c2415f', '#f4a9a0'], speed: 620, gravity: 520, angle: -Math.PI / 2, spread: 2.2, life: 2.8 });
  };
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, yaw, moved: false };
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    if (Math.abs(e.clientX - d.x) > 8) d.moved = true;
    if (d.moved) setYaw(d.yaw + (e.clientX - d.x) * 0.6);
  };
  const up = () => {
    if (drag.current && !drag.current.moved) tap();
    drag.current = null;
  };
  return (
    <div className={styles.gift} data-taps={taps} data-open={open || undefined}>
      <p className={styles.giftTo}>Gửi {config.name}</p>
      <div className={styles.rays} aria-hidden="true" />
      <button type="button" className={styles.boxButton} aria-label={open ? 'Hộp quà đã mở' : `Chạm để mở quà, còn ${3 - taps} lần`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)} onClick={(e) => e.detail === 0 && tap()}>
        <span className={styles.scene}>
          <span key={taps} className={styles.shake}>
            <span className={styles.cube} style={{ '--yaw': `${yaw}deg` } as CSSProperties}>
              {faces.map((f) => (
                <span key={f} className={`${styles.face} ${styles[f]}`} />
              ))}
              <span className={styles.lid}>
                {faces.slice(0, 5).map((f) => (
                  <span key={f} className={`${styles.lidFace} ${styles[`lid_${f}`]}`} />
                ))}
                <span className={styles.bow}>
                  <svg viewBox="0 0 120 70">
                    <path d="M60 52C38 10 6 6 10 30c3 18 28 24 50 22zM60 52C82 10 114 6 110 30c-3 18-28 24-50 22z" />
                    <path d="M58 52L34 68l12-1 3 3 12-17M62 52l24 16-12-1-3 3-12-17" />
                    <ellipse cx="60" cy="50" rx="10" ry="9" />
                  </svg>
                </span>
              </span>
            </span>
          </span>
        </span>
      </button>
      {open && (
        <>
          <img className={`${styles.floaty} ${styles.f1}`} src={art('star')} alt="" draggable={false} />
          <img className={`${styles.floaty} ${styles.f2}`} src={art('giftCoral')} alt="" draggable={false} />
          <img className={`${styles.floaty} ${styles.f3}`} src={art('bouquet')} alt="" draggable={false} />
          <div className={styles.prize}>
            <span>Bên trong có</span>
            <strong>{config.prize}</strong>
          </div>
        </>
      )}
      {open ? (
        <button type="button" className={styles.again} onClick={() => { setTaps(0); onState?.('start'); }}>Gói lại</button>
      ) : (
        <p className={styles.tapHint} aria-live="polite">{taps === 0 ? 'Vuốt để xoay, chạm để gõ' : taps === 1 ? 'Ruy băng lỏng rồi, gõ nữa' : 'Thêm một cái nữa thôi'}</p>
      )}
      <Particles ref={bits} />
    </div>
  );
}

// Vị trí tim nến đo trên ảnh cake.webp (phần trăm theo chiều ngang ảnh)
const wicks = [37.2, 43.6, 50, 56.3, 62.4];
export function Candles({ config, onState }: FxProps) {
  const [out, setOut] = useState<boolean[]>(() => wicks.map(() => false));
  const [wind, setWind] = useState(0);
  const [mic, setMic] = useState<'off' | 'asking' | 'on' | 'denied'>('off');
  const bits = useRef<ParticleHandle>(null);
  const host = useRef<HTMLDivElement>(null);
  const flames = useRef<(HTMLSpanElement | null)[]>([]);
  const gone = useRef(new Set<number>());
  const blowing = useRef<number>(0);
  const stopMic = useRef<() => void>(() => undefined);
  const reduced = useReducedMotion();
  const done = out.every(Boolean);
  const puff = useCallback(
    (i: number) => {
      if (gone.current.has(i)) return;
      gone.current.add(i);
      const box = host.current?.getBoundingClientRect();
      const flame = flames.current[i]?.getBoundingClientRect();
      if (box && flame) bits.current?.burst({ x: (flame.left + flame.width / 2 - box.left) / box.width, y: (flame.bottom - box.top) / box.height, count: 14, colors: ['#e9ded6'], shape: 'smoke', speed: 46, gravity: -60, size: 9, spread: 0.7, life: 1.8 });
      setOut((list) => list.map((v, n) => v || n === i));
      onState?.(gone.current.size === wicks.length ? 'done' : 'active');
    },
    [onState],
  );
  const puffNext = useCallback(() => {
    const i = wicks.findIndex((_, n) => !gone.current.has(n));
    if (i >= 0) puff(i);
  }, [puff]);
  const stopBlow = useCallback(() => {
    window.clearInterval(blowing.current);
    blowing.current = 0;
    setWind(0);
  }, []);
  const startBlow = () => {
    if (blowing.current) return;
    setWind(1);
    onState?.('active');
    blowing.current = window.setInterval(puffNext, 340);
  };
  useEffect(() => () => { window.clearInterval(blowing.current); stopMic.current(); }, []);
  useEffect(() => {
    if (!done) return;
    stopBlow();
    stopMic.current();
    setMic('off');
    const timer = window.setTimeout(() => bits.current?.burst({ x: 0.5, y: 0.3, count: 150, colors: ['#f6c453', '#ff7b8d', '#fff3d6', '#c2415f'], speed: 520, gravity: 380, life: 3 }), reduced ? 0 : 700);
    return () => window.clearTimeout(timer);
  }, [done, stopBlow, reduced]);
  const listen = async () => {
    setMic('asking');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: false, echoCancellation: false } });
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      context.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let frame = 0;
      let strong = 0;
      const loop = () => {
        analyser.getByteTimeDomainData(data);
        const level = Math.sqrt(data.reduce((s, v) => s + ((v - 128) / 128) ** 2, 0) / data.length);
        setWind(Math.min(1, level * 5));
        strong = level > 0.16 ? strong + 1 : 0;
        if (strong > 9) {
          puffNext();
          strong = 0;
        }
        frame = requestAnimationFrame(loop);
      };
      loop();
      stopMic.current = () => {
        cancelAnimationFrame(frame);
        stream.getTracks().forEach((t) => t.stop());
        void context.close().catch(() => undefined);
        stopMic.current = () => undefined;
        setWind(0);
      };
      setMic('on');
    } catch {
      setMic('denied');
    }
  };
  const swipe = (e: PointerEvent<HTMLDivElement>) => {
    flames.current.forEach((flame, i) => {
      if (!flame || gone.current.has(i)) return;
      const r = flame.getBoundingClientRect();
      if (Math.abs(e.clientX - (r.left + r.width / 2)) < r.width && Math.abs(e.clientY - (r.top + r.height / 2)) < r.height) puff(i);
    });
  };
  const relight = () => {
    gone.current.clear();
    setOut(wicks.map(() => false));
    bits.current?.clear();
    onState?.('start');
  };
  return (
    <div ref={host} className={styles.candles} data-done={done || undefined} style={{ '--wind': wind, '--lit': out.filter((v) => !v).length / wicks.length } as CSSProperties} onPointerMove={swipe}>
      <div className={styles.cakeFit}>
        <img src={art('cake')} alt={`Bánh sinh nhật của ${config.name}`} draggable={false} />
        {wicks.map((x, i) => (
          <span key={x} ref={(el) => { flames.current[i] = el; }} className={styles.flame} data-out={out[i] || undefined} style={{ left: `${x}%`, animationDelay: `${-i * 0.17}s` }} />
        ))}
      </div>
      <div className={styles.dim} aria-hidden="true" />
      <p className={styles.cakeTitle} aria-live="polite">{done ? config.wish : `${config.name}, ước đi rồi thổi`}</p>
      <div className={styles.controls}>
        {done ? (
          <button key="relight" type="button" className={styles.blow} onClick={relight}>Thắp lại nến</button>
        ) : (
          <>
            <button key="blow" type="button" className={styles.blow} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); startBlow(); }} onPointerUp={stopBlow} onPointerCancel={stopBlow} onClick={(e) => e.detail === 0 && puffNext()} onContextMenu={(e) => e.preventDefault()}>
              Giữ để thổi
            </button>
            <button type="button" className={styles.mic} onClick={() => (mic === 'on' ? (stopMic.current(), setMic('off')) : void listen())} disabled={mic === 'asking'}>
              {mic === 'on' ? 'Đang nghe, thổi đi' : mic === 'denied' ? 'Không mở được micro' : mic === 'asking' ? 'Đang xin quyền…' : 'Thổi bằng micro'}
            </button>
          </>
        )}
      </div>
      <Particles ref={bits} />
    </div>
  );
}

export function Scratch({ config, onState }: FxProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<[number, number] | null>(null);
  const count = useRef(0);
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(0);
  const bits = useRef<ParticleHandle>(null);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext('2d', { willReadFrequently: true });
    if (!el || !c) return;
    const paint = () => {
      el.width = el.clientWidth;
      el.height = el.clientHeight;
      const g = c.createLinearGradient(0, 0, el.width, el.height);
      ['#a87b2c', '#f2d27a', '#b98d38', '#fff0b5', '#a5782b'].forEach((color, i) => g.addColorStop(i / 4, color));
      c.fillStyle = g;
      c.fillRect(0, 0, el.width, el.height);
      for (let i = 0; i < el.width * el.height * 0.012; i++) {
        c.fillStyle = i % 2 ? 'rgba(255,250,220,.55)' : 'rgba(92,62,12,.35)';
        c.fillRect(Math.random() * el.width, Math.random() * el.height, 1.6, 1.6);
      }
      c.fillStyle = 'rgba(62,40,6,.75)';
      c.font = `600 ${Math.round(Math.min(24, el.width / 12))}px "Be Vietnam Pro", sans-serif`;
      c.textAlign = 'center';
      c.fillText('Cào tại đây', el.width / 2, el.height / 2 + 8);
    };
    paint();
    const sizer = new ResizeObserver(() => {
      if (el.width !== el.clientWidth || el.height !== el.clientHeight) paint();
    });
    sizer.observe(el);
    return () => sizer.disconnect();
  }, [round]);
  const reveal = () => {
    setDone(true);
    onState?.('done');
    bits.current?.burst({ x: 0.5, y: 0.5, count: 110, colors: ['#f2d27a', '#fff0b5', '#e8482f', '#f7efe3'], shape: 'star', speed: 480, size: 15, life: 2.2 });
  };
  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    const el = canvas.current;
    const c = el?.getContext('2d', { willReadFrequently: true });
    if (!el || !c || done || (e.type === 'pointermove' && !last.current)) return;
    const box = el.getBoundingClientRect();
    const p: [number, number] = [((e.clientX - box.left) / box.width) * el.width, ((e.clientY - box.top) / box.height) * el.height];
    const from = last.current ?? p;
    last.current = p;
    c.globalCompositeOperation = 'destination-out';
    c.lineCap = 'round';
    c.lineWidth = Math.max(34, el.width / 9);
    c.beginPath();
    c.moveTo(from[0], from[1]);
    c.lineTo(p[0] + 0.1, p[1]);
    c.stroke();
    const outer = host.current?.getBoundingClientRect();
    if (outer && ++count.current % 3 === 0) bits.current?.burst({ x: (e.clientX - outer.left) / outer.width, y: (e.clientY - outer.top) / outer.height, count: 3, colors: ['#d9ac4f', '#f2d27a'], shape: 'flake', speed: 130, gravity: 900, size: 6, life: 0.9 });
    if (count.current % 6 === 0) {
      const data = c.getImageData(0, 0, el.width, el.height).data;
      let clear = 0;
      let all = 0;
      for (let i = 3; i < data.length; i += 4 * 97) {
        all++;
        if (data[i] < 40) clear++;
      }
      if (clear / all > 0.5) reveal();
    }
  };
  return (
    <div ref={host} className={styles.scratch}>
      <p className={styles.scratchTitle}>{config.title}</p>
      <div className={styles.voucher}>
        <span>Dành riêng cho bạn</span>
        <strong>{config.secret}</strong>
        <canvas
          key={round}
          ref={canvas}
          className={styles.foil}
          data-done={done || undefined}
          aria-hidden="true"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = null; scratch(e); onState?.('active'); }}
          onPointerMove={scratch}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
      </div>
      <button type="button" className={styles.scratchButton} onClick={() => { if (done) { setDone(false); setRound((r) => r + 1); count.current = 0; onState?.('start'); } else reveal(); }}>
        {done ? 'Phủ nhũ lại' : 'Mở giúp mình'}
      </button>
      <Particles ref={bits} />
    </div>
  );
}
