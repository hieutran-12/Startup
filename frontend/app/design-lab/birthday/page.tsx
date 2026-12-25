'use client';
import { type CSSProperties, useState } from 'react';
import { type EffectID, art, effectOf, moods, root } from './data';
import { usePointerDepth, useReveal } from './_ui/hooks';
import { Bar } from './_ui/Chrome';
import { FxStage } from './_fx/FxStage';
import base from './_ui/base.module.css';
import styles from './entry.module.css';
import Link from 'next/link';

const tries: EffectID[] = ['gift', 'candles', 'seal', 'loveme'];
const rites = [
  { kind: 'invite', title: 'Đường đi của một lời mời', href: `${root}/invitations`, cta: 'Vào Phòng Tiệc', steps: [['Niêm phong', 'Chọn mẫu, điền tên, tuổi, giờ và chỗ'], ['Khách mở thư', 'Dấu sáp nứt, thiệp dựng lên'], ['Biết đường đến', 'Đếm ngược, bản đồ, lịch trình, trang phục'], ['Nhận lời', 'Xé cuống vé để giữ chỗ']] },
  { kind: 'greet', title: 'Đường đi của một món quà', href: `${root}/greetings`, cta: 'Ghé Tiệm Quà', steps: [['Gói quà', 'Chọn người nhận, viết lời, thêm ảnh'], ['Mở hộp', 'Người nhận chạm, lắc, nắp bật ra'], ['Chơi và nhớ', 'Thổi nến, lật ảnh, quay quà'], ['Lá thư cuối', 'Lời thật lòng hiện từng nét']] },
];
export default function EntryPage() {
  const depth = usePointerDepth();
  const ref = useReveal<HTMLDivElement>();
  const [fx, setFx] = useState<EffectID>('gift');
  return (
    <div ref={ref} className={`${base.lab} ${base.invite}`}>
      <Bar />
      <section className={styles.doors} onPointerMove={depth}>
        <h1 className={styles.question}>
          Sinh nhật này,<br />bạn <em>mở tiệc</em> hay <em>gửi quà</em>?
        </h1>
        <Link href={`${root}/invitations`} className={`${styles.door} ${styles.party}`}>
          <img src={art('partyTable')} alt="Bàn tiệc sinh nhật nhìn từ trên xuống" />
          <span className={styles.doorText}>
            <b>Mời</b>
            <span>Thiệp mời sinh nhật<small>Bạn tổ chức tiệc, họ cần biết giờ, chỗ và trả lời bạn.</small></span>
            <i>Chọn thiệp mời</i>
          </span>
        </Link>
        <Link href={`${root}/greetings`} className={`${styles.door} ${styles.atelier}`}>
          <img src={art('giftClosed')} alt="Hộp quà gói giấy đỏ thắm, nơ lụa" />
          <img className={styles.after} src={art('giftOpen')} alt="" />
          <span className={styles.doorText}>
            <b>Gửi</b>
            <span>Thiệp chúc mừng sinh nhật<small>Một người nhận duy nhất, một chuỗi bất ngờ chỉ dành cho họ.</small></span>
            <i>Chọn thiệp chúc</i>
          </span>
        </Link>
      </section>

      <section className={styles.rites}>
        {rites.map((rite) => (
          <div key={rite.kind} className={styles.rite} data-kind={rite.kind}>
            <header data-reveal>
              <h2>{rite.title}</h2>
              <Link href={rite.href} className={`${base.button} ${rite.kind === 'greet' ? base.berry : ''}`}>{rite.cta}</Link>
            </header>
            <ol>
              {rite.steps.map(([title, text], i) => (
                <li key={title} data-reveal style={{ '--i': i } as CSSProperties}>
                  <span>{i + 1}</span>
                  <b>{title}</b>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className={styles.taste}>
        <div className={styles.tasteText} data-reveal>
          <h2>Chạm thử trước khi tin</h2>
          <p>Đây là trải nghiệm thật mà người nhận sẽ chơi, không phải ảnh minh họa.</p>
          <div className={styles.tasteList}>
            {tries.map((id) => (
              <button key={id} type="button" aria-pressed={fx === id} onClick={() => setFx(id)}>
                <b>{effectOf(id)!.name}</b>
                <span>{effectOf(id)!.blurb}</span>
              </button>
            ))}
          </div>
          <Link href={`${root}/effects`} className={`${base.button} ${base.quiet}`}>Xem cả 14 hiệu ứng</Link>
        </div>
        <div className={styles.tasteStage} data-reveal>
          <FxStage key={fx} id={fx} />
        </div>
      </section>

      <section className={styles.moods}>
        <header className={base.wrap} data-reveal>
          <h2>Bảy tính khí cho một ngày sinh</h2>
          <Link href={`${root}/moodboard`}>Mở moodboard đầy đủ</Link>
        </header>
        <div className={styles.strip}>
          {moods.map((m) => (
            <Link key={m.key} href={`${root}/moodboard#${m.key}`} className={styles.mood}>
              <img src={m.image} alt={m.imagery} loading="lazy" />
              <span style={{ fontFamily: m.display }}>{m.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
