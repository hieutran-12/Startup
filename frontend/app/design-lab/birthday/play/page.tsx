'use client';
import { type CSSProperties, useState } from 'react';
import { type EffectID, effectOf, root } from '../data';
import { Bar } from '../_ui/Chrome';
import { FxStage, useFxState } from '../_fx/FxStage';
import base from '../_ui/base.module.css';
import styles from './play.module.css';
import Link from 'next/link';

const machines: { id: EffectID; name: string; how: string; color: string }[] = [
  { id: 'catch', name: 'Mưa Quà', how: 'Kéo ngón tay, hứng đủ số quà trong 20 giây. Bàn phím: mũi tên trái phải.', color: '#8fcbf0' },
  { id: 'wheel', name: 'Vòng Quay Đòi Quà', how: 'Vẩy bánh xe theo chiều nào cũng được, hoặc bấm Quay.', color: '#f6c453' },
  { id: 'loveme', name: 'Yêu Không Nè?', how: 'Thử bấm “Không” xem. Chúc may mắn.', color: '#f58fb4' },
];
export default function PlayPage() {
  const [active, setActive] = useState<EffectID>('catch');
  const [state, onState] = useFxState(active);
  const machine = machines.find((m) => m.id === active)!;
  return (
    <div className={`${base.lab} ${base.invite} ${styles.arcade}`} style={{ '--machine': machine.color } as CSSProperties}>
      <Bar />
      <header className={styles.head}>
        <h1>Góc trò chơi</h1>
        <p>Phần thưởng của mỗi trò là một lời chúc. Người nhận phải chơi mới đọc được.</p>
      </header>
      <div className={styles.floor}>
        <nav className={styles.picker} aria-label="Chọn trò chơi">
          {machines.map((m) => (
            <button key={m.id} type="button" aria-pressed={active === m.id} style={{ '--c': m.color } as CSSProperties} onClick={() => { setActive(m.id); }}>
              {m.name}
            </button>
          ))}
        </nav>
        <div className={styles.cabinet}>
          <div className={styles.marquee} aria-live="polite">{state === 'done' ? 'Thắng rồi' : state === 'active' ? 'Đang chơi' : 'Sẵn sàng'}</div>
          <div className={styles.screen}>
            <FxStage key={active} id={active} onState={onState} />
          </div>
        </div>
        <aside className={styles.side}>
          <h2>{machine.name}</h2>
          <p>{machine.how}</p>
          <ol>
            {effectOf(active)!.states.map((s, i) => (
              <li key={s} data-on={['start', 'active', 'done'][i] === state || undefined}>{s}</li>
            ))}
          </ol>
          <Link href={`${root}/effects?fx=${active}`} className={base.button}>Cấu hình trò này</Link>
        </aside>
      </div>
    </div>
  );
}
