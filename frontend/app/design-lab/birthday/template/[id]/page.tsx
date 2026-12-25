'use client';
import { type CSSProperties, use, useState } from 'react';
import { art, compatLabel, effectOf, effects, greetings, inviteConcepts, moodOf, root } from '../../data';
import { Bar, Device } from '../../_ui/Chrome';
import { categoryLabels, demoPath, templateByKey } from '@/app/templates/catalog';
import base from '../../_ui/base.module.css';
import styles from './preview.module.css';
import Link from 'next/link';

export default function TemplatePreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [mode, setMode] = useState<'phone' | 'desktop'>('phone');
  const invite = inviteConcepts.find((c) => c.id === id);
  const greet = greetings.find((g) => g.id === id);
  const old = templateByKey.get(id);
  const list = invite ? inviteConcepts : greet ? greetings : inviteConcepts;
  if (!invite && !greet && !old) return <p>Không tìm thấy mẫu.</p>;
  const name = invite?.name ?? greet?.name ?? old!.name;
  const src = invite ? `${root}/invite?c=${id}&embed=1` : greet ? `${root}/greet?g=${id}&embed=1` : demoPath(id);
  const used = invite ? invite.effects : (greet?.steps ?? []);
  const extra = effects.filter((e) => !used.includes(e.id) && (e.compat === 'both' || e.compat === (greet ? 'greet' : 'invite'))).slice(0, 4);
  const world = greet ? base.greet : base.invite;
  return (
    <div className={`${base.lab} ${world}`}>
      <Bar />
      <div className={`${base.wrap} ${styles.layout}`}>
        <section className={styles.stage}>
          <div className={base.toggle} role="group" aria-label="Kích thước xem trước">
            <button type="button" aria-pressed={mode === 'phone'} onClick={() => setMode('phone')}>Điện thoại</button>
            <button type="button" aria-pressed={mode === 'desktop'} onClick={() => setMode('desktop')}>Máy tính</button>
          </div>
          <Device src={src} mode={mode} title={`Xem trước ${name}`} />
          <p className={styles.hint}>Đây là bản chạy thật: chạm, vuốt và giữ ngay trong khung.</p>
        </section>
        <aside className={styles.info}>
          <p className={base.eyebrow}>{invite ? 'Thiệp mời sinh nhật · concept mới' : greet ? 'Thiệp chúc mừng sinh nhật · concept mới' : `Mẫu đang có · ${categoryLabels[old!.category] ?? ''}`}</p>
          <h1>{name}</h1>
          <p>{invite?.blurb ?? greet?.blurb ?? old!.description}</p>
          {invite && (
            <dl>
              <div><dt>Phong cách</dt><dd>{moodOf(invite.mood).name}</dd></div>
              <div><dt>Dành cho</dt><dd>{invite.audience.join(', ')}</dd></div>
              <div><dt>Cách mở</dt><dd>{effectOf(invite.opening)!.name}</dd></div>
              <div><dt>Màu</dt><dd className={styles.palette}>{moodOf(invite.mood).palette.map((c) => <span key={c} style={{ background: c }} />)}</dd></div>
            </dl>
          )}
          {greet && (
            <dl>
              <div><dt>Gửi cho</dt><dd>{greet.recipients.join(', ')}</dd></div>
              <div><dt>Giọng điệu</dt><dd>{greet.tones.join(', ')}</dd></div>
              <div><dt>Cảm xúc</dt><dd>{greet.feeling}</dd></div>
              <div><dt>Trình tự</dt><dd>{greet.steps.map((s) => effectOf(s)!.name).join(' → ')}</dd></div>
            </dl>
          )}
          {old && <p className={styles.keep}>Giữ nguyên mã <code>{old.key}</code> và giao diện hiện tại. Concept mới không thay thế mẫu này.</p>}
          {extra.length > 0 && (
            <>
              <h2>Thêm được vào mẫu này</h2>
              <ul className={styles.extras}>
                {extra.map((e, i) => (
                  <li key={e.id} style={{ '--i': i } as CSSProperties}>
                    <Link href={`${root}/effects?fx=${e.id}`}>
                      <img src={art(`thumbs/${e.id}`)} alt="" loading="lazy" />
                      <span>{e.name}<small>{compatLabel[e.compat]}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className={styles.cta}>
            {old ? (
              <Link href={`${root}/editor?c=motNgonNen`} className={base.button}>Thử trình sửa mới</Link>
            ) : (
              <Link href={`${root}/editor?${greet ? 'k=greet&' : ''}c=${id}`} className={`${base.button} ${greet ? base.berry : ''}`}>Dùng mẫu này</Link>
            )}
            <a href={src.replace('&embed=1', '')} className={`${base.button} ${base.quiet}`} target="_blank" rel="noopener">Mở toàn màn hình</a>
          </div>
          {!old && (
            <nav className={styles.others} aria-label="Mẫu khác">
              {list.filter((x) => x.id !== id).map((x) => (
                <Link key={x.id} href={`${root}/template/${x.id}`}>{x.name}</Link>
              ))}
            </nav>
          )}
        </aside>
      </div>
    </div>
  );
}
