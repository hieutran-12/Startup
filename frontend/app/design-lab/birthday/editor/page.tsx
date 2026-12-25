'use client';
import { type CSSProperties, type ReactNode, Suspense, useEffect, useState } from 'react';
import { type EffectID, art, effectOf, effects, greetings, inviteConcepts, moodOf, root } from '../data';
import { type LabDraft, readDraft, saveDraft } from '../_ui/hooks';
import { GreetCover, type Mark, Poster } from '../_ui/Poster';
import { Bar, Device } from '../_ui/Chrome';
import { useRouter, useSearchParams } from 'next/navigation';
import base from '../_ui/base.module.css';
import styles from './editor.module.css';

// Mô phỏng đúng cách trình sửa hiện tại hoạt động: mẫu cố định + trường đã định sẵn, không kéo thả
type Kind = LabDraft['kind'];
type View = 'edit' | 'phone' | 'desktop';
type SaveState = 'clean' | 'dirty' | 'saving' | 'saved';
type Values = Record<string, string>;
const required: Record<Kind, [string, string][]> = {
  invite: [['name', 'Tên người được mừng'], ['date', 'Ngày tổ chức'], ['time', 'Giờ tổ chức'], ['address', 'Địa chỉ']],
  greet: [['sender', 'Tên người gửi'], ['recipient', 'Tên người nhận'], ['message', 'Lời nhắn']],
};
const sectionOf: Record<string, string> = { name: 'who', age: 'who', host: 'who', date: 'party', time: 'party', venue: 'party', address: 'party', schedule: 'schedule', dress: 'dress', colors: 'dress', kicker: 'texts', countdown: 'texts', sender: 'people', recipient: 'people', message: 'message', photo: 'media' };
const sample: Record<Kind, Values> = { invite: { time: '18:00', address: '27 Phan Kế Bính, Quận 1, TP.HCM' }, greet: { sender: 'Minh', message: 'Tuổi mới, mong em vẫn cười nhiều như hôm đầu mình gặp.' } };
const stepLimit = { invite: 2, greet: 4 } as const;
const sortSteps = (list: EffectID[], order: EffectID[]) => {
  const rank = (id: EffectID) => (id === 'fireworks' ? 99 : order.includes(id) ? order.indexOf(id) : 50);
  return [...list].sort((a, b) => rank(a) - rank(b));
};

function Editor({ kind, conceptID, asked }: { kind: Kind; conceptID: string; asked: string | null }) {
  const router = useRouter();
  const invite = inviteConcepts.find((c) => c.id === conceptID) ?? inviteConcepts[6];
  const greeting = greetings.find((g) => g.id === conceptID) ?? greetings[0];
  const id = kind === 'invite' ? invite.id : greeting.id;
  const palette = moodOf(invite.mood).palette;
  const defaults: Values =
    kind === 'invite'
      ? { name: invite.person, age: String(invite.age), host: invite.host, date: invite.date, time: '', venue: invite.venue, address: '', kicker: invite.kicker, schedule: '17:30 Đón khách\n18:15 Khai tiệc\n19:30 Cắt bánh và chụp ảnh', dress: 'Một chút màu của thiệp là đủ vui', colors: palette.slice(0, 3).join(','), photo: '', countdown: 'on' }
      : { sender: '', recipient: 'Lan', message: '', photo: '' };
  const [values, setValues] = useState<Values>(defaults);
  const [opening, setOpening] = useState<EffectID>(invite.opening);
  const [steps, setSteps] = useState<EffectID[]>(kind === 'invite' ? invite.effects.filter((e) => !['seal', 'popup', 'ticket'].includes(e)).slice(0, 2) : greeting.steps);
  const [config, setConfig] = useState<Record<string, Values>>({});
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>('edit');
  const [tab, setTab] = useState<'form' | 'preview'>('form');
  const [editing, setEditing] = useState(true);
  const [fromStart, setFromStart] = useState(true);
  const [version, setVersion] = useState(0);
  const [open, setOpen] = useState<string[]>(kind === 'invite' ? ['who', 'party'] : ['people', 'message']);
  const [saves, setSaves] = useState<Record<string, SaveState>>({});
  const [focusing, setFocusing] = useState<string | null>(null);

  useEffect(() => {
    const draft = readDraft(kind);
    const same = draft?.concept === id ? draft : null;
    if (same) {
      setValues((v) => ({ ...v, ...same.values }));
      setConfig(same.config);
      if (same.opening) setOpening(same.opening as EffectID);
      if (same.steps) setSteps(same.steps as EffectID[]);
    }
    const fx = effectOf(asked ?? '');
    if (fx && kind === 'invite' && fx.compat !== 'greet') {
      if (fx.id === 'seal' || fx.id === 'popup') setOpening(fx.id);
      else if (fx.id !== 'ticket') setSteps((list) => [fx.id, ...list.filter((s) => s !== fx.id)].slice(0, stepLimit.invite));
    }
    if (fx && kind === 'greet' && fx.compat !== 'invite') setSteps((list) => sortSteps(list.includes(fx.id) ? list : [fx.id, ...list].slice(0, stepLimit.greet), greeting.steps));
    setReady(true);
  }, [kind, id, asked, greeting]);

  const draft: LabDraft = { kind, concept: id, opening, steps, values, config };
  const snapshot = JSON.stringify(draft);
  useEffect(() => {
    if (!ready) return;
    saveDraft(JSON.parse(snapshot) as LabDraft);
    const timer = window.setTimeout(() => setVersion((n) => n + 1), 600);
    return () => window.clearTimeout(timer);
  }, [ready, snapshot]);

  useEffect(() => {
    if (!focusing) return;
    const field = document.getElementById(`f-${focusing}`);
    field?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    field?.focus({ preventScroll: true });
    setFocusing(null);
  }, [focusing]);

  const dirty = (section: string) => setSaves((s) => ({ ...s, [section]: 'dirty' }));
  const set = (key: string, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    dirty(sectionOf[key]);
  };
  const save = (section: string) => {
    setSaves((s) => ({ ...s, [section]: 'saving' }));
    window.setTimeout(() => setSaves((s) => (s[section] === 'saving' ? { ...s, [section]: 'saved' } : s)), 700);
  };
  const focus = (field: string) => {
    const section = sectionOf[field];
    setTab('form');
    setOpen((list) => (list.includes(section) ? list : [...list, section]));
    setFocusing(field);
  };
  const missing = required[kind].filter(([key]) => !values[key]?.trim());
  const isRequired = (key: string) => required[kind].some(([k]) => k === key);

  const mark: Mark = (field, value) =>
    editing ? (
      <button type="button" className={styles.edit} data-state={values[field]?.trim() ? undefined : isRequired(field) ? 'missing' : 'empty'} onClick={() => focus(field)} title="Chạm để sửa">
        {value}
      </button>
    ) : (
      value
    );

  const input = (key: string, label: string, extra: { type?: string; rows?: number; max?: number; hint?: string } = {}) => (
    <label className={styles.field} data-missing={isRequired(key) && !values[key]?.trim() ? '' : undefined}>
      <span>
        {label}
        {isRequired(key) && <em>bắt buộc</em>}
      </span>
      {extra.rows ? (
        <textarea id={`f-${key}`} rows={extra.rows} maxLength={extra.max ?? 400} value={values[key] ?? ''} onChange={(e) => set(key, e.target.value)} />
      ) : (
        <input id={`f-${key}`} type={extra.type ?? 'text'} maxLength={extra.max ?? 100} value={values[key] ?? ''} onChange={(e) => set(key, e.target.value)} />
      )}
      {extra.hint && <small>{extra.hint}</small>}
    </label>
  );

  const section = (key: string, title: string, summary: string, body: ReactNode) => {
    const state = saves[key] ?? 'clean';
    const lacking = missing.filter(([field]) => sectionOf[field] === key).length;
    return (
      <details key={key} className={styles.section} open={open.includes(key)} onToggle={(e) => { const isOpen = e.currentTarget.open; setOpen((list) => (isOpen ? (list.includes(key) ? list : [...list, key]) : list.filter((k) => k !== key))); }}>
        <summary>
          <b>{title}</b>
          <span data-warn={lacking ? '' : undefined}>{lacking ? `Thiếu ${lacking}` : summary}</span>
        </summary>
        <div className={styles.sectionBody}>
          {body}
          <div className={styles.saveBar}>
            <span role="status">{state === 'dirty' ? 'Có thay đổi chưa lưu' : state === 'saving' ? 'Đang lưu…' : state === 'saved' ? 'Đã lưu (mô phỏng)' : 'Chưa có thay đổi'}</span>
            <button type="button" data-state={state} disabled={state === 'clean' || state === 'saving' || state === 'saved'} onClick={() => save(key)}>Lưu mục này</button>
          </div>
        </div>
      </details>
    );
  };

  const photo = (
    <div className={styles.photo}>
      {values.photo ? <img src={values.photo} alt="Ảnh đã chọn" /> : <span>Chưa có ảnh</span>}
      <label className={styles.upload}>
        {values.photo ? 'Đổi ảnh' : 'Chọn ảnh'}
        <input id="f-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { const file = e.target.files?.[0]; if (file) set('photo', URL.createObjectURL(file)); }} />
      </label>
      {values.photo && <button type="button" onClick={() => set('photo', '')}>Bỏ ảnh</button>}
      <small>Ảnh chỉ xem tạm trên máy bạn, bản thử không tải lên đâu cả.</small>
    </div>
  );

  const choices = effects.filter((e) => (kind === 'invite' ? e.compat !== 'greet' && !['seal', 'popup', 'ticket'].includes(e.id) : e.compat !== 'invite'));
  const toggleStep = (fx: EffectID) => {
    setSteps((list) => (list.includes(fx) ? list.filter((s) => s !== fx) : list.length >= stepLimit[kind] ? list : sortSteps([...list, fx], greeting.steps)));
    dirty('steps');
  };
  const picker = (
    <>
      <p className={styles.note}>
        Chọn tối đa {stepLimit[kind]} trải nghiệm. Mỗi cái chiếm một màn riêng, {kind === 'greet' ? 'thứ tự do mẫu quyết định, pháo hoa luôn ở cuối.' : 'nằm sau phần thông tin tiệc.'}
      </p>
      <ul className={styles.picker}>
        {choices.map((e) => (
          <li key={e.id}>
            <button type="button" aria-pressed={steps.includes(e.id)} disabled={!steps.includes(e.id) && steps.length >= stepLimit[kind]} onClick={() => toggleStep(e.id)}>
              <img src={art(`thumbs/${e.id}`)} alt="" loading="lazy" />
              <span>{e.name}</span>
              {kind === 'greet' && steps.includes(e.id) && <i>{steps.indexOf(e.id) + 1}</i>}
            </button>
          </li>
        ))}
      </ul>
    </>
  );

  // Trường đã lấy từ thiệp thì không hỏi lại
  const autoKeys = ['name', 'age', 'to', 'from', 'when'];
  const configurable = steps.map((s) => effectOf(s)!).map((e) => ({ effect: e, fields: e.fields.filter((f) => !autoKeys.includes(f.key) && !(e.id === 'letter' && f.key === 'message')) }));
  const configForm = (
    <>
      {!steps.length && <p className={styles.note}>Chưa chọn trải nghiệm nào.</p>}
      {configurable.map(({ effect, fields }) => (
        <fieldset key={effect.id} className={styles.fx}>
          <legend>{effect.name}</legend>
          {!fields.length && <p className={styles.note}>Dùng luôn tên, ảnh và lời nhắn của thiệp.</p>}
          {fields.map((f) => (
            <label key={f.key} className={styles.field}>
              <span>{f.label}</span>
              {f.long ? (
                <textarea rows={2} maxLength={160} placeholder={f.value} value={config[effect.id]?.[f.key] ?? ''} onChange={(e) => { setConfig((c) => ({ ...c, [effect.id]: { ...c[effect.id], [f.key]: e.target.value } })); dirty('config'); }} />
              ) : (
                <input maxLength={60} placeholder={f.value} value={config[effect.id]?.[f.key] ?? ''} onChange={(e) => { setConfig((c) => ({ ...c, [effect.id]: { ...c[effect.id], [f.key]: e.target.value } })); dirty('config'); }} />
              )}
            </label>
          ))}
        </fieldset>
      ))}
    </>
  );

  const chosen = (values.colors ?? '').split(',').filter(Boolean);
  const form =
    kind === 'invite' ? (
      <>
        {section('who', 'Người Được Mừng', values.name ? `${values.name}, ${values.age || '?'} tuổi` : 'Chưa nhập', <>{input('name', 'Tên người được mừng', { max: 40 })}{input('age', 'Tuổi mới', { type: 'number' })}{input('host', 'Người mời', { max: 60 })}</>)}
        {section('party', 'Bữa Tiệc', values.venue || 'Chưa nhập', <><div className={styles.pair}>{input('date', 'Ngày', { type: 'date' })}{input('time', 'Giờ', { type: 'time' })}</div>{input('venue', 'Tên địa điểm')}{input('address', 'Địa chỉ', { max: 160 })}</>)}
        {section('schedule', 'Lịch Trình', `${values.schedule.split('\n').filter((l) => l.trim()).length} mốc`, input('schedule', 'Mỗi dòng một mốc', { rows: 5, hint: 'Ví dụ: 18:15 Khai tiệc. Để trống thì thiệp ẩn phần này.' }))}
        {section('dress', 'Trang Phục', chosen.length ? `${chosen.length} màu` : 'Không yêu cầu', <>{input('dress', 'Lời nhắn về trang phục')}<div className={styles.swatches} role="group" aria-label="Màu gợi ý">{palette.map((color, i) => (<button key={color} type="button" style={{ background: color }} aria-pressed={chosen.includes(color)} aria-label={moodOf(invite.mood).paletteNames[i]} onClick={() => set('colors', (chosen.includes(color) ? chosen.filter((c) => c !== color) : [...chosen, color]).join(','))} />))}</div></>)}
        {section('media', 'Ảnh', values.photo ? 'Đã chọn' : 'Chưa có', photo)}
        {section('texts', 'Lời Trên Thiệp', values.kicker || 'Để trống', <>{input('kicker', 'Câu mở đầu', { max: 50 })}<label className={styles.switch}><input id="f-countdown" type="checkbox" checked={values.countdown !== 'off'} onChange={(e) => set('countdown', e.target.checked ? 'on' : 'off')} />Hiện đồng hồ đếm ngược</label></>)}
        {section('opening', 'Cách Mở Thiệp', effectOf(opening)!.name, (
          <ul className={styles.picker}>
            {(['seal', 'popup'] as const).map((fx) => (
              <li key={fx}>
                <button type="button" aria-pressed={opening === fx} onClick={() => { setOpening(fx); dirty('opening'); }}>
                  <img src={art(`thumbs/${fx}`)} alt="" loading="lazy" />
                  <span>{effectOf(fx)!.name}</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
        {section('steps', 'Hiệu Ứng Thêm', `${steps.length}/${stepLimit.invite}`, picker)}
        {section('config', 'Cấu Hình Hiệu Ứng', steps.length ? 'Tùy chọn' : 'Không có', configForm)}
      </>
    ) : (
      <>
        {section('people', 'Người Gửi & Người Nhận', values.recipient ? `Gửi ${values.recipient}` : 'Chưa nhập', <div className={styles.pair}>{input('sender', 'Người gửi', { max: 40 })}{input('recipient', 'Người nhận', { max: 40 })}</div>)}
        {section('message', 'Lời Nhắn', values.message ? `${values.message.length} ký tự` : 'Chưa viết', input('message', 'Lời chúc của bạn', { rows: 5, max: 400 }))}
        {section('media', 'Ảnh', values.photo ? 'Đã chọn' : 'Chưa có', photo)}
        {section('steps', 'Chuỗi Bất Ngờ', `${steps.length} màn`, picker)}
        {section('config', 'Cấu Hình Hiệu Ứng', 'Tùy chọn', configForm)}
      </>
    );

  const page = kind === 'invite' ? `${root}/invite?c=${id}` : `${root}/greet?g=${id}`;
  const src = `${page}&embed=1&v=${version}${kind === 'invite' && !fromStart ? '&view=card' : ''}${kind === 'greet' && !fromStart ? '&step=0' : ''}`;
  const receive = () => {
    saveDraft(draft);
    router.push(page);
  };
  const list = kind === 'invite' ? inviteConcepts : greetings;

  return (
    <div className={`${base.lab} ${base.paper}`}>
      <Bar />
      <header className={styles.head}>
        <div>
          <h1>{kind === 'invite' ? `Thiệp sinh nhật của ${values.name || '…'}` : `Quà gửi ${values.recipient || '…'}`}</h1>
          <p>Bản thử · không lưu thật</p>
        </div>
        <div className={styles.switcher}>
          <label>
            Loại
            <select value={kind} onChange={(e) => router.replace(`${root}/editor?k=${e.target.value}`)}>
              <option value="invite">Thiệp mời</option>
              <option value="greet">Thiệp chúc</option>
            </select>
          </label>
          <label>
            Mẫu
            <select value={id} onChange={(e) => router.replace(`${root}/editor?k=${kind}&c=${e.target.value}`)}>
              {list.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>
        <button type="button" className={styles.badge} data-ok={!missing.length || undefined} onClick={() => missing.length && focus(missing[0][0])}>
          {missing.length ? `Còn thiếu ${missing.length} mục` : 'Đã đủ thông tin'}
        </button>
        <button type="button" className={`${base.button} ${base.berry} ${styles.receive}`} onClick={receive}>Xem như người nhận</button>
      </header>

      <div className={styles.tabs} role="group" aria-label="Chuyển giữa nội dung và xem trước">
        <button type="button" aria-pressed={tab === 'form'} onClick={() => setTab('form')}>Nội dung</button>
        <button type="button" aria-pressed={tab === 'preview'} onClick={() => setTab('preview')}>Xem trước</button>
      </div>

      <div className={styles.layout} data-tab={tab}>
        <section className={styles.preview} aria-label="Xem trước">
          <div className={styles.tools}>
            <div className={base.toggle} role="group" aria-label="Chế độ xem">
              {([['edit', 'Đang sửa'], ['phone', 'Điện thoại'], ['desktop', 'Máy tính']] as const).map(([key, label]) => (
                <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}>{label}</button>
              ))}
            </div>
            {view === 'edit' ? (
              <label className={styles.switch}><input type="checkbox" checked={editing} onChange={(e) => setEditing(e.target.checked)} />Chạm Để Sửa</label>
            ) : (
              <label className={styles.switch}><input type="checkbox" checked={fromStart} onChange={(e) => setFromStart(e.target.checked)} />{kind === 'invite' ? 'Từ lúc mở thiệp' : 'Từ hộp quà'}</label>
            )}
          </div>
          {view !== 'edit' ? (
            ready && <Device src={src} mode={view} title="Người nhận sẽ thấy thế này" />
          ) : (
            <>
              {editing && (
                <ul className={styles.legend}>
                  <li data-state="ok">Chạm để sửa</li>
                  <li data-state="missing">Còn thiếu</li>
                  <li data-state="empty">Để trống</li>
                </ul>
              )}
              <div className={styles.canvas}>
                {kind === 'invite' ? (
                  <>
                    <Poster concept={{ ...invite, person: values.name, age: Number(values.age) || 0, date: values.date, time: values.time, kicker: values.kicker }} mark={mark} eager />
                    <dl className={styles.facts}>
                      <div><dt>Địa điểm</dt><dd>{mark('venue', values.venue || 'Thêm địa điểm')}</dd></div>
                      <div><dt>Địa chỉ</dt><dd>{mark('address', values.address || 'Thêm địa chỉ')}</dd></div>
                      <div><dt>Trang phục</dt><dd>{mark('dress', values.dress || 'Không yêu cầu')}</dd></div>
                    </dl>
                  </>
                ) : (
                  <>
                    <GreetCover greeting={greeting} message={values.message} />
                    <dl className={styles.facts}>
                      <div><dt>Từ</dt><dd>{mark('sender', values.sender || 'Tên của bạn')}</dd></div>
                      <div><dt>Đến</dt><dd>{mark('recipient', values.recipient || 'Tên người nhận')}</dd></div>
                      <div><dt>Lời nhắn</dt><dd>{mark('message', values.message || 'Viết lời chúc')}</dd></div>
                    </dl>
                    <ol className={styles.story} aria-label="Người nhận sẽ lần lượt thấy">
                      {steps.map((s) => (
                        <li key={s}>
                          <img src={art(`thumbs/${s}`)} alt="" />
                          <span>{effectOf(s)!.name}</span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </div>
            </>
          )}
        </section>

        <div className={styles.form} style={{ '--count': missing.length } as CSSProperties}>
          {missing.length > 0 && (
            <div className={styles.todo}>
              <p>Cần điền trước khi xuất bản</p>
              {missing.map(([key, label]) => (
                <button key={key} type="button" onClick={() => focus(key)}>{label}</button>
              ))}
              <button type="button" className={styles.fill} onClick={() => Object.entries(sample[kind]).forEach(([key, value]) => !values[key]?.trim() && set(key, value))}>Điền dữ liệu mẫu</button>
            </div>
          )}
          {form}
          <p className={styles.note}>Trình sửa giữ đúng cách làm hiện tại: chọn mẫu, điền trường có sẵn, đổi ảnh. Không kéo thả hay đổi vị trí thành phần.</p>
        </div>
      </div>
    </div>
  );
}
function Route() {
  const params = useSearchParams();
  const kind: Kind = params.get('k') === 'greet' ? 'greet' : 'invite';
  const concept = params.get('c') ?? (kind === 'greet' ? greetings[0].id : 'noTung');
  return <Editor key={`${kind}-${concept}`} kind={kind} conceptID={concept} asked={params.get('fx')} />;
}
export default function EditorPage() {
  return (
    <Suspense>
      <Route />
    </Suspense>
  );
}
