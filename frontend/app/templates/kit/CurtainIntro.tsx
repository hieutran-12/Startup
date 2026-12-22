'use client';
import { type CSSProperties, useEffect, useState } from 'react';

export type Curtain = { color: 'pink' | 'red2' | 'yellow' | 'blue'; duration: number };

// Ảnh rèm lấy từ bản gốc, chưa xác minh được quyền dùng. Xem ZENLOVE_CURTAIN_REPORT.md.
const asset = (name: string) => `/templates/assets/opening/curtain/${name}.webp`;
// CSS theo bản gốc: rèm tự mở, không chặn thao tác với thiệp.
const css = `.card-opening-root{position:fixed;inset:0;z-index:999999;pointer-events:none}
.card-opening-root .card-opening-container{position:fixed;inset:0;overflow:hidden}
.card-opening-root .panel{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform var(--a) ease-in-out}
.card-opening-root .panel.left{z-index:2}
.card-opening-root .panel.right{z-index:1}
.card-opening-root .open .left{transform:translateX(-100%)}
.card-opening-root .open .right{transform:translateX(100%)}`;

export function CurtainIntro({ curtain }: { curtain: Curtain }) {
  const [phase, setPhase] = useState<'closed' | 'open' | 'done'>('closed');
  useEffect(() => {
    const open = window.setTimeout(() => setPhase('open'), 300);
    const done = window.setTimeout(() => setPhase('done'), curtain.duration);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(done);
    };
  }, [curtain.duration]);
  if (phase === 'done') return null;
  const panel = (side: 'left' | 'right') => (
    <div className={`panel ${side}`} style={{ backgroundImage: `url(${asset(`${curtain.color}-${side}`)})`, '--a': `${curtain.duration}ms` } as CSSProperties} />
  );
  return (
    <div className="card-opening-root" aria-hidden>
      <style>{css}</style>
      <div className={`card-opening-container ${phase === 'open' ? 'open' : ''}`}>
        {panel('left')}
        {panel('right')}
      </div>
    </div>
  );
}
