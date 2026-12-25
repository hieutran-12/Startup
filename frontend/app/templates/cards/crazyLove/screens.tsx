'use client';
import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Bear, EditList, Pic, type Pose, Reveal, Scene, Shower, delay, listOf, winOf } from './parts';
import { buzz, chimeSound, dodgeSound, popSound, stampSound } from './sound';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { Typed } from '../party/kit';
// Màn 1: phong thư bốn lớp, nắp lật 3D rồi lá thư trồi lên phủ kín màn hình
export function Opening({ w, still, next }: ScreenProps) {
  const [step, setStep] = useState(0);
  const later = useTimers();
  const start = (node: Element) => {
    if (step || w.edit) return;
    const win = winOf(node);
    setStep(1);
    popSound(win);
    buzz(win, 25);
    later(() => {
      setStep(2);
      chimeSound(win);
    }, still ? 0 : 750);
    later(() => setStep(3), still ? 2600 : 2500 + w.t('T3').length * 38);
    later(next, still ? 2700 : 3050 + w.t('T3').length * 38);
  };
  return (
    <Scene name="opening" data-step={step}>
      <header className="cl-hello">
        <h1 className="cl-title cl-big">
          <Reveal w={w} name="Greeting" from={0.1} />
        </h1>
        <p className="cl-lead pt-up" style={delay(0.55)}>
          {w.say('T1')}
        </p>
      </header>
      <button type="button" className="cl-stage pt-pop" style={delay(0.3)} aria-label="Mở phong thư" onClick={(e) => start(e.currentTarget)}>
        <span className="cl-env">
          <span className="cl-env3d">
            <Pic name="back" className="cl-layer" />
            <span className="cl-slip">
              <Pic name="heartRed" />
            </span>
            <Pic name="front" className="cl-layer cl-front" />
            <span className="cl-layer cl-flap">
              <Pic name="flap" className="cl-layer cl-flapOut" />
              <Pic name="flapInside" className="cl-layer cl-flapIn" />
            </span>
          </span>
          <span className="cl-shade" />
        </span>
      </button>
      <div className="cl-under">
        <p className="cl-hint pt-up" style={delay(0.8)}>
          {w.say('T2')}
        </p>
        <p className="cl-secret" aria-live="polite">
          {w.edit ? w.say('T3') : step >= 2 && <Typed text={w.t('T3')} still={still} delay={450} />}
        </p>
      </div>
      {step >= 2 && !still && <Shower burst={{ heartRed: 14, heartPink: 14, heartBlush: 10, heartGold: 5 }} origin={[0.5, 0.5]} power={1.15} />}
    </Scene>
  );
}
type Spot = { x: number; y: number };
type Box = { left: number; top: number; right: number; bottom: number };
const rest = 420;
const margin = 14;
const grow = (tries: number) => 1 + Math.min(tries, 8) * 0.085;
const hits = (a: Box, b: Box, gap: number) => a.left < b.right + gap && a.right > b.left - gap && a.top < b.bottom + gap && a.bottom > b.top - gap;
// Màn 2: nút KHÔNG né bằng transform nên không đẩy bố cục, luôn nằm trong màn hình và có nhịp nghỉ giữa hai lần né
export function Question({ w, still, next }: ScreenProps) {
  const yes = useRef<HTMLButtonElement>(null);
  const no = useRef<HTMLButtonElement>(null);
  const home = useRef<HTMLSpanElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const spot = useRef<Spot | null>(null);
  const dodgedAt = useRef(0);
  const [tries, setTries] = useState(0);
  const [done, setDone] = useState(false);
  const later = useTimers();
  const begs = listOf(w, 'T10');
  const doubts = listOf(w, 'T9');
  const doubt = tries >= 4 && doubts.length ? doubts[(tries - 4) % doubts.length] : null;
  const place = useCallback((to: Spot | null) => {
    spot.current = to;
    const button = no.current;
    const base = home.current?.getBoundingClientRect();
    if (!button || !base) return;
    button.style.translate = to ? `${Math.round(to.x - base.left)}px ${Math.round(to.y - base.top)}px` : '';
  }, []);
  // Tìm chỗ trống xa con trỏ nhất, không đè lên câu hỏi, nút ĐỒNG Ý và nút nhạc
  const seek = useCallback((tries: number, pointer: Spot): Spot | null => {
    if (!no.current || !yes.current) return null;
    const win = winOf(no.current);
    const size = { w: no.current.offsetWidth, h: no.current.offsetHeight };
    const max = { x: win.innerWidth - size.w - margin, y: win.innerHeight - size.h - margin };
    const middle = yes.current.getBoundingClientRect();
    const reach = { w: (yes.current.offsetWidth * grow(tries)) / 2, h: (yes.current.offsetHeight * grow(tries)) / 2 };
    const center = { x: (middle.left + middle.right) / 2, y: (middle.top + middle.bottom) / 2 };
    const blocks: Box[] = [{ left: center.x - reach.w, right: center.x + reach.w, top: center.y - reach.h, bottom: center.y + reach.h }, { left: win.innerWidth - 78, right: win.innerWidth, top: win.innerHeight - 78, bottom: win.innerHeight }];
    if (words.current) blocks.push(words.current.getBoundingClientRect());
    const free = ({ x, y }: Spot) => !blocks.some((block) => hits({ left: x, top: y, right: x + size.w, bottom: y + size.h }, block, 10));
    const corner = { x: margin, y: max.y };
    if (tries === 2 && free(corner) && Math.hypot(corner.x + size.w / 2 - pointer.x, corner.y + size.h / 2 - pointer.y) > 90) return corner;
    let best: Spot | null = null;
    let score = -1;
    for (let i = 0; i < 90 && score < 210; i++) {
      const to = { x: margin + Math.random() * Math.max(0, max.x - margin), y: margin + Math.random() * Math.max(0, max.y - margin) };
      if (!free(to)) continue;
      const away = Math.hypot(to.x + size.w / 2 - pointer.x, to.y + size.h / 2 - pointer.y);
      if (away > score) {
        best = to;
        score = away;
      }
    }
    return best;
  }, []);
  useEffect(() => {
    const win = no.current && winOf(no.current);
    if (!win) return;
    const settle = () => {
      if (!spot.current || !no.current) return;
      const box = { x: win.innerWidth - no.current.offsetWidth - margin, y: win.innerHeight - no.current.offsetHeight - margin };
      place({ x: Math.max(margin, Math.min(spot.current.x, box.x)), y: Math.max(margin, Math.min(spot.current.y, box.y)) });
    };
    settle();
    win.addEventListener('resize', settle);
    win.addEventListener('scroll', settle, { passive: true });
    return () => {
      win.removeEventListener('resize', settle);
      win.removeEventListener('scroll', settle);
    };
  }, [place, tries]);
  const dodge = (pointer: Spot | null) => {
    const now = Date.now();
    const box = no.current?.getBoundingClientRect();
    if (w.edit || done || !box || now - dodgedAt.current < rest) return;
    dodgedAt.current = now;
    const count = tries + 1;
    const to = seek(count, pointer ?? { x: (box.left + box.right) / 2, y: (box.top + box.bottom) / 2 });
    if (to) place(to);
    if (no.current) dodgeSound(winOf(no.current));
    setTries(count);
  };
  const near = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !no.current) return;
    const box = no.current.getBoundingClientRect();
    if (Math.hypot(Math.max(box.left - e.clientX, 0, e.clientX - box.right), Math.max(box.top - e.clientY, 0, e.clientY - box.bottom)) < 18) dodge({ x: e.clientX, y: e.clientY });
  };
  const accept = (node: Element) => {
    if (w.edit || done) return;
    setDone(true);
    chimeSound(winOf(node));
    buzz(winOf(node), [40, 60, 90]);
    later(next, still ? 1800 : 4300);
  };
  const pose: Pose = done ? 'cheer' : tries >= 3 ? 'plead' : 'rose';
  const beg = tries > 0 && begs.length ? begs[Math.min(tries, begs.length) - 1] : null;
  return (
    <Scene name="ask" data-done={done || undefined} data-tries={tries}>
      {done && !still && <Shower burst={{ heartRed: 14, heartPink: 14, paper: 80, petal: 16 }} rain={{ heartRed: 22, heartPink: 22, heartBlush: 14, heartGold: 9, paper: 80, petal: 14 }} seconds={2.8} origin={[0.5, 0.6]} power={1.2} up />}
      <div className="cl-cast" onPointerMove={near}>
        <p className="cl-bubble" data-on={(!!beg && !done) || w.edit || undefined} aria-live="polite">
          {w.edit ? w.say('T10') : !done && beg && <span key={tries}>{beg}</span>}
        </p>
        <Bear pose={pose} />
      </div>
      {done ? (
        <h2 className="cl-title cl-big cl-yay" role="status">
          <Reveal w={w} name="T12" from={0.2} />
        </h2>
      ) : (
        <div className="cl-askBox" onPointerMove={near}>
          <div ref={words} className="cl-question">
            <p className="cl-name pt-up" style={delay(0.2)}>
              {w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')} {w.say('T4')}
            </p>
            <h2 className="cl-title pt-up" style={delay(0.4)}>
              {w.say('T5')} <em>{w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}</em> {w.say('T6')}
            </h2>
          </div>
          <div className="cl-arena pt-in" style={delay(0.8)}>
            <button ref={yes} type="button" className="jn-button cl-button cl-yes" style={{ '--grow': grow(tries) } as CSSProperties} onClick={(e) => accept(e.currentTarget)}>
              {w.say('T7')}
            </button>
            <span ref={home} className="cl-home">
              <button
                ref={no}
                type="button"
                className="jn-button cl-no"
                data-small={(tries >= 3 && tries < 4) || tries > 6 || undefined}
                onPointerDown={(e) => {
                  e.preventDefault();
                  dodge({ x: e.clientX, y: e.clientY });
                }}
                onClick={(e) => {
                  if (e.detail === 0) dodge(null);
                }}
              >
                {w.edit ? w.say('T8') : (doubt ?? w.t('T8'))}
              </button>
            </span>
            <p className="cl-note" data-off={tries > 0 || undefined}>
              {w.say('T11')}
            </p>
            <EditList w={w} name="T9" />
          </div>
        </div>
      )}
      {w.edit && <h2 className="cl-title">{w.say('T12')}</h2>}
    </Scene>
  );
}
const signTime = 1500;
// Màn 3: ký bằng bút máy, rồi con dấu trái tim rơi xuống
export function Contract({ w, still, next }: ScreenProps) {
  const [stage, setStage] = useState<'idle' | 'signing' | 'stamping' | 'signed'>('idle');
  const [reading, setReading] = useState(-1);
  const rows = useRef<HTMLOListElement>(null);
  const timers = useRef<number[]>([]);
  const later = useTimers();
  const articles = listOf(w, 'T15');
  const signed = stage === 'signed' || w.edit;
  useEffect(() => () => timers.current.forEach((ID) => window.clearTimeout(ID)), []);
  const stopReading = () => {
    timers.current.forEach((ID) => window.clearTimeout(ID));
    timers.current = [];
    setReading(-1);
  };
  const reread = () => {
    stopReading();
    timers.current = [...articles.map((_, i) => window.setTimeout(() => {
      setReading(i);
      rows.current?.children[i]?.scrollIntoView({ block: 'nearest', behavior: still ? 'instant' : 'smooth' });
    }, i * 1100)), window.setTimeout(() => setReading(-1), articles.length * 1100 + 300)];
  };
  const sign = (node: Element) => {
    if (stage !== 'idle' || w.edit) return;
    const win = winOf(node);
    stopReading();
    setStage('signing');
    node.closest('.cl-contract')?.querySelector('.cl-signs')?.scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' });
    later(() => setStage('stamping'), still ? 0 : signTime);
    later(() => {
      stampSound(win);
      buzz(win, 60);
    }, still ? 0 : signTime + 430);
    later(() => {
      setStage('signed');
      chimeSound(win);
    }, still ? 50 : signTime + 1050);
  };
  return (
    <Scene name="contract" data-stage={w.edit ? 'signed' : stage} data-reading={reading >= 0 || undefined}>
      <article className="cl-paper cl-deal pt-up">
        <Bear pose={signed && !w.edit ? 'cheer' : 'rose'} className="cl-peek" />
        <div className="cl-sheet">
          <h2 className="cl-title">{w.say('T13')}</h2>
          <p className="cl-note">{w.say('T14')}</p>
          {w.edit ? (
            <EditList w={w} name="T15" />
          ) : (
            <ol ref={rows} className="cl-articles">
              {articles.map((line, i) => (
                <li key={i} data-on={reading === i || undefined}>
                  <b>Điều {i + 1}</b>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="cl-signs">
            <p>
              <small>Bên A</small>
              <span className="cl-sign">{w.fill('card:sender', w.d.sender, 'Người Gửi', 'missing')}</span>
            </p>
            <p>
              <small>Bên B</small>
              <span className="cl-sign cl-signB">{w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}</span>
            </p>
            <Pic name="pen" className="cl-pen" />
            <Pic name="stamp" className="cl-stampTool" />
            <span className="cl-mark" role={signed ? 'status' : undefined} aria-hidden={!signed || undefined}>
              <svg viewBox="0 0 120 112" aria-hidden="true">
                <path d="M60 104C28 82 8 62 8 38 8 20 21 8 36 8c10 0 19 5 24 14C65 13 74 8 84 8c15 0 28 12 28 30 0 24-20 44-52 66z" />
                <path d="M60 92C34 74 18 57 18 39c0-12 8-21 19-21 9 0 18 6 23 17 5-11 14-17 23-17 11 0 19 9 19 21 0 18-16 35-42 53z" />
              </svg>
              <b>{w.say('T18')}</b>
            </span>
          </div>
        </div>
      </article>
      <div className="cl-foot">
        {(stage !== 'signed' || w.edit) && (
          <button type="button" className="jn-button cl-button" disabled={stage !== 'idle'} data-busy={stage !== 'idle' || undefined} onClick={(e) => sign(e.currentTarget)}>
            {w.say('T16')}
          </button>
        )}
        {(stage === 'idle' || w.edit) && (
          <button type="button" className="cl-link" onClick={reread}>
            {w.say('T17')}
          </button>
        )}
        {signed && (
          <button type="button" className="jn-button cl-button pt-pop" onClick={next}>
            {w.say('T19')}
          </button>
        )}
      </div>
      {stage === 'signed' && !still && <Shower burst={{ heartRed: 14, heartPink: 14, paper: 60, petal: 14 }} origin={[0.62, 0.6]} />}
    </Scene>
  );
}
