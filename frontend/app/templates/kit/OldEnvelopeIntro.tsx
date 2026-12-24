'use client';
import { type CSSProperties, type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { type TemplateData, photoOf } from './Fill';

// Phong bì kiểu cũ của ZenLove (`animated-envelope-component`). Số đo, màu, thời gian lấy từ mã gốc đã thu thập.
export type OldEnvelope = {
  // Không có `modal`: phong bì nằm sẵn trong mẫu (bản chuyển đổi đang ở trạng thái đã mở) → đóng lại, chạm để mở.
  modal?: { color: string; side: string; bottom: string; veil: number; hint: string; size: string; font?: [string, string]; letter?: string };
};

const LOCK = 1600; // bản gốc khoá chạm trong 1,6 giây
const EASE = 'cubic-bezier(.25,.46,.45,.94)';
// Keyframes cho lớp phủ.
const keyframes = () => `@keyframes oev-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
@keyframes oev-shadowScale{0%,100%{transform:translateX(-50%) scaleX(1)}50%{transform:translateX(-50%) scaleX(.85)}}
@keyframes oev-heart{0%{transform:translateY(0) rotate(-45deg) scale(.3);opacity:1}100%{transform:translateY(-150px) rotate(-45deg) scale(1.3);opacity:.5}}
@keyframes oev-heartFloat{0%{top:0;opacity:1}50%{opacity:.8}80%{opacity:.3}100%{top:-600px;opacity:0;visibility:hidden}}
@keyframes oev-sideSway{0%{margin-left:0}50%{margin-left:25px}100%{margin-left:50px}}
@keyframes oev-heartScale{0%{transform:scale(0);opacity:0}50%{transform:scale(1.2);opacity:.8}100%{transform:scale(1);opacity:1}}`;

// Mẫu chuyển đổi đã có CSS trạng thái mở và các keyframes; chỉ thiếu trạng thái đóng.
const INLINE = `.oev-armed .close .flap{transform:rotateX(0deg);transition:transform .8s ${EASE} .8s,z-index .8s;z-index:5}
.oev-armed .close .letter{transform:translateY(0);transition:transform .6s ${EASE} .2s,z-index .2s;z-index:1}
.oev-armed .close .invitation-hearts{opacity:0;animation:none;transform:scale(0)}
.oev-still *{transition:none!important}`;

const hearts = ['one', 'two', 'three', 'four', 'five'];
const inv = (suffix = '') => hearts.map((n) => `.oev-invitation-${n}${suffix}`).join(',');
// Cả ba mẫu có lớp phủ đều dùng phong bì 234×156.
const MODAL = `.oev-veil{position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;line-height:1.5;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);transition:opacity .5s ease-in-out}
.oev-column{display:flex;flex-direction:column;align-items:center;gap:20px}
.oev-hint{margin-bottom:20px;color:rgb(51,51,51);text-align:center;animation:oev-fadeIn .5s ease-in-out}
.oev-box{position:relative;width:234px;height:156px;cursor:pointer}
.oev-shadow{position:absolute;width:234px;height:156px;top:0;pointer-events:none;z-index:0}
.oev-shadow::after{content:"";position:absolute;width:234px;height:25px;border-radius:50%;background:rgba(0,0,0,.2);top:207.48px;left:50%;transform:translateX(-50%);animation:oev-shadowScale 3s ease-in-out infinite;filter:blur(4px);box-shadow:rgba(0,0,0,.2) 0 0 20px}
.oev-envelope{position:absolute;width:234px;height:156px;top:0;border-radius:0 0 6px 6px;background-color:var(--oev-color);box-shadow:rgba(0,0,0,.2) 0 4px 20px;transition:transform .3s ${EASE};animation:oev-float 3s ease-in-out infinite;z-index:1}
.oev-front{position:absolute;width:0;height:0;z-index:3}
.oev-flap{border-width:84.24px 117px 78px;border-style:solid;border-color:var(--oev-color) transparent transparent;transform-origin:center top}
.close .oev-flap{transform:rotateX(0deg);transition:transform .8s ${EASE} .8s,z-index .8s;z-index:5}
.open .oev-flap{transform:rotateX(180deg);transition:transform 1.2s ${EASE},z-index 1.2s;z-index:1}
.oev-pocket{border-width:78px 117px;border-style:solid;border-color:transparent var(--oev-side) var(--oev-bottom);border-radius:0 0 6px 6px}
.oev-seal{position:absolute;top:62.4px;left:50%;transform:translateX(-50%);width:30.42px;height:30.42px;background:url(/templates/assets/7c8d5e686c4447aa5a09.webp) center/contain no-repeat;z-index:10}
.oev-letter{position:relative;background:#fff;width:90%;margin:0 auto;height:90%;top:5%;border-radius:6px;box-shadow:rgba(0,0,0,.12) 0 2px 26px;transition:box-shadow .3s;overflow:hidden}
.oev-letter::after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,0) 25%,rgba(255,227,239,.2) 75%,rgba(215,227,239,.3) 100%);pointer-events:none}
.close .oev-letter{transform:translateY(0);transition:transform .6s ${EASE} .2s,z-index .2s;z-index:1}
.open .oev-letter{box-shadow:0 4px 30px rgba(0,0,0,.2);transform:translateY(-74.1px);transition:transform 1s ${EASE} .5s,z-index .5s;z-index:2}
.oev-letter img{display:block;width:100%;height:100%;object-fit:cover;border-radius:6px}
.oev-words{position:absolute;left:10%;width:80%;height:14%;background:#eeeff0}
.oev-words.line1{top:15%;width:20%;height:7%}.oev-words.line2{top:30%}.oev-words.line3{top:50%}.oev-words.line4{top:70%}
.oev-hearts,.oev-invitation-hearts{position:absolute;top:85.8px;left:0;right:0;z-index:2}
.oev-heart{position:absolute;bottom:0;right:10%}
.oev-heart::before,.oev-heart::after{position:absolute;content:"";left:25.038px;top:0;width:25.038px;height:40.014px;background:#d00000;border-radius:25.038px 25.038px 0 0;transform:rotate(-45deg);transform-origin:0 100%}
.oev-heart::after{left:0;transform:rotate(45deg);transform-origin:100% 100%}
.oev-heart.a1{left:20%;transform:scale(.6)}.oev-heart.a2{left:55%}.oev-heart.a3{left:10%;transform:scale(.8)}
.open .oev-heart{animation-fill-mode:forwards}
.open .oev-heart.a1{animation:oev-heartFloat 4s ${EASE} 1,oev-sideSway 2s ease-in-out 4 alternate,oev-heartScale .5s cubic-bezier(.68,-.55,.265,1.55) 1;animation-fill-mode:forwards;animation-delay:1.2s}
.open .oev-heart.a2{animation:oev-heartFloat 5s ${EASE} 1,oev-sideSway 4s ease-in-out 2 alternate,oev-heartScale .5s cubic-bezier(.68,-.55,.265,1.55) 1;animation-fill-mode:forwards;animation-delay:1.4s}
.open .oev-heart.a3{animation:oev-heartFloat 7s ${EASE} 1,oev-sideSway 2s ease-in-out 6 alternate,oev-heartScale .5s cubic-bezier(.68,-.55,.265,1.55) 1;animation-fill-mode:forwards;animation-delay:1.6s}
.oev-invitation-one{left:10px;animation:oev-heart 1s ease-out infinite}
.oev-invitation-two{left:30px;animation:oev-heart 2s ease-out infinite}
.oev-invitation-three{left:50px;animation:oev-heart 1.5s ease-out infinite}
.oev-invitation-four{left:70px;animation:oev-heart 2.3s ease-out infinite}
.oev-invitation-five{left:90px;animation:oev-heart 1.7s ease-out infinite}
${inv()}{display:inline-block;width:10px;height:10px;margin:0 10px;position:relative;top:50px;background:red;transform:rotate(-45deg)}
${inv('::before')},${inv('::after')}{content:"";position:absolute;width:10px;height:10px;border-radius:50%;background:red}
${inv('::before')}{top:-5px;left:0}
${inv('::after')}{left:5px;top:0}
.close .oev-invitation-hearts{opacity:0;animation:none;transform:scale(0)}
@keyframes oev-fadeIn{from{opacity:0}to{opacity:1}}
${keyframes()}`;

function Inline({ doc }: { doc: Document }) {
  useLayoutEffect(() => {
    const host = doc.querySelector<HTMLElement>('.animated-envelope-component');
    const box = host?.querySelector<HTMLElement>('.envelope-container');
    if (!host || !box) return;
    const set = (open: boolean) => {
      box.classList.toggle('open', open);
      box.classList.toggle('close', !open);
    };
    // Đóng ngay, không cho chạy chuyển tiếp "đang đóng" lúc tải trang.
    host.classList.add('oev-armed', 'oev-still');
    set(false);
    void box.offsetWidth;
    host.classList.remove('oev-still');
    host.setAttribute('role', 'button');
    host.setAttribute('aria-label', 'Mở phong bì');
    host.tabIndex = 0;
    let timer = 0;
    const tap = (e: Event) => {
      e.stopPropagation();
      if (timer) return;
      set(!box.classList.contains('open'));
      timer = window.setTimeout(() => (timer = 0), LOCK);
    };
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      tap(e);
    };
    host.addEventListener('click', tap);
    host.addEventListener('keydown', key);
    return () => {
      window.clearTimeout(timer);
      host.removeEventListener('click', tap);
      host.removeEventListener('keydown', key);
      host.classList.remove('oev-armed');
      for (const name of ['role', 'aria-label', 'tabindex']) host.removeAttribute(name);
      set(true);
    };
  }, [doc]);
  return <style>{INLINE}</style>;
}

function Modal({ modal, data, doc }: { modal: NonNullable<OldEnvelope['modal']>; data: TemplateData | null; doc: Document }) {
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const locked = useRef(false);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<'shown' | 'fading' | 'done'>('shown');
  const done = phase === 'done';
  const letter = modal.letter && (data ? data.cover || photoOf(data, 0) : modal.letter);

  useEffect(() => {
    if (done) return;
    const behind = Array.from(doc.body.children).filter((el) => el !== root.current && el.tagName !== 'STYLE' && !el.hasAttribute('inert'));
    behind.forEach((el) => el.setAttribute('inert', ''));
    doc.documentElement.classList.add('vowsIntroLock');
    return () => {
      behind.forEach((el) => el.removeAttribute('inert'));
      doc.documentElement.classList.remove('vowsIntroLock');
    };
  }, [doc, done]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  // Cùng hệ số co giãn với mẫu thiệp phía sau (Canvas.tsx). Bản gốc chỉ phóng phong bì và cỡ chữ, khoảng cách giữ nguyên.
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    const win = doc.defaultView;
    if (!win) return;
    const fit = () => setZoom(Math.min(win.innerWidth, 430) / 390);
    fit();
    win.addEventListener('resize', fit);
    return () => win.removeEventListener('resize', fit);
  }, [doc]);

  if (done) return null;
  const tap = () => {
    if (locked.current) return;
    locked.current = true;
    setOpen(!open);
    timers.current.push(window.setTimeout(() => (locked.current = false), LOCK));
    if (!open) timers.current.push(window.setTimeout(() => setPhase('fading'), 3000), window.setTimeout(() => setPhase('done'), 3500));
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    tap();
  };
  const colors = { '--oev-color': modal.color, '--oev-side': modal.side, '--oev-bottom': modal.bottom } as CSSProperties;
  return (
    <div ref={root} className="oev-veil" style={{ ...colors, backgroundColor: `rgba(255, 255, 255, ${modal.veil})`, opacity: phase === 'fading' ? 0 : 1 }}>
      <style>{MODAL + (modal.font ? `@font-face{font-family:${modal.font[0]};src:url("${modal.font[1]}") format("woff2");font-display:swap}` : '')}</style>
      <div className="oev-column">
        {!open && (
          <div className="oev-hint" style={{ fontSize: parseFloat(modal.size) * zoom, fontFamily: modal.font?.[0] ?? 'Arial' }}>
            {modal.hint}
          </div>
        )}
        <div className="oev-box" style={{ zoom }} role="button" tabIndex={0} aria-label={modal.hint} onClick={tap} onKeyDown={key}>
          <div className="oev-shadow" />
          <div className={`oev-envelope ${open ? 'open' : 'close'}`}>
            <div className="oev-front oev-flap" />
            <div className="oev-front oev-pocket" />
            <div className="oev-seal" />
            <div className="oev-letter">{letter ? <img src={letter} alt="" /> : [1, 2, 3, 4].map((n) => <div key={n} className={`oev-words line${n}`} />)}</div>
            <div className="oev-hearts" aria-hidden>
              {[1, 2, 3].map((n) => (
                <div key={n} className={`oev-heart a${n}`} />
              ))}
            </div>
            <div className="oev-invitation-hearts" aria-hidden>
              {hearts.map((n) => (
                <div key={n} className={`oev-invitation-${n}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OldEnvelopeIntro({ envelope, data, doc }: { envelope: OldEnvelope; data: TemplateData | null; doc: Document }) {
  return envelope.modal ? <Modal modal={envelope.modal} data={data} doc={doc} /> : <Inline doc={doc} />;
}
