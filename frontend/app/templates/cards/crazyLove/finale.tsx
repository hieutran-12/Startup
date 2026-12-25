'use client';
import { type CSSProperties, type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { Bear, EditList, Pic, Reveal, Scene, Shower, delay, listOf, winOf } from './parts';
import { type ScreenProps, type Words, useTimers } from '../journey/hooks';
import { buzz, chimeSound, stampSound, wrongSound } from './sound';
import { Typed, useBeats } from '../party/kit';
import { Burst } from '../journey/Burst';
import { daysSince } from '../kit';
// Màn khóa tim: mật khẩu do w.d.lock kiểm tra (máy chủ), không có khóa thì chìa vàng mở luôn
export function HeartLock({ w, still, next }: ScreenProps) {
  const { lock } = w.d;
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const [misses, setMisses] = useState(0);
  const [failure, setFailure] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [heart, setHeart] = useState<[number, number]>([0.5, 0.4]);
  const alive = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  const later = useTimers();
  const ID = useId();
  const teases = listOf(w, 'T44');
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const unlock = () => {
    const win = box.current && winOf(box.current);
    setOpen(true);
    if (win && box.current) {
      const rect = box.current.getBoundingClientRect();
      setHeart([(rect.left + rect.width / 2) / win.innerWidth, (rect.top + rect.height / 2) / win.innerHeight]);
      stampSound(win);
      buzz(win, [40, 50, 90]);
      later(() => chimeSound(win), 420);
    }
    later(next, still ? 900 : 2900);
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!lock || busy || open || !answer.trim()) return;
    setBusy(true);
    setFailure(null);
    const result = await lock.open(answer.trim());
    if (!alive.current) return;
    setBusy(false);
    if (result === true) return unlock();
    if (box.current) wrongSound(winOf(box.current));
    if (typeof result === 'string') return setFailure(result);
    if (box.current) buzz(winOf(box.current), [60, 40, 60]);
    setMisses((n) => n + 1);
  };
  const tease = failure ?? (misses > 0 && teases.length ? teases[(misses - 1) % teases.length] : null);
  return (
    <Scene name="lock" data-open={open || undefined}>
      <h2 className="cl-title cl-big">
        <Reveal w={w} name="T41" from={0.1} />
      </h2>
      <div ref={box} className="cl-vault pt-pop" style={delay(0.3)}>
        <span className="cl-halo" />
        <span key={misses} className="cl-vaultIn" data-wrong={(misses > 0 && !open) || undefined}>
          <Pic name="lockHeart" className="cl-bigHeart" />
          <span className="cl-padlock">
            <Pic name="shackle" className="cl-shackle" />
            <Pic name="lockBody" className="cl-lockBody" />
          </span>
          <Pic name="key" className="cl-key" />
        </span>
        {(misses > 0 || failure) && !open && <Bear pose="shrug" className="cl-helpless" />}
      </div>
      {(lock || w.edit) && (
        <form className="cl-panel cl-form pt-up" style={delay(0.5)} onSubmit={(e) => void submit(e)}>
          <p className="cl-tease" role="status" data-on={!!tease || undefined}>
            {tease ?? (
              <>
                <b>{w.say('T45')}:</b> {lock?.hint ?? 'Gợi ý đặt ở mục Khóa Trái Tim'}
              </>
            )}
          </p>
          <label htmlFor={ID} className="pt-sr">
            {w.t('T42')}
          </label>
          <input id={ID} className="cl-input" value={answer} maxLength={100} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder={w.t('T42')} readOnly={w.edit} onChange={(e) => setAnswer(e.currentTarget.value)} />
          {tease && lock && (
            <p className="cl-note">
              <b>{w.t('T45')}:</b> {lock.hint}
            </p>
          )}
          {w.edit && <p className="cl-note">{w.say('T42')}</p>}
          <button type="submit" className="jn-button cl-button" disabled={busy || open || (!answer.trim() && !w.edit)} data-busy="">
            {busy ? 'Đang thử...' : w.say('T43')}
          </button>
          {lock?.trial && <p className="cl-note">Bản xem thử: nhập gì cũng mở được.</p>}
          <EditList w={w} name="T44" />
        </form>
      )}
      {(!lock || w.edit) && (
        <button type="button" className="jn-button cl-button pt-up" style={delay(0.5)} disabled={open} data-busy="" onClick={() => !w.edit && unlock()}>
          {w.say('T46')}
        </button>
      )}
      {open && !still && <Shower burst={{ heartGold: 16, heartRed: 14, heartPink: 14, petal: 20 }} origin={heart} power={1.1} />}
    </Scene>
  );
}
const photosIn = ({ d }: Words) => [...(d.cover && !d.shots.some((shot) => shot.src === d.cover) ? [{ ID: 'cover', src: d.cover, caption: '' }] : []), ...d.shots.filter((shot) => shot.src)];
export function SecretLetter({ w, still, next }: ScreenProps) {
  const { d } = w;
  const [skipped, setSkipped] = useState(false);
  const text = d.message.trim();
  const quick = still || skipped || w.edit;
  // Thư dài vẫn viết xong trong khoảng mười bốn giây
  const speed = Math.max(8, Math.min(46, 14000 / Math.max(1, text.length)));
  const beat = useBeats([1300, 1300 + text.length * speed + 400, 1300 + text.length * speed + 1300], true, quick);
  const photo = photosIn(w)[0];
  return (
    <Scene name="letter">
      <h2 className="cl-title">
        <Reveal w={w} name="T47" />
      </h2>
      <article className="cl-paper cl-note1" onClick={() => setSkipped(true)}>
        <div className="cl-sheet">
          <p className="cl-to">
            {w.say('T48')} {w.fill('card:recipient', d.recipient, 'Người Nhận', 'missing')},
          </p>
          {(photo || w.edit) && (
            <span className="cl-polaroid" data-edit={w.edit ? 'media' : undefined}>
              {photo ? <img src={photo.src} alt="Ảnh hai người" /> : <small>Thêm ảnh hai bạn (không bắt buộc)</small>}
            </span>
          )}
          <div className="cl-text pt-wrap">{w.edit ? w.fill('card:message', d.message, 'Chạm Để Viết Lời Yêu Thương', 'missing') : beat >= 1 && <Typed key={String(quick)} text={text} still={quick} speed={speed} />}</div>
          <footer className="cl-from" data-on={beat >= 2 || undefined}>
            <span>{w.say('T49')}</span>
            <b className="cl-sign">{w.fill('card:sender', d.sender, 'Người Gửi', 'missing')}</b>
            <Pic name="heartRed" />
          </footer>
        </div>
      </article>
      <button type="button" className="jn-button cl-button cl-late" data-on={beat >= 3 || undefined} onClick={next}>
        {w.say('T50')}
      </button>
    </Scene>
  );
}
type Told = { ok: string } | null;
async function hand(data: ShareData, copy: string, done: string): Promise<Told> {
  try {
    if (navigator.share) {
      await navigator.share(data);
      return null;
    }
    await navigator.clipboard.writeText(copy);
    return { ok: done };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') return null;
    try {
      await navigator.clipboard.writeText(copy);
      return { ok: done };
    } catch {
      return { ok: 'Chưa sao chép được. Bạn thử lại giúp mình nhé.' };
    }
  }
}
export function Finale({ w, still, next }: ScreenProps) {
  const { d } = w;
  const photos = photosIn(w);
  const replies = listOf(w, 'T56');
  const [zoom, setZoom] = useState<string | null>(null);
  const [thanks, setThanks] = useState<string | null>(null);
  const [told, setTold] = useState<Told>(null);
  const later = useTimers();
  const days = d.togetherSince && !w.edit ? daysSince(d.togetherSince, Date.now()) : 0;
  const share = async () => setTold(await hand({ title: document.title, text: `${w.t('T51')} 💌`, url: window.location.href }, window.location.href, 'Đã sao chép đường dẫn thiệp. Dán vào tin nhắn là gửi được ngay.'));
  const reply = async () => {
    const text = (thanks ?? '').trim();
    if (!text) return;
    const result = await hand({ text }, text, `Đã sao chép lời cảm ơn. Dán vào tin nhắn gửi ${d.sender || 'người ấy'} nhé.`);
    setTold(result);
    later(() => setThanks(null), 0);
  };
  return (
    <Scene name="final">
      {!still && !w.edit && <Burst kind="fireworks" waves={9} />}
      {!still && !w.edit && <Shower rain={{ heartRed: 18, heartPink: 18, heartBlush: 14, heartGold: 8 }} seconds={9} up />}
      <h2 className="cl-title cl-big">
        <Reveal w={w} name="T51" from={0.2} />
      </h2>
      <p className="cl-wish pt-up pt-wrap" style={delay(0.9)}>
        {w.say('T52')}
      </p>
      {(days > 0 || w.edit) && (
        <p className="cl-days pt-up" style={delay(1.2)}>
          {w.say('T57')} <b>{w.fill('card:togetherSince', d.togetherSince ? daysSince(d.togetherSince, Date.now()).toLocaleString('vi-VN') : '', 'Chọn Ngày', 'empty')}</b> ngày
        </p>
      )}
      {(photos.length > 0 || w.edit) && (
        <div className="cl-album pt-up" style={delay(1.3)} data-edit={w.edit ? 'media' : undefined} data-many={photos.length > 3 || undefined}>
          {photos.length ? (
            photos.slice(0, 12).map((shot, i) => (
              <button key={shot.ID || shot.src} type="button" className="cl-polaroid" style={{ '--i': i } as CSSProperties} aria-label={`Xem ảnh ${i + 1}`} onClick={() => !w.edit && setZoom(shot.src)}>
                <img src={shot.src} alt="" />
              </button>
            ))
          ) : (
            <small>Thêm ảnh kỷ niệm (không bắt buộc)</small>
          )}
        </div>
      )}
      <Bear pose="hug" className="cl-hugger" />
      <div className="cl-foot">
        {told && (
          <p className="cl-told" role="status">
            {told.ok}
          </p>
        )}
        <button type="button" className="jn-button cl-button" onClick={() => !w.edit && setThanks(replies[0] ?? '')}>
          {w.say('T54')}
        </button>
        <div className="cl-pair">
          <button type="button" className="jn-button cl-soft" onClick={() => !w.edit && void share()}>
            {w.say('T55')}
          </button>
          <button type="button" className="jn-button cl-soft" onClick={next}>
            {w.say('T53')}
          </button>
        </div>
        <EditList w={w} name="T56" />
      </div>
      {thanks !== null && (
        <div className="cl-veil pt-in" onClick={(e) => e.target === e.currentTarget && setThanks(null)}>
          <div className="cl-panel cl-reply pt-pop" role="dialog" aria-modal="true" aria-label={w.t('T54')}>
            <h3 className="cl-sub">{w.t('T54')}</h3>
            {replies.map((line) => (
              <button key={line} type="button" className="cl-answer" data-on={thanks === line || undefined} onClick={() => setThanks(line)}>
                {line}
              </button>
            ))}
            <textarea className="cl-input" rows={3} maxLength={300} value={thanks} aria-label="Lời cảm ơn của bạn" onChange={(e) => setThanks(e.currentTarget.value)} />
            <button type="button" className="jn-button cl-button" disabled={!thanks.trim()} data-busy="" onClick={() => void reply()}>
              Gửi {d.sender ? `cho ${d.sender}` : 'ngay'}
            </button>
            <button type="button" className="cl-link" onClick={() => setThanks(null)}>
              Để sau
            </button>
          </div>
        </div>
      )}
      {zoom && (
        <button type="button" className="cl-veil cl-zoom pt-in" aria-label="Đóng ảnh" onClick={() => setZoom(null)}>
          <img src={zoom} alt="Ảnh kỷ niệm" />
        </button>
      )}
    </Scene>
  );
}
