import type { ReactNode } from 'react';
import type { Words } from './hooks';
import { Print } from './Print';
// Một màn đứng yên trong bảng sửa
export const Panel = ({ index, name, className = '', children }: { index: number; name: string; className?: string; children: ReactNode }) => (
  <section className="jn-screen jn-panel">
    <p className="jn-tag">
      Màn {index} · {name}
    </p>
    <div className={`jn-body ${className}`}>{children}</div>
  </section>
);
export function AlbumBoard({ w, empty, fallback }: { w: Words; empty: string; fallback: ReactNode }) {
  const { shots } = w.d;
  return shots.length > 0 ? (
    <div className="jn-grid">
      {shots.map((shot, i) => (
        <Print key={shot.ID || i} src={shot.src} alt={shot.caption} caption={w.fill(`caption:${shot.ID}`, shot.caption, 'Thêm Chú Thích', 'empty')} fallback={fallback} />
      ))}
    </div>
  ) : (
    <span className="jn-memory" data-edit="media" data-empty="">
      <Print src="" alt="" caption={w.say(empty)} className="jn-blank" fallback={fallback} />
    </span>
  );
}
