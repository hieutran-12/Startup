'use client';
import { type CSSProperties, Suspense, useEffect, useState } from 'react';
import { type Compat, type EffectID, type Group, art, compatLabel, configOf, effectOf, effects, greetings, inviteConcepts, root } from '../data';
import { saveDraft, useReveal } from '../_ui/hooks';
import { Bar } from '../_ui/Chrome';
import { FxStage, useFxState } from '../_fx/FxStage';
import { useRouter, useSearchParams } from 'next/navigation';
import base from '../_ui/base.module.css';
import styles from './effects.module.css';

const groups: Group[] = ['Mở thiệp mời', 'Cute & Love', 'Birthday Surprise', 'Memories', 'Mini Games', 'Celebration'];
const stateNames = { start: 0, active: 1, done: 2 } as const;
function Library() {
  const router = useRouter();
  const asked = useSearchParams().get('fx');
  const first = effectOf(asked ?? '')?.id ?? 'seal';
  const [id, setID] = useState<EffectID>(first);
  const [sheet, setSheet] = useState(!!asked);
  const [compat, setCompat] = useState<Exclude<Compat, 'both'> | 'all'>('all');
  const [values, setValues] = useState<Record<string, Record<string, string>>>({});
  const [concept, setConcept] = useState<Record<'invite' | 'greet', string>>({ invite: inviteConcepts[1].id, greet: greetings[0].id });
  const [run, setRun] = useState(0);
  const [state, onState] = useFxState(id);
  const effect = effectOf(id)!;
  const kind = effect.compat === 'both' ? (compat === 'invite' ? 'invite' : 'greet') : effect.compat;
  const shown = effects.filter((e) => compat === 'all' || e.compat === 'both' || e.compat === compat);
  const ref = useReveal<HTMLDivElement>(compat);
  const config = values[id] ?? configOf(id);
  useEffect(() => {
    if (!sheet || !window.matchMedia('(max-width: 960px)').matches) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [sheet]);
  const choose = (next: EffectID) => {
    setID(next);
    setSheet(true);
    setRun((r) => r + 1);
    onState('start');
  };
  const receive = () => {
    const opening = id === 'seal' || id === 'popup';
    if (kind === 'invite') {
      const base0 = inviteConcepts.find((c) => c.id === concept.invite)!;
      saveDraft({ kind, concept: concept.invite, opening: opening ? id : base0.opening, steps: opening || id === 'ticket' ? [] : [id], values: {}, config: { [id]: config } });
      router.push(`${root}/invite?c=${concept.invite}`);
    } else {
      const steps = greetings.find((g) => g.id === concept.greet)!.steps;
      saveDraft({ kind, concept: concept.greet, steps: [id, ...steps.filter((s) => s !== id)], values: {}, config: { [id]: config } });
      router.push(`${root}/greet?g=${concept.greet}&step=0`);
    }
  };
  return (
    <div ref={ref} className={`${base.lab} ${base.paper}`}>
      <Bar />
      <header className={`${base.wrap} ${styles.head}`}>
        <h1>Tủ hiệu ứng</h1>
        <div>
          <p>Mười bốn cách để một tấm thiệp làm người ta dừng lại. Chạm vào tấm nào, chơi thử tấm đó.</p>
          <div className={base.chips} role="group" aria-label="Lọc theo loại thiệp">
            {([['all', 'Tất cả'], ['invite', 'Dùng cho thiệp mời'], ['greet', 'Dùng cho thiệp chúc']] as const).map(([key, label]) => (
              <button key={key} type="button" className={base.chip} aria-pressed={compat === key} onClick={() => setCompat(key)}>{label}</button>
            ))}
          </div>
        </div>
      </header>

      <ol className={`${base.wrap} ${styles.flow}`} aria-label="Luồng chọn hiệu ứng">
        {['Chọn thiệp', 'Chọn hiệu ứng', 'Cấu hình', 'Xem trước', 'Người nhận'].map((step, i) => (
          <li key={step} data-on={i <= (state === 'start' ? (values[id] ? 2 : 1) : 3) || undefined}>{step}</li>
        ))}
      </ol>

      <div className={`${base.wrap} ${styles.layout}`}>
        <div className={styles.shelves}>
          {groups.map((group) => {
            const items = shown.filter((e) => e.group === group);
            if (!items.length) return null;
            return (
              <section key={group}>
                <h2>{group}</h2>
                <ul>
                  {items.map((e, i) => (
                    <li key={e.id} data-reveal style={{ '--i': i } as CSSProperties}>
                      <button type="button" aria-pressed={id === e.id} onClick={() => choose(e.id)}>
                        <span className={styles.thumb}>
                          <img src={art(`thumbs/${e.id}`)} alt="" loading="lazy" />
                          <i>Chơi thử</i>
                        </span>
                        <b>{e.name}</b>
                        <span>{e.blurb}</span>
                        <small data-compat={e.compat}>{compatLabel[e.compat]} · {e.feel}</small>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <aside className={styles.panel} data-open={sheet || undefined} aria-label={`Xem thử ${effect.name}`}>
          <div className={styles.panelHead}>
            <div>
              <h2>{effect.name}</h2>
              <p>{effect.touch}</p>
            </div>
            <button type="button" className={styles.close} onClick={() => setSheet(false)} aria-label="Đóng xem thử">×</button>
          </div>
          <ol className={styles.states} aria-label="Trạng thái">
            {effect.states.map((label, i) => (
              <li key={label} data-on={i === stateNames[state] || undefined} aria-current={i === stateNames[state] ? 'step' : undefined}>
                <span>{['Bắt đầu', 'Tương tác', 'Hoàn thành'][i]}</span>
                {label}
              </li>
            ))}
          </ol>
          <div className={styles.stage}>
            <FxStage key={`${id}${run}`} id={id} config={config} onState={onState} />
          </div>
          <div className={styles.config}>
            <button type="button" className={styles.replay} onClick={() => { setRun((r) => r + 1); onState('start'); }}>Chơi lại từ đầu</button>
            {effect.fields.map((f) => (
              <label key={f.key}>
                {f.label}
                {f.long ? (
                  <textarea rows={3} maxLength={160} value={config[f.key] ?? ''} onChange={(e) => setValues((v) => ({ ...v, [id]: { ...config, [f.key]: e.target.value } }))} />
                ) : (
                  <input maxLength={60} value={config[f.key] ?? ''} onChange={(e) => setValues((v) => ({ ...v, [id]: { ...config, [f.key]: e.target.value } }))} />
                )}
              </label>
            ))}
            <label>
              Đưa vào thiệp {kind === 'invite' ? 'mời' : 'chúc'}
              <select value={concept[kind]} onChange={(e) => setConcept((c) => ({ ...c, [kind]: e.target.value }))}>
                {(kind === 'invite' ? inviteConcepts : greetings).map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </label>
            <p className={styles.mobile}>Trên điện thoại: {effect.touch.toLowerCase()}.</p>
            {effect.backend && <p className={styles.backend}>Cần duyệt trước khi làm thật: {effect.backend.toLowerCase()}.</p>}
            <button type="button" className={`${base.button} ${base.berry}`} onClick={receive}>Xem như người nhận</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
export default function EffectsPage() {
  return (
    <Suspense>
      <Library />
    </Suspense>
  );
}
