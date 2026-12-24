'use client';
import { type CSSProperties, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import type { ScreenProps } from './hooks';
import { Print } from './Print';
type Props = Omit<ScreenProps, 'still'> & { title: string; empty: string; onward: string; fallback: ReactNode; children?: ReactNode };
export function Album({ w, next, title, empty, onward, fallback, children }: Props) {
  const { shots } = w.d;
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const from = useRef<number | null>(null);
  const swiped = useRef(false);
  const count = shots.length;
  const at = Math.min(current, Math.max(0, count - 1));
  const shot = shots[at];
  const move = (step: number) => setCurrent((at + step + count) % count);
  const release = (e: PointerEvent) => {
    if (from.current === null) return;
    const dx = e.clientX - from.current;
    from.current = null;
    swiped.current = Math.abs(dx) > 36;
    if (swiped.current && count > 1) move(dx < 0 ? 1 : -1);
  };
  const enlarge = (i: number) => {
    if (swiped.current) return void (swiped.current = false);
    if (i !== at) return setCurrent(i);
    if (shot?.src) dialog.current?.showModal();
  };
  // Khoảng cách ngắn nhất theo vòng để ảnh cuối nối liền ảnh đầu
  const offset = (i: number) => {
    const raw = i - at;
    return raw > count / 2 ? raw - count : raw < -count / 2 ? raw + count : raw;
  };
  return (
    <div className="jn-body jn-album">
      {children}
      <h2 className="jn-title jn-small">{w.t(title)}</h2>
      <div
        className="jn-stack"
        onPointerDown={(e) => {
          from.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={release}
        onPointerCancel={() => (from.current = null)}
      >
        {shots.map((item, i) => {
          const away = offset(i);
          if (Math.abs(away) > 2) return null;
          return (
            <button key={item.ID || i} type="button" className="jn-slide" style={{ '--o': away, zIndex: 5 - Math.abs(away) } as CSSProperties} data-far={Math.abs(away) > 1 || undefined} tabIndex={away ? -1 : 0} aria-hidden={away ? true : undefined} aria-label={item.src ? `Mở lớn ảnh ${i + 1}` : `Ảnh ${i + 1}`} onClick={() => enlarge(i)}>
              <Print src={item.src} alt={item.caption} caption={item.caption} fallback={fallback} />
            </button>
          );
        })}
        {!count && (
          <div className="jn-slide">
            <Print src="" alt="" caption={w.t(empty)} className="jn-blank" fallback={fallback} />
          </div>
        )}
      </div>
      <div className="jn-foot">
        {count > 1 && (
          <div className="jn-turn">
            <button type="button" onClick={() => move(-1)} aria-label="Ảnh trước">
              ‹
            </button>
            <span aria-live="polite">
              {at + 1} / {count}
            </span>
            <button type="button" onClick={() => move(1)} aria-label="Ảnh sau">
              ›
            </button>
          </div>
        )}
        <button type="button" className="jn-button" onClick={next}>
          {w.t(onward)}
        </button>
      </div>
      {shot?.src && (
        <dialog
          ref={dialog}
          className="lightbox jn-lightbox"
          aria-label="Xem ảnh lớn"
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          onKeyDown={(e) => {
            if (count < 2) return;
            if (e.key === 'ArrowLeft') move(-1);
            if (e.key === 'ArrowRight') move(1);
          }}
        >
          <img src={shot.src} alt={shot.caption || `Ảnh ${at + 1} / ${count}`} />
          {shot.caption && <p className="jn-lightboxCaption">{shot.caption}</p>}
          <div className="lightboxBar">
            {count > 1 && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label="Ảnh trước">
                  ‹
                </button>
                <span>
                  {at + 1} / {count}
                </span>
                <button type="button" onClick={() => move(1)} aria-label="Ảnh sau">
                  ›
                </button>
              </>
            )}
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Đóng">
              ×
            </button>
          </div>
        </dialog>
      )}
    </div>
  );
}
