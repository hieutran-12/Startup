'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { type ScreenProps, useTimers } from '../journey/hooks';
import { CodeGate, Coins, Envelope, Goat, Reveal, Scene, Shower, type ShowerPlan, art, useShake } from './parts';
import { buzz, ringBell, ringCoin, ringPrize } from './sound';
import { Typed, useBeats } from '../party/kit';
import { Burst } from '../journey/Burst';
import { formatMoney } from './reward';
import { useLuck } from './luck';
const winOf = (node: Element) => node.ownerDocument.defaultView as Window & typeof globalThis;
export function Opening({ w, still, next }: ScreenProps) {
  const { state } = useLuck();
  const [open, setOpen] = useState(false);
  const later = useTimers();
  const start = (node: Element) => {
    if (open || w.edit) return;
    setOpen(true);
    ringPrize(winOf(node));
    buzz(winOf(node), 30);
    later(next, still ? 0 : 1650);
  };
  return (
    <Scene name="opening" w={w} data-open={open || undefined}>
      <header className="lg-head1">
        <p className="lg-year pt-up">{w.say('T1')}</p>
        <h1 className="lg-gold">
          <Reveal w={w} name="Greeting" from={0.15} />
        </h1>
        <p className="lg-sub pt-up" style={{ '--d': '.5s' } as CSSProperties}>
          {w.say('T2')}
        </p>
      </header>
      <button type="button" className="lg-stage pt-pop" style={{ '--d': '.35s' } as CSSProperties} aria-label="Mở phong bao" onClick={(e) => start(e.currentTarget)}>
        <Envelope open={open}>
          <span className="lg-slipBlank" />
        </Envelope>
      </button>
      {state?.name && <p className="lg-forYou pt-in">Lì xì dành riêng cho {state.name}</p>}
      <button type="button" className="jn-button lg-button pt-up" style={{ '--d': '.6s' } as CSSProperties} disabled={open} onClick={(e) => start(e.currentTarget)}>
        {w.say('T3')}
      </button>
      {open && !still && <Shower burst={{ coin: 26, peach: 12, apricot: 10 }} origin={[0.5, 0.42]} />}
    </Scene>
  );
}
export function Mascot({ w, still, next }: ScreenProps) {
  const [pokes, setPokes] = useState(0);
  const hello = w.t('T4');
  const beat = useBeats([1200, 1200 + hello.length * 38 + 700], !w.edit, still);
  const said = w.edit || beat >= 2;
  const poke = (node: Element) => {
    if (w.edit) return;
    setPokes((n) => n + 1);
    ringBell(winOf(node));
    buzz(winOf(node), 18);
  };
  return (
    <Scene name="mascot" w={w}>
      <div className="lg-bubble pt-pop" style={{ '--d': '1s' } as CSSProperties}>
        <p>{w.edit ? w.say('T4') : beat >= 1 && <Typed text={hello} still={still} />}</p>
        <p className="lg-ask">{w.edit ? w.say('T5') : said && <Typed text={w.t('T5')} still={still} delay={100} />}</p>
      </div>
      <button type="button" className="lg-goatStage" aria-label="Chạm vào linh vật dê Đinh Mùi" onClick={(e) => poke(e.currentTarget)}>
        <Coins />
        <Goat poked={pokes} />
      </button>
      <p className="lg-hint">{w.say('T6')}</p>
      <button type="button" className="jn-button lg-button lg-late" data-on={said || undefined} onClick={next}>
        {w.say('T7')}
      </button>
      {!still && !w.edit && <Shower burst={{ coin: 14, apricot: 8 }} origin={[0.5, 0.62]} power={0.8} />}
      {pokes > 0 && !still && <Shower key={pokes} burst={{ coin: 9 }} origin={[0.5, 0.58]} power={0.75} />}
    </Scene>
  );
}
export function Letter({ w, still, next }: ScreenProps) {
  const { d } = w;
  const [skipped, setSkipped] = useState(false);
  const text = d.message.trim();
  // Thư dài vẫn gõ xong trong khoảng mười giây
  const speed = Math.max(7, Math.min(36, 9500 / Math.max(1, text.length)));
  const quick = still || skipped || w.edit;
  const beat = useBeats([1500, 1500 + text.length * speed + 500, 1500 + text.length * speed + 1500], true, quick);
  const shots = d.shots.filter((shot) => shot.src).slice(0, 4);
  return (
    <Scene name="letter" w={w}>
      <h2 className="lg-title">
        <Reveal w={w} name="T8" />
      </h2>
      <article className="lg-paper" onClick={() => setSkipped(true)}>
        <div className="lg-paperIn">
          <img src={art('peach')} alt="" className="lg-sprig" draggable={false} />
          <p className="lg-to">
            {w.say('T9')} {w.fill('card:recipient', d.recipient, 'Người Nhận', 'missing')},
          </p>
          <div className="lg-text pt-wrap">{w.edit ? w.fill('card:message', d.message, 'Chạm Để Viết Lời Chúc', 'missing') : beat >= 1 && <Typed key={String(quick)} text={text} still={quick} speed={speed} />}</div>
          {(shots.length > 0 || w.edit) && (
            <div className="lg-shots" data-edit={w.edit ? 'media' : undefined} data-empty={w.edit && !shots.length ? '' : undefined}>
              {shots.length ? shots.map((shot) => <img key={shot.ID || shot.src} src={shot.src} alt={shot.caption || 'Ảnh sum vầy'} />) : 'Thêm ảnh sum vầy (không bắt buộc)'}
            </div>
          )}
          <footer className="lg-sign" data-on={beat >= 2 || undefined}>
            <span>
              <small>{w.say('T10')}</small>
              <b>{w.fill('card:sender', d.sender, 'Người Gửi', 'missing')}</b>
            </span>
            <img src={art('seal')} alt="Dấu sáp đỏ chữ Lộc" className="lg-seal" draggable={false} />
          </footer>
        </div>
      </article>
      <div className="lg-after" data-on={beat >= 3 || undefined}>
        <p className="lg-lead">{w.say('T11')}</p>
        <button type="button" className="jn-button lg-button" onClick={next}>
          {w.say('T12')}
        </button>
      </div>
    </Scene>
  );
}
export function Remind({ w, still, next }: ScreenProps) {
  const { state, checking } = useLuck();
  const [pokes, setPokes] = useState(0);
  const poke = (node: Element) => {
    if (w.edit) return;
    setPokes((n) => n + 1);
    ringCoin(winOf(node));
    buzz(winOf(node), 18);
  };
  return (
    <Scene name="remind" w={w}>
      <h2 className="lg-title">
        <Reveal w={w} name="T13" />
      </h2>
      <button type="button" className="lg-goatStage" aria-label="Chạm vào chú dê đang trao lì xì" onClick={(e) => poke(e.currentTarget)}>
        <span className="lg-halo" />
        <Coins />
        <Goat pose="give" poked={pokes} />
      </button>
      <div className="lg-remindText pt-up" style={{ '--d': '.7s' } as CSSProperties}>
        {state?.name && <p className="lg-forYou">Lì xì dành riêng cho {state.name}</p>}
        <p className="lg-lead">{w.say('T14')}</p>
      </div>
      {state ? (
        <button type="button" className="jn-button lg-button pt-up" style={{ '--d': '1s' } as CSSProperties} onClick={next}>
          {state.amount !== null && !w.edit ? 'Xem lì xì của bạn' : w.say('T15')}
        </button>
      ) : checking ? (
        <p className="lg-note">Đang tìm phần lì xì của bạn...</p>
      ) : (
        <CodeGate />
      )}
      {pokes > 0 && !still && <Shower key={pokes} burst={{ coin: 9 }} origin={[0.5, 0.5]} power={0.75} />}
    </Scene>
  );
}
type Prize = { wish: string; shower: ShowerPlan; fireworks?: number; rays?: boolean };
// Mỗi mệnh giá một kiểu ăn mừng, càng lớn càng rộn ràng
const prizes: Record<number, Prize> = {
  10_000: { wish: 'Lộc nhỏ mở hàng', shower: { burst: { coin: 16, peach: 26, apricot: 14 } } },
  20_000: { wish: 'Tài lộc song hành', shower: { burst: { coin: 40, apricot: 16 }, rain: { apricot: 16 } } },
  50_000: { wish: 'Vàng về đầy nhà', shower: { burst: { coin: 34, ingot: 16 }, rain: { ingot: 10, coin: 16 }, seconds: 3 } },
  100_000: { wish: 'Phát tài phát lộc', shower: { burst: { coin: 46, ingot: 14, bag: 8 }, rain: { coin: 26 }, seconds: 3.5 }, fireworks: 4, rays: true },
  200_000: { wish: 'Đại cát đại lợi', shower: { burst: { coin: 60, ingot: 18, bag: 12 }, rain: { coin: 60, ingot: 24, bag: 14 }, seconds: 6, power: 1.2 }, fireworks: 9, rays: true },
};
function useCountUp(target: number, still: boolean) {
  const [value, setValue] = useState(still ? target : 0);
  useEffect(() => {
    if (still) return setValue(target);
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const part = Math.min(1, (now - start) / 1300);
      setValue(Math.round((target * (1 - (1 - part) ** 3)) / 1000) * 1000);
      if (part < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, still]);
  return value;
}
function Amount({ value, still }: { value: number; still: boolean }) {
  const shown = useCountUp(value, still);
  return (
    <b className="lg-amount" aria-label={formatMoney(value)}>
      {formatMoney(shown)}
    </b>
  );
}
const joltsNeeded = 3;
export function Shake({ w, still, next }: ScreenProps) {
  const luck = useLuck();
  const { state } = luck;
  const known = state?.amount ?? null;
  const [phase, setPhase] = useState<'idle' | 'shaking'>('idle');
  // Khách mở lại thiệp thì chỉ xem lại kết quả, không bắn pháo thêm lần nữa
  const [fresh, setFresh] = useState(false);
  const [energy, setEnergy] = useState(0);
  const jolts = useRef(0);
  const busy = useRef(false);
  const later = useTimers();
  const ready = !!state && known === null && !state.soldOut && phase === 'idle';
  const open = async () => {
    const win = anchor.current && winOf(anchor.current);
    if (!ready || busy.current || !win) return;
    busy.current = true;
    setPhase('shaking');
    setEnergy(1);
    ringBell(win);
    buzz(win, [60, 40, 60, 40, 90, 40, 120]);
    const [result] = await Promise.all([luck.draw(), new Promise((resolve) => setTimeout(resolve, still ? 0 : 1300))]);
    busy.current = false;
    setEnergy(0);
    setPhase('idle');
    if (!result || result.amount === null) return;
    setFresh(true);
    ringPrize(win);
    buzz(win, result.amount >= 100_000 ? [80, 50, 80, 50, 200] : 120);
  };
  const jolt = () => {
    if (!ready || busy.current) return;
    jolts.current += 1;
    setEnergy(jolts.current / joltsNeeded);
    if (anchor.current) buzz(winOf(anchor.current), 25);
    if (jolts.current >= joltsNeeded) {
      jolts.current = 0;
      void open();
      return;
    }
    const seen = jolts.current;
    later(() => {
      if (jolts.current !== seen) return;
      jolts.current = 0;
      setEnergy(0);
    }, 1200);
  };
  const { anchor, access, allow } = useShake(ready, jolt);
  const prize = known !== null ? prizes[known] : null;
  const opened = phase === 'idle' && known !== null;
  return (
    <Scene name="shake" w={w} data-prize={opened ? known : undefined}>
      <div ref={anchor} hidden />
      <h2 key={String(opened)} className="lg-title pt-up">{opened && prize ? prize.wish : <Reveal w={w} name="T16" />}</h2>
      {state?.soldOut ? (
        <div className="lg-panel pt-pop">
          <Goat />
          <p className="lg-panelTitle">{w.say('T19')}</p>
          <p className="lg-note">{w.say('T20')}</p>
        </div>
      ) : (
        <button type="button" className="lg-stage lg-shakeStage" disabled={!ready} aria-label="Mở phong bao lì xì" onClick={() => void open()}>
          {opened && prize?.rays && <span className="lg-rays" />}
          <Envelope open={opened} shaking={phase === 'shaking'} energy={energy}>
            {opened && (
              <span className="lg-money">
                <small>{w.d.sender}</small>
                <Amount value={known} still={still || !fresh} />
                <small>Lì xì Đinh Mùi 2027</small>
              </span>
            )}
          </Envelope>
          {opened && (
            <span className="lg-cheer">
              <Goat happy />
            </span>
          )}
        </button>
      )}
      {w.edit && (
        <div className="lg-panel">
          <p className="lg-note">{w.say('T17')}</p>
          <p className="lg-note">{w.say('T18')}</p>
          <p className="lg-panelTitle">{w.say('T19')}</p>
          <p className="lg-note">{w.say('T20')}</p>
        </div>
      )}
      {!w.edit && (ready || phase === 'shaking') && (
        <div className="lg-foot">
          <p className="lg-lead">{w.say('T17')}</p>
          {luck.error && (
            <p className="lg-error" role="alert">
              {luck.error}
            </p>
          )}
          {access === 'ask' && ready && (
            <button type="button" className="lg-skip" onClick={() => void allow()}>
              Bật cảm biến để lắc điện thoại
            </button>
          )}
          <button type="button" className="jn-button lg-button" data-busy={phase === 'shaking' || undefined} disabled={phase === 'shaking'} onClick={() => void open()}>
            {phase === 'shaking' ? 'Đang lắc lộc...' : 'Mở phong bao'}
          </button>
        </div>
      )}
      {!w.edit && (opened || state?.soldOut) && (
        <div className="lg-foot pt-up" style={{ '--d': fresh ? '1.6s' : '0s' } as CSSProperties} aria-live="polite">
          {opened && (
            <p className="lg-lead">
              Bạn nhận được <b>{formatMoney(known)}</b>
              {w.d.sender && ` từ ${w.d.sender}`}
            </p>
          )}
          {opened && <p className="lg-note">{luck.demo ? 'Đây là bản xem thử, số tiền chỉ để minh họa.' : w.say('T18')}</p>}
          <button
            type="button"
            className="jn-button jn-ghost lg-again"
            onClick={() => {
              luck.restart();
              next();
            }}
          >
            Xem lại thiệp
          </button>
        </div>
      )}
      {opened && fresh && prize && !still && (
        <>
          <Shower {...prize.shower} origin={[0.5, 0.36]} />
          {prize.fireworks && <Burst kind="fireworks" waves={prize.fireworks} />}
        </>
      )}
    </Scene>
  );
}
