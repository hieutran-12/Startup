'use client';
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
export type Door = { color: string; texture: 'light-linen' | 'dark-linen' | 'dots'; seal: 'seal-05' | 'seal-07' | 'seal-08' | 'seal-10' | 'seal-12' | 'seal-20' | 'seal-29'; duration: number };
const asset = (name: string) => `/templates/assets/opening/door/${name}`;
const css = `@font-face{font-family:'VIP Brisca';src:url('${asset('vip-brisca.woff2')}') format('woff2');font-display:swap}
.door-opening-root{position:fixed;inset:0;z-index:999999;overflow:hidden}
.door-opening-root .door{position:absolute;top:0;width:50%;height:100%;transition:transform var(--door-duration) ease-in-out;will-change:transform;backface-visibility:hidden;transform:translateZ(0)}
.door-opening-root .door-left{left:0;width:calc(50% + 1px);box-shadow:10px 0 30px rgba(0,0,0,.25)}
.door-opening-root .door-right{right:0;border-left:1px solid rgba(0,0,0,.08);box-shadow:-10px 0 30px rgba(0,0,0,.25)}
.door-opening-root .wax-seal{position:absolute;left:0;top:50%;width:var(--seal-w);transform:translate(-50%,-50%);pointer-events:none;user-select:none;z-index:10;transition:transform var(--door-duration) ease-in-out}
.door-opening-root.open .door-left{transform:translateX(calc(-100% - var(--seal-half)))}
.door-opening-root.open .door-right{transform:translateX(calc(100% + var(--seal-half)))}
.door-opening-root.open .wax-seal{transform:translate(-50%,-50%) scale(.95)}
.door-opening-root .door-open-btn{position:absolute;left:50%;bottom:calc(40px + env(safe-area-inset-bottom,0px));z-index:20;transform:translateX(-50%);border:0;border-radius:999px;padding:11px 30px;font-family:'VIP Brisca';font-size:15px;font-weight:600;letter-spacing:.04em;line-height:1.2;background:#f0d497;color:#2a3a29;cursor:pointer;transition:opacity .4s ease,filter .2s ease;-webkit-tap-highlight-color:transparent}
.door-opening-root .door-open-btn:disabled{cursor:default}
.door-opening-root .door-open-btn:hover:not(:disabled){filter:brightness(1.06)}
.door-opening-root.open .door-open-btn{opacity:0;pointer-events:none}`;
export function DoorIntro({ door, doc }: { door: Door; doc: Document }) {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle');
  const finish = useCallback(() => setPhase('done'), []);
  const done = phase === 'done';
  useEffect(() => {
    if (done) return;
    const behind = Array.from(doc.body.children).filter((el) => el !== root.current && !el.hasAttribute('inert'));
    behind.forEach((el) => el.setAttribute('inert', ''));
    doc.documentElement.classList.add('vowsIntroLock');
    return () => {
      behind.forEach((el) => el.removeAttribute('inert'));
      doc.documentElement.classList.remove('vowsIntroLock');
    };
  }, [doc, done]);
  useEffect(() => {
    if (phase !== 'opening') return;
    const timer = window.setTimeout(finish, door.duration + 400);
    return () => window.clearTimeout(timer);
  }, [phase, door.duration, finish]);
  if (done) return null;
  const panel: CSSProperties = { backgroundColor: door.color, backgroundImage: `url("${asset(`${door.texture}.png`)}")`, backgroundRepeat: 'repeat' };
  return (
    <div ref={root} className={`door-opening-root ${phase === 'opening' ? 'open' : ''}`} style={{ '--seal-w': '110px', '--seal-half': '55px', '--door-duration': `${door.duration}ms` } as CSSProperties}>
      <style>{css}</style>
      <div className="door door-left" style={panel} />
      <div
        className="door door-right"
        style={panel}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && e.propertyName === 'transform') finish();
        }}
      >
        <img src={asset(`${door.seal}.png`)} alt="" draggable={false} className="wax-seal" />
      </div>
      <button type="button" className="door-open-btn" onClick={() => setPhase('opening')} disabled={phase !== 'idle'}>
        Mở thiệp
      </button>
    </div>
  );
}
