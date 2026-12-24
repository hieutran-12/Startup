import type { ReactNode } from 'react';
import { paragraphs } from '../kit';
import type { Words } from './hooks';
import { Print } from './Print';
type Props = { w: Words; blessing: string; regards: string; fallback: ReactNode; children?: ReactNode };
// Nội dung lá thư; children là hình trang trí nằm dưới chữ
export function LetterPaper({ w, blessing, regards, fallback, children }: Props) {
  const { d, edit } = w;
  const memory = d.shots.find((shot) => shot.src);
  const parts = paragraphs(d.message);
  return (
    <article className="jn-letter">
      {children}
      <div className="jn-letterBody">
        {(d.recipient || edit) && <p className="jn-to">Gửi {w.fill('card:recipient', d.recipient, 'Người Nhận', 'missing')},</p>}
        <p className="jn-blessing">{w.say(blessing)}</p>
        {(edit && !parts.length ? [''] : parts).map((part, i) => (
          <p key={i} className="jn-text">
            {w.fill('card:message', part, 'Chạm Để Viết Lá Thư', 'missing')}
          </p>
        ))}
        {memory ? (
          <span className="jn-memory" data-edit={edit ? 'media:Cover' : undefined}>
            <Print src={memory.src} alt={memory.caption} caption={memory.caption} fallback={fallback} />
          </span>
        ) : (
          edit && (
            <span className="jn-memory" data-edit="media:Cover" data-empty="">
              <Print src="" alt="" caption="Thêm Ảnh Kỷ Niệm" fallback={fallback} />
            </span>
          )
        )}
        <p className="jn-regards">{w.say(regards)}</p>
        {(d.sender || edit) && <p className="jn-sign">{w.fill('card:sender', d.sender, 'Người Gửi', 'missing')}</p>}
      </div>
    </article>
  );
}
