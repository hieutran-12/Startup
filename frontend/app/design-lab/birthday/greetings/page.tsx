'use client';
import { type CSSProperties, useState } from 'react';
import { type Feature, type Recipient, type Tone, effectOf, greetings, root } from '../data';
import { useReveal } from '../_ui/hooks';
import { Bar } from '../_ui/Chrome';
import { GreetCover } from '../_ui/Poster';
import base from '../_ui/base.module.css';
import styles from './greetings.module.css';
import Link from 'next/link';

const recipients: Recipient[] = ['người yêu', 'bạn thân', 'ba mẹ', 'con', 'đồng nghiệp'];
const tones: Tone[] = ['ngọt ngào', 'hài hước', 'sâu lắng', 'trang trọng'];
const features: Feature[] = ['quà bất ngờ', 'album kỷ niệm', 'mini game', 'thư tay'];
type Slot = 'recipient' | 'tone' | 'feature';
const slots: Record<Slot, { any: string; options: string[] }> = { recipient: { any: 'ai cũng được', options: recipients }, tone: { any: 'thật lòng', options: tones }, feature: { any: 'điều bất ngờ', options: features } };
export default function GreetingGalleryPage() {
  const [pick, setPick] = useState<Record<Slot, string | null>>({ recipient: null, tone: null, feature: null });
  const [open, setOpen] = useState<Slot | null>(null);
  const match = greetings.filter((g) => (!pick.recipient || g.recipients.includes(pick.recipient as Recipient)) && (!pick.tone || g.tones.includes(pick.tone as Tone)) && (!pick.feature || g.features.includes(pick.feature as Feature)));
  const ref = useReveal<HTMLDivElement>(match.map((g) => g.id).join());
  const word = (slot: Slot) => (
    <button type="button" className={styles.word} aria-expanded={open === slot} data-set={pick[slot] ? '' : undefined} onClick={() => setOpen(open === slot ? null : slot)}>
      {pick[slot] ?? slots[slot].any}
    </button>
  );
  const shelves = [match.slice(0, 4), match.slice(4)].filter((s) => s.length);
  return (
    <div ref={ref} className={`${base.lab} ${base.greet}`}>
      <Bar />
      <header className={styles.head}>
        <p className={styles.shop}>Tiệm Quà KetDuyen</p>
        <h1>
          Mình muốn gửi cho {word('recipient')} một lời chúc <span className={styles.keep}>{word('tone')},</span> kèm theo <span className={styles.keep}>{word('feature')}.</span>
        </h1>
        <div className={styles.options} data-open={open ? '' : undefined}>
          {open && (
            <div role="group" aria-label="Chọn một">
              {[null, ...slots[open].options].map((option) => (
                <button key={option ?? 'any'} type="button" className={base.chip} aria-pressed={pick[open] === option} onClick={() => { setPick((p) => ({ ...p, [open]: option })); setOpen(null); }}>
                  {option ?? slots[open].any}
                </button>
              ))}
            </div>
          )}
        </div>
        <p className={styles.count} aria-live="polite">{match.length ? `Trên kệ có ${match.length} món hợp ý` : 'Kệ này đang trống'}</p>
      </header>

      {shelves.map((shelf, row) => (
        <ul key={row} className={styles.shelf}>
          {shelf.map((g, i) => (
            <li key={g.id} data-reveal style={{ '--i': i } as CSSProperties}>
              <Link href={`${root}/template/${g.id}`} className={styles.item}>
                <GreetCover greeting={g} />
              </Link>
              <div className={styles.tag}>
                <span className={styles.feeling}>{g.feeling}</span>
                <p>{g.blurb}</p>
                <small>{g.steps.map((s) => effectOf(s)?.name).join(' → ')}</small>
                <Link href={`${root}/greet?g=${g.id}`}>Nhận thử món này</Link>
              </div>
            </li>
          ))}
        </ul>
      ))}
      {!match.length && (
        <div className={styles.empty}>
          <p>Chưa có món nào khớp cả ba. Thử bớt một điều kiện.</p>
          <button type="button" className={`${base.button} ${base.berry}`} onClick={() => setPick({ recipient: null, tone: null, feature: null })}>Bày lại cả kệ</button>
        </div>
      )}

      <section className={styles.letter}>
        <div data-reveal>
          <h2>Một người gửi, một người nhận</h2>
          <p>Thiệp chúc không phải bản sao của thiệp mời. Không có địa điểm hay đếm ngược: chỉ có tên người ấy, điều bạn muốn nói, vài tấm ảnh và những thứ để họ tự tay mở ra.</p>
          <Link href={`${root}/editor?k=greet&c=hopQuaLua`} className={`${base.button} ${base.berry}`}>Bắt đầu gói quà</Link>
        </div>
      </section>
    </div>
  );
}
