'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Bear, EditList, Pic, Reveal, Scene, Shower, delay, listOf, winOf } from './parts';
import { buzz, chimeSound, clawSound, popSound, stampSound } from './sound';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { linesOf } from '../party/kit';
const questionKeys = ['T22', 'T23', 'T24', 'T25', 'T26'];
// Kim đo lúc lên lúc xuống cho hồi hộp rồi mới vọt tới kết quả
const wobble = [18, 46, 31, 72, 54, 88, 9];
export function LoveTest({ w, still, next }: ScreenProps) {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [percent, setPercent] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const later = useTimers();
  const quiz = questionKeys.map((key) => {
    const [ask = '', ...answers] = linesOf(w.t(key));
    return { ask, answers };
  }).filter(({ ask, answers }) => ask && answers.length);
  const waits = listOf(w, 'T27');
  const notes = listOf(w, 'T29');
  const total = picks.reduce((sum, pick) => sum + pick, 0);
  const result = 100 - (total % 4);
  const measure = (win: Window) => {
    wobble.forEach((value, i) => later(() => setPercent(value), still ? 0 : 250 + i * 520));
    later(() => {
      setPercent(null);
      setDone(true);
      chimeSound(win);
      buzz(win, [30, 40, 60]);
    }, still ? 50 : 250 + wobble.length * 520 + 350);
  };
  const pick = (node: Element, answer: number) => {
    if (w.edit || picks.length > at) return;
    popSound(winOf(node));
    setPicks((all) => [...all, answer]);
    later(() => {
      if (at + 1 < quiz.length) return setAt(at + 1);
      setAt(quiz.length);
      measure(winOf(node));
    }, still ? 0 : 380);
  };
  const current = quiz[at];
  if (w.edit) {
    return (
      <Scene name="test">
        <h2 className="cl-title cl-big">{w.say('T20')}</h2>
        <p className="cl-lead">{w.say('T21')}</p>
        <div className="cl-panel">
          {questionKeys.map((key) => (
            <EditList key={key} w={w} name={key} />
          ))}
          <EditList w={w} name="T27" />
          <p className="cl-sub">{w.say('T28')}</p>
          <EditList w={w} name="T29" />
        </div>
        <button type="button" className="jn-button cl-button">
          {w.say('T30')}
        </button>
      </Scene>
    );
  }
  return (
    <Scene name="test" data-done={done || undefined}>
      <header className="cl-hello">
        <h2 className="cl-title cl-big">
          <Reveal w={w} name="T20" from={0.1} />
        </h2>
        <p className="cl-lead pt-up" style={delay(0.4)}>
          {w.t('T21')}
        </p>
      </header>
      {current && (
        <div key={at} className="cl-panel cl-quiz pt-pop">
          <p className="cl-pips" role="img" aria-label={`Câu ${at + 1} trên ${quiz.length}`}>
            {quiz.map((_, i) => (
              <Pic key={i} name={i <= at ? 'heartRed' : 'heartBlush'} />
            ))}
          </p>
          <h3 className="cl-sub">{current.ask}</h3>
          {current.answers.map((answer, i) => (
            <button key={i} type="button" className="cl-answer" data-on={picks[at] === i || undefined} onClick={(e) => pick(e.currentTarget, i)}>
              {answer}
            </button>
          ))}
        </div>
      )}
      {!current && !done && (
        <div className="cl-panel cl-gauge pt-pop" role="status">
          <span className="cl-beat" style={{ '--p': `${percent ?? 0}%` } as CSSProperties}>
            <Pic name="heartBlush" />
            <span>
              <Pic name="heartRed" />
            </span>
            <b>{percent ?? 0}%</b>
          </span>
          <p className="cl-sub">{waits.length > 0 && waits[Math.min(waits.length - 1, Math.floor(((percent === null ? 0 : wobble.indexOf(percent)) / wobble.length) * waits.length))]}</p>
        </div>
      )}
      {done && (
        <>
          <div className="cl-panel cl-result pt-pop" role="status">
            <b className="cl-percent">
              {result}
              <small>%</small>
            </b>
            <h3 className="cl-sub">{w.t('T28')}</h3>
            <Bear pose="hug" />
            <p className="cl-note">{notes.length > 0 && notes[total % notes.length]}</p>
          </div>
          <button type="button" className="jn-button cl-button pt-up" style={delay(0.6)} onClick={next}>
            {w.t('T30')}
          </button>
          {!still && <Shower burst={{ heartRed: 18, heartPink: 18, heartGold: 8, paper: 70 }} origin={[0.5, 0.42]} power={1.1} />}
        </>
      )}
    </Scene>
  );
}
const presents = ['gift', 'bouquet', 'chocolate', 'letter', 'balloon', 'arrow'];
const capsules = ['capsuleRed', 'capsulePink', 'capsuleGold'];
const grabTimes = { move: 900, drop: 900, lift: 900, back: 700, fall: 650 };
type Claw = 'idle' | 'move' | 'drop' | 'lift' | 'back' | 'fall' | 'open';
export function Vending({ w, still, next }: ScreenProps) {
  const [claw, setClaw] = useState<Claw>('idle');
  const [got, setGot] = useState(0);
  const [aim, setAim] = useState(0);
  const later = useTimers();
  const gifts = listOf(w, 'T34');
  const order = useRef<number[]>([]);
  const ready = claw === 'idle';
  const showing = claw === 'open';
  const gift = showing ? order.current[(got - 1) % gifts.length] : 0;
  const grab = (node: Element) => {
    if (w.edit || !ready || !gifts.length) return;
    const win = winOf(node);
    if (order.current.length !== gifts.length) order.current = gifts.map((_, i) => i).sort(() => Math.random() - 0.5);
    clawSound(win);
    buzz(win, 20);
    setAim([-19, 6, 19, -8][got % 4]);
    let clock = 0;
    const steps: [Claw, number][] = [['move', grabTimes.move], ['drop', grabTimes.drop], ['lift', grabTimes.lift], ['back', grabTimes.back], ['fall', grabTimes.fall]];
    for (const [step, time] of steps) {
      later(() => setClaw(step), still ? 0 : clock);
      clock += time;
    }
    later(() => stampSound(win), still ? 0 : clock - 180);
    later(() => {
      setGot((n) => n + 1);
      setClaw('open');
      chimeSound(win);
    }, still ? 50 : clock + 150);
  };
  return (
    <Scene name="vending" data-claw={claw}>
      <header className="cl-hello">
        <h2 className="cl-title cl-big">
          <Reveal w={w} name="T31" from={0.1} />
        </h2>
        <p className="cl-lead pt-up" style={delay(0.35)}>
          {w.say('T32')}
        </p>
      </header>
      <button type="button" className="cl-machine pt-pop" style={{ ...delay(0.25), '--aim': `${aim}%` } as CSSProperties} aria-label="Máy gắp quà" onClick={(e) => grab(e.currentTarget)}>
        <Pic name="machineRoom" className="cl-layer" />
        <span className="cl-window">
          <span className="cl-claw">
            <Pic name="machineClaw" />
            <Pic name={capsules[got % 3]} className="cl-held" />
          </span>
        </span>
        <Pic name="machineShell" className="cl-layer" />
        <span className="cl-slot">
          <Pic name={capsules[got % 3]} />
        </span>
        <span className="cl-shade" />
      </button>
      <EditList w={w} name="T34" />
      <div className="cl-foot">
        <button type="button" className="jn-button cl-button" disabled={!ready} data-busy={!ready || undefined} onClick={(e) => grab(e.currentTarget)}>
          {w.say('T33')}
        </button>
        {w.edit && <p className="cl-sub">{w.say('T35')}</p>}
        <button type="button" className="cl-link" data-off={(!got && !w.edit) || undefined} onClick={next}>
          {w.say('T36')}
        </button>
      </div>
      {showing && (
        <div className="cl-veil pt-in">
          <div className="cl-panel cl-prize pt-pop" role="dialog" aria-modal="true" aria-label={w.t('T35')}>
            <span className="cl-rays" />
            <Pic name={presents[gift % presents.length]} className="cl-present" />
            <p className="cl-note">{w.t('T35')}</p>
            <h3 className="cl-sub">{gifts[gift]}</h3>
            <button type="button" className="jn-button cl-button" autoFocus onClick={next}>
              {w.t('T36')}
            </button>
            {got < gifts.length && (
              <button type="button" className="cl-link" onClick={() => setClaw('idle')}>
                Gắp thêm món nữa
              </button>
            )}
          </div>
          {!still && <Shower key={got} burst={{ heartRed: 14, heartPink: 14, heartGold: 8, paper: 60 }} origin={[0.5, 0.45]} />}
        </div>
      )}
    </Scene>
  );
}
const heartKinds = ['heartRed', 'heartPink', 'heartBlush'];
type Flyer = { x: number; y: number; vx: number; vy: number; size: number; phase: number };
export function CatchHeart({ w, still, next }: ScreenProps) {
  const notes = listOf(w, 'T39');
  const field = useRef<HTMLDivElement>(null);
  const [caught, setCaught] = useState<number[]>([]);
  const [special, setSpecial] = useState(false);
  const later = useTimers();
  const count = Math.max(1, Math.min(8, notes.length));
  const last = caught[caught.length - 1];
  const all = !w.edit && caught.length >= count;
  useEffect(() => {
    const box = field.current;
    if (!box || w.edit) return;
    const win = winOf(box);
    const nodes = Array.from(box.children).filter((node): node is HTMLElement => node instanceof win.HTMLElement);
    const flyers: Flyer[] = nodes.map((node, i) => {
      const angle = (i / nodes.length) * Math.PI * 2;
      return { x: 0.5 + Math.cos(angle) * 0.32, y: 0.5 + Math.sin(angle) * 0.34, vx: Math.cos(angle * 2.3 + 1) * 34, vy: Math.sin(angle * 1.7 + 2) * 34, size: node.offsetWidth, phase: i * 1.3 };
    });
    let frame = 0;
    let before = 0;
    const move = (now: number) => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      const dt = before ? Math.min(0.05, (now - before) / 1000) : 0;
      before = now;
      flyers.forEach((flyer, i) => {
        const max = { x: 1 - flyer.size / width, y: 1 - flyer.size / height };
        flyer.x += (flyer.vx * dt) / width;
        flyer.y += (flyer.vy * dt) / height;
        if (flyer.x < 0 || flyer.x > max.x) flyer.vx = Math.abs(flyer.vx) * (flyer.x < 0 ? 1 : -1);
        if (flyer.y < 0 || flyer.y > max.y) flyer.vy = Math.abs(flyer.vy) * (flyer.y < 0 ? 1 : -1);
        flyer.x = Math.max(0, Math.min(max.x, flyer.x));
        flyer.y = Math.max(0, Math.min(max.y, flyer.y));
        nodes[i].style.transform = `translate3d(${(flyer.x * width).toFixed(1)}px,${(flyer.y * height + Math.sin(now / 700 + flyer.phase) * 5).toFixed(1)}px,0) rotate(${(Math.sin(now / 900 + flyer.phase) * 9).toFixed(1)}deg)`;
      });
      if (!still) frame = win.requestAnimationFrame(move);
    };
    frame = win.requestAnimationFrame(move);
    return () => win.cancelAnimationFrame(frame);
  }, [still, w.edit, count]);
  const take = (node: Element, i: number) => {
    if (w.edit || caught.includes(i)) return;
    popSound(winOf(node));
    buzz(winOf(node), 18);
    setCaught((all) => [...all, i]);
  };
  const reveal = (node: Element) => {
    if (special) return;
    setSpecial(true);
    chimeSound(winOf(node));
    later(next, still ? 1200 : 2300);
  };
  return (
    <Scene name="catch" data-all={all || undefined}>
      <header className="cl-hello">
        <h2 className="cl-title cl-big">
          <Reveal w={w} name="T37" from={0.1} />
        </h2>
        <p className="cl-lead pt-up" style={delay(0.35)}>
          {w.say('T38')}
        </p>
      </header>
      <div className="cl-found" aria-live="polite">
        {w.edit ? <EditList w={w} name="T39" /> : last !== undefined && !special && <p key={last}>{notes[last]}</p>}
        {(special || w.edit) && <p>{w.say('T40')}</p>}
      </div>
      <div ref={field} className="cl-field">
        {!w.edit &&
          Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" className="cl-flyer" data-caught={caught.includes(i) || undefined} disabled={caught.includes(i)} aria-label={`Trái tim ${i + 1}`} style={{ '--s': `${[92, 78, 84, 72, 88, 76, 82, 74][i % 8]}px` } as CSSProperties} onClick={(e) => take(e.currentTarget, i)}>
              <Pic name={heartKinds[i % 3]} />
            </button>
          ))}
      </div>
      {all && (
        <button type="button" className="cl-golden pt-pop" data-open={special || undefined} aria-label="Trái tim đặc biệt" onClick={(e) => reveal(e.currentTarget)}>
          <span className="cl-rays" />
          <Pic name="heartGold" />
        </button>
      )}
      <p className="cl-count" aria-hidden="true">
        {w.edit ? '' : `${caught.length}/${count}`}
      </p>
      {special && !still && <Shower burst={{ heartGold: 26, heartRed: 12, paper: 50 }} origin={[0.5, 0.6]} power={1.1} />}
    </Scene>
  );
}
