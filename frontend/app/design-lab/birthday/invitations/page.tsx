'use client';
import { type CSSProperties, type PointerEvent, useState } from 'react';
import { type Audience, type InviteConcept, type StyleKey, effectOf, inviteConcepts, moodOf, moods, root } from '../data';
import { useReveal } from '../_ui/hooks';
import { Bar } from '../_ui/Chrome';
import { Poster } from '../_ui/Poster';
import { Thumb } from '@/app/templates/gallery';
import { templatesOf, categoryLabels } from '@/app/templates/catalog';
import base from '../_ui/base.module.css';
import styles from './invitations.module.css';
import Link from 'next/link';

const audiences: Audience[] = ['Bé 0–12', 'Tuổi teen', 'Người lớn'];
const themes = [...new Set(inviteConcepts.map((c) => c.theme))];
type Filter = { mood: StyleKey | null; audience: Audience | null; theme: InviteConcept['theme'] | null };
const existing = templatesOf('birthday');
const looks = Object.entries(categoryLabels).filter(([key]) => existing.some((t) => t.category === key));
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch') return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--rx', `${((box.top + box.height / 2 - e.clientY) / box.height) * 7}deg`);
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left - box.width / 2) / box.width) * 9}deg`);
}
const flat = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};
export default function InvitationGalleryPage() {
  const [filter, setFilter] = useState<Filter>({ mood: null, audience: null, theme: null });
  const [look, setLook] = useState(looks[0]?.[0] ?? 'cute');
  const [shown, setShown] = useState(8);
  const list = inviteConcepts.filter((c) => (!filter.mood || c.mood === filter.mood) && (!filter.audience || c.audience.includes(filter.audience)) && (!filter.theme || c.theme === filter.theme));
  const ref = useReveal<HTMLDivElement>(`${list.map((c) => c.id).join()}${look}${shown}`);
  const featured = inviteConcepts.find((c) => c.id === 'noTung')!;
  const set = <K extends keyof Filter>(key: K, value: Filter[K]) => setFilter((f) => ({ ...f, [key]: f[key] === value ? null : value }));
  const active = filter.mood || filter.audience || filter.theme;
  const rows = existing.filter((t) => t.category === look);
  return (
    <div ref={ref} className={`${base.lab} ${base.invite}`}>
      <Bar />
      <header className={styles.masthead}>
        <p className={styles.issue}>KetDuyen giới thiệu · Bộ sưu tập thiệp mời sinh nhật</p>
        <h1>Phòng<br />Tiệc</h1>
        <p className={styles.standfirst}>Lời mời tốt là lời mời khiến người ta muốn đến từ trước khi đọc giờ. Bảy bộ mới, mỗi bộ một kiểu dàn chữ, một cách mở.</p>
      </header>

      <section className={`${base.wrap} ${styles.feature}`}>
        <Link href={`${root}/template/${featured.id}`} className={styles.featurePoster} onPointerMove={tilt} onPointerLeave={flat}>
          <Poster concept={featured} eager />
        </Link>
        <div data-reveal>
          <p className={base.eyebrow}>Mẫu nổi bật tuần này</p>
          <h2>{featured.name}</h2>
          <p>{featured.blurb} Mở bằng thiệp pop-up, kèm vòng quay và pháo hoa cuối.</p>
          <ul>
            {featured.effects.map((id) => (
              <li key={id}>{effectOf(id)?.name}</li>
            ))}
          </ul>
          <div className={styles.actions}>
            <Link href={`${root}/editor?c=${featured.id}`} className={base.button}>Dùng mẫu này</Link>
            <Link href={`${root}/invite?c=${featured.id}`} className={`${base.button} ${base.quiet}`}>Mở thử như khách</Link>
          </div>
        </div>
      </section>

      <section className={styles.index} aria-label="Bộ lọc">
        <div className={base.wrap}>
          <fieldset>
            <legend>Phong cách</legend>
            <div className={styles.row}>
              {moods.map((m) => (
                <button key={m.key} type="button" className={base.chip} aria-pressed={filter.mood === m.key} onClick={() => set('mood', m.key)}>
                  <i style={{ background: `linear-gradient(135deg, ${m.palette[0]} 50%, ${m.palette[1]} 50%)` }} />
                  {m.name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Dành cho</legend>
            <div className={styles.row}>
              {audiences.map((a) => (
                <button key={a} type="button" className={base.chip} aria-pressed={filter.audience === a} onClick={() => set('audience', a)}>{a}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Chủ đề</legend>
            <div className={styles.row}>
              {themes.map((t) => (
                <button key={t} type="button" className={base.chip} aria-pressed={filter.theme === t} onClick={() => set('theme', t)}>{t}</button>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section className={base.wrap}>
        <p className={styles.count} aria-live="polite">
          {list.length} mẫu concept
          {active && <button type="button" onClick={() => setFilter({ mood: null, audience: null, theme: null })}>Bỏ lọc</button>}
        </p>
        {list.length ? (
          <ul className={styles.mosaic}>
            {list.map((c, i) => (
              <li key={c.id} data-reveal style={{ '--i': i % 3 } as CSSProperties}>
                <Link href={`${root}/template/${c.id}`} className={styles.piece} onPointerMove={tilt} onPointerLeave={flat}>
                  <Poster concept={c} />
                </Link>
                <div className={styles.caption}>
                  <div>
                    <h3>{c.name}</h3>
                    <p>{moodOf(c.mood).name} · {c.audience.join(', ')} · Mở bằng {c.opening === 'seal' ? 'dấu sáp' : 'pop-up'}</p>
                  </div>
                  <Link href={`${root}/invite?c=${c.id}`}>Mở thử</Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p>Chưa có mẫu khớp cả ba điều kiện.</p>
            <button type="button" className={base.button} onClick={() => setFilter({ mood: null, audience: null, theme: null })}>Xem lại tất cả</button>
          </div>
        )}
      </section>

      <section className={styles.shelf}>
        <div className={base.wrap}>
          <header>
            <h2>Kho {existing.length} mẫu đang có</h2>
            <p>Giữ nguyên mã mẫu và giao diện hiện tại. Đây là bản xem trực tiếp, không phải ảnh chụp.</p>
          </header>
          <div className={styles.row} role="group" aria-label="Phong cách mẫu đang có">
            {looks.map(([key, label]) => (
              <button key={key} type="button" className={base.chip} aria-pressed={look === key} onClick={() => { setLook(key); setShown(8); }}>
                {label} · {existing.filter((t) => t.category === key).length}
              </button>
            ))}
          </div>
          <ul className={styles.rail}>
            {rows.slice(0, shown).map((t) => (
              <li key={t.key}>
                <Link href={`${root}/template/${t.key}`}>
                  <Thumb entry={t} />
                  <span>{t.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          {rows.length > shown && (
            <button type="button" className={`${base.button} ${base.quiet}`} onClick={() => setShown(rows.length)}>Xem thêm {rows.length - shown} mẫu</button>
          )}
        </div>
      </section>
    </div>
  );
}
