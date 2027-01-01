'use client';
import { type GiftAccount, type GiftSide, bankName, bankNote, maxNote, plainName, transferCode } from './VietQR';
import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Book, GuestCard } from './book';
import { isIOS } from '@/app/_components/shared';
import { maxPeople, tidy } from './text';
import type { GuestTone } from './tone';
export type Couple = { groom: string; bride: string; date: string | null; time: string };
type Account = GiftAccount & { side: GiftSide };
type BlocksProps = { tone: GuestTone; couple: Couple; card: GuestCard | null; book: Book };
const sampleAccounts: Account[] = [
  { side: 'groom', BIN: '970436', number: '0000000000', holder: 'PHAN GIA KHANH' },
  { side: 'bride', BIN: '970407', number: '0000000000', holder: 'PHAM QUYNH ANH' },
];
const maxWish = 500;
const shownWishes = 3;
const openMs = 700;
const quickWishes = ['Trăm Năm Hạnh Phúc!', 'Mãi Nắm Tay Nhau Nhé!', 'Sớm Có Tin Vui Nha!'];
const giftNotes = ['Chúc Trăm Năm Hạnh Phúc', 'Chúc Mừng Hạnh Phúc', 'Mừng Ngày Vui Hai Bạn'];
const maxDigits = 9;
const drawMs = 160;
const sideName: Record<GiftSide, string> = { groom: 'Nhà Trai', bride: 'Nhà Gái' };
const shortDay = (ISO: string) => new Date(ISO).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).replaceAll('/', '.');
const Seal = ({ className = '' }: { className?: string }) => <span className={`gbSeal ${className}`} aria-hidden="true" />;
const vnDay = (time: number) => new Date(time + 7 * 3600000).toISOString().slice(0, 10);
function Block({ title, target, children }: { title: string; target?: string; children: ReactNode }) {
  const ID = useId();
  return (
    <section className="gbBlock" aria-labelledby={ID} data-edit={target}>
      <h2 id={ID} className="gbBand">
        {title}
      </h2>
      {children}
    </section>
  );
}
function GuestSignBook({ couple, guestName, book, canCome, canWish }: { couple: Couple; guestName: string; book: Book; canCome: boolean; canWish: boolean }) {
  const { wishes, hasMore, mine, coming: comers } = book;
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState<string | null>(null);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [people, setPeople] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const [nameless, setNameless] = useState(false);
  const [busy, setBusy] = useState(false);
  const [signed, setSigned] = useState(false);
  const [all, setAll] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const ID = useId();
  const name = typed ?? mine?.name ?? guestName;
  const coming = canCome && (picked ?? mine?.coming ?? false);
  const count = people ?? Math.max(1, mine?.people ?? 1);
  const total = new Set([...comers, ...wishes.map((wish) => wish.name)]).size;
  const written = wishes.filter((wish) => wish.text);
  const visitors = [...new Set(wishes.filter((wish) => !wish.text && !comers.includes(wish.name)).map((wish) => wish.name))];
  const touch = () => {
    setProblem(null);
    setNameless(false);
    setSigned(false);
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const own = tidy(name);
    if (!own) {
      setNameless(true);
      setProblem('Ghi Tên Của Bạn Nhé');
      nameRef.current?.focus();
      return;
    }
    const wish = text.trim();
    const changed = coming || !!mine?.coming;
    if (!coming && !changed && !canWish) return setProblem('Đánh Dấu Sẽ Đến Rồi Ghi Vào Sổ Nhé');
    if (!changed && !wish && [...comers, ...wishes.map((item) => item.name)].includes(own)) return setSigned(true);
    setBusy(true);
    let error = changed && canCome ? await book.sendReply({ name: own, coming, people: coming ? count : 0, isPublic: true }) : null;
    if (!error && canWish && (wish || !changed)) error = await book.sendWish({ name: own, text: wish });
    setBusy(false);
    setProblem(error);
    if (error) return;
    setTyped(own);
    setText('');
    setSigned(true);
  };
  const showAll = async () => {
    const error = hasMore ? await book.loadAll() : null;
    setProblem(error);
    if (!error) setAll(true);
  };
  return (
    <div className="gbGuests" data-open={open}>
      <button type="button" className="gbCover" aria-expanded={open} aria-controls={`${ID}pages`} onClick={() => setOpen(!open)}>
        <Seal className="gbCoverSeal" />
        <span className="gbCoverNames">
          {couple.groom} & {couple.bride}
        </span>
        <span className="gbCoverHint">{open ? 'Gấp Sổ Lại' : total ? `${total}${hasMore ? '+' : ''} Khách Đã Ghi Tên` : 'Chạm Để Ghi Tên'}</span>
      </button>
      <div className="gbPages" id={`${ID}pages`} inert={!open}>
        <div>
          <form className="gbWrite" onSubmit={(e) => void submit(e)} noValidate>
            <label className="gbField" htmlFor={`${ID}name`}>
              <span>Tên Của Bạn</span>
              <input
                ref={nameRef}
                id={`${ID}name`}
                value={name}
                maxLength={60}
                autoComplete="name"
                aria-invalid={nameless || undefined}
                onChange={(e) => {
                  setTyped(e.target.value);
                  touch();
                }}
              />
            </label>
            {canCome && (
              <div className="gbCome">
                <label>
                  <input
                    type="checkbox"
                    checked={coming}
                    onChange={(e) => {
                      setPicked(e.target.checked);
                      touch();
                    }}
                  />
                  <span>Tôi Sẽ Đến</span>
                </label>
                {coming && (
                  <div role="group" aria-label="Số Người Đến">
                    <button type="button" aria-label="Bớt Một Người" disabled={count <= 1} onClick={() => { setPeople(count - 1); touch(); }}>
                      −
                    </button>
                    <output aria-live="polite">{count} Người</output>
                    <button type="button" aria-label="Thêm Một Người" disabled={count >= maxPeople} onClick={() => { setPeople(count + 1); touch(); }}>
                      +
                    </button>
                  </div>
                )}
              </div>
            )}
            {canWish && (
              <>
                <textarea aria-label="Lời Chúc" rows={2} maxLength={maxWish} value={text} placeholder="Lời Chúc (Nếu Muốn)" onChange={(e) => {
                    setText(e.target.value);
                    touch();
                  }} />
                {!text && (
                  <div className="gbQuick" role="group" aria-label="Câu Chúc Gợi Ý">
                    {quickWishes.map((wish) => (
                      <button key={wish} type="button" onClick={() => {
                          setText(wish);
                          touch();
                        }}>
                        {wish}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
            <button type="submit" className="gbButton" disabled={busy}>
              {busy ? 'Đang Ghi...' : 'Ghi Vào Sổ'}
            </button>
            <p className={problem ? 'gbError' : 'gbThanks'} role="status">
              {problem ?? (signed ? 'Cảm Ơn Bạn!' : '')}
            </p>
          </form>
          {comers.length > 0 && (
            <p className="gbNames">
              <b>Sẽ Đến</b>
              {comers.join(' · ')}
            </p>
          )}
          {visitors.length > 0 && (
            <p className="gbNames">
              <b>Đã Ghé Xem</b>
              {visitors.join(' · ')}
            </p>
          )}
          {written.length > 0 && (
            <ul className="gbWishes">
              {(all ? written : written.slice(0, shownWishes)).map((wish) => (
                <li key={wish.ID}>
                  <p>{wish.text}</p>
                  <span>
                    <b>{wish.name}</b> · {shortDay(wish.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {!all && (hasMore || written.length > shownWishes) && (
            <button type="button" className="gbLink" onClick={() => void showAll()}>
              Xem Tất Cả
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
const showPrice = (amount: number) => `${amount.toLocaleString('vi-VN')} đ`;
async function drawQR(code: string, lines: string[], side: GiftSide) {
  const { default: QRCode } = await import('qrcode');
  const mark = document.createElement('canvas');
  await QRCode.toCanvas(mark, code, { margin: 0, width: 720, errorCorrectionLevel: 'M', color: { dark: '#1a0508', light: '#ffffff' } });
  const [holder = '', number = '', ...rest] = lines;
  const sheet = document.createElement('canvas');
  sheet.width = 900;
  sheet.height = 1080 + rest.length * 60;
  const pen = sheet.getContext('2d');
  if (!pen) throw new Error('QR');
  pen.fillStyle = '#ffffff';
  pen.fillRect(0, 0, sheet.width, sheet.height);
  pen.drawImage(mark, 90, 90, 720, 720);
  pen.fillStyle = '#1a0508';
  pen.textAlign = 'center';
  for (const [text, font, y] of [[holder, '600 44px', 900], [number, '600 56px', 980], ...rest.map((line, i) => [line, '400 38px', 1050 + i * 60] as const)] as const) {
    pen.font = `${font} "Be Vietnam Pro", sans-serif`;
    pen.fillText(text, sheet.width / 2, y, 800);
  }
  const blob = await new Promise<Blob | null>((done) => sheet.toBlob(done, 'image/png'));
  if (!blob) throw new Error('QR');
  return { code, preview: mark.toDataURL('image/png'), file: new File([blob], `QRMungCuoiNha${side === 'groom' ? 'Trai' : 'Gai'}.png`, { type: 'image/png' }) };
}
function GiftEnvelope({ couple, accounts, giver, canPrice }: { couple: Couple; accounts: Account[]; giver: string; canPrice: boolean }) {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<GiftSide>(accounts[0]?.side ?? 'groom');
  const [typed, setTyped] = useState<string | null>(null);
  const [digits, setDigits] = useState('');
  const [QR, setQR] = useState<Awaited<ReturnType<typeof drawQR>> | null>(null);
  const [status, setStatus] = useState('');
  const envelope = useRef<HTMLDivElement>(null);
  const ID = useId();
  const account = accounts.find((item) => item.side === side) ?? accounts[0];
  const isDemo = accounts === sampleAccounts;
  const signed = giver && plainName(`${giver} Mừng Cưới`).length <= maxNote ? `${giver} Mừng Cưới` : giver || 'Mừng Cưới';
  const text = typed ?? signed;
  const note = bankNote(text);
  const amount = canPrice ? Number(digits) : 0;
  const code = !account ? '' : isDemo ? 'https://ketduyen.me' : transferCode(account, { note, amount, once: !!note || amount > 0 });
  const lines = account ? [account.holder, account.number, bankName(account.BIN), ...(note ? [note] : []), ...(amount ? [showPrice(amount)] : [])].join('\n') : '';
  const ready = QR?.code === code ? QR : null;
  const drawn = useRef(false);
  useEffect(() => {
    if (!open || !code) return;
    let alive = true;
    const timer = window.setTimeout(() => {
      drawn.current = true;
      drawQR(code, lines.split('\n'), side)
        .then((image) => alive && setQR(image))
        .catch(() => alive && setStatus('Chưa Tạo Được Mã QR, Hãy Chép Số Tài Khoản Bên Dưới'));
    }, drawn.current ? drawMs : 0);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [open, code, lines, side]);
  if (!account) return null;
  const toggle = () => {
    setOpen(!open);
    if (open) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.setTimeout(() => envelope.current?.scrollIntoView({ block: 'start', behavior }), openMs);
  };
  const canShare = !!ready && !!navigator.canShare?.({ files: [ready.file] });
  const onlyShare = canShare && isIOS();
  const share = async () => {
    if (!ready) return;
    try {
      await navigator.share({ files: [ready.file] });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setStatus('Chưa Mở Được, Hãy Nhấn Giữ Vào Mã QR Để Lưu');
    }
  };
  const save = () => {
    if (!ready) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(ready.file);
    link.download = ready.file.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    setStatus('Đã Tải Ảnh, Nếu Không Thấy Hãy Nhấn Giữ Vào Mã QR');
  };
  const copy = (value: string, name: string) =>
    navigator.clipboard.writeText(value).then(
      () => setStatus(`Đã Chép ${name}`),
      () => setStatus(`Chưa Chép Được, Hãy Nhấn Giữ Vào ${name}`),
    );
  const write = (value: string) => {
    setTyped(value);
    setStatus('');
  };
  const copies: [string, string, string][] = [['Số Tài Khoản', account.number, account.number], ...(note ? [['Nội Dung', note, note] as [string, string, string]] : []), ...(amount ? [['Số Tiền', showPrice(amount), String(amount)] as [string, string, string]] : [])];
  return (
    <div className="gbGift">
      <p className="gbGiftLead">
        Bạn Đến Là Món Quà Quý Nhất.
        <br />
        Nếu Ở Xa, Bạn Có Thể Gửi Lời Mừng Tại Đây.
      </p>
      <div className="gbEnvelope" data-open={open} ref={envelope}>
        <div className="gbSlip" id={`${ID}slip`} inert={!open}>
          <div>
            {accounts.length > 1 && (
              <div className="gbSides" role="group" aria-label="Gửi Mừng Cho">
                {accounts.map((item) => (
                  <button key={item.side} type="button" aria-pressed={item === account} onClick={() => {
                      setSide(item.side);
                      setStatus('');
                    }}>
                    {sideName[item.side]}
                  </button>
                ))}
              </div>
            )}
            <div className="gbGiftForm">
              <label className="gbField">
                <span>Lời Chúc, Viết Trước Khi Quét Mã Nhé</span>
                <input value={text} maxLength={60} autoComplete="off" enterKeyHint="done" onFocus={(e) => typed === null && e.currentTarget.select()} onChange={(e) => write(e.target.value)} />
              </label>
              {plainName(text).length > maxNote && <p className="gbHint">Ngân Hàng Chỉ Nhận {maxNote} Ký Tự Nên Lời Chúc Được Rút Ngắn Như Bên Dưới</p>}
              <div className="gbQuick" role="group" aria-label="Lời Chúc Gợi Ý">
                {(giver ? [signed, ...giftNotes] : giftNotes).map((wish) => (
                  <button key={wish} type="button" aria-pressed={text === wish} onClick={() => write(wish)}>
                    {wish}
                  </button>
                ))}
              </div>
              {canPrice && (
                <label className="gbField gbPrice">
                  <span>Số Tiền (Nếu Muốn)</span>
                  <input value={digits && Number(digits).toLocaleString('vi-VN')} inputMode="numeric" autoComplete="off" enterKeyHint="done" onChange={(e) => {
                      setDigits(e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, maxDigits));
                      setStatus('');
                    }} />
                  <i aria-hidden="true">đ</i>
                </label>
              )}
            </div>
            <div className="gbQR" data-stale={!ready}>
              {QR && <img src={QR.preview} alt={`Mã QR Chuyển Khoản Cho ${account.holder}`} width={220} height={220} />}
            </div>
            <p className="gbHolder">
              <b>{account.holder}</b>
              {bankName(account.BIN)}
            </p>
            <ul className="gbCopies">
              {copies.map(([name, shown, value]) => (
                <li key={name}>
                  <p>
                    {name}
                    <b>{shown}</b>
                  </p>
                  <button type="button" aria-label={`Chép ${name}`} onClick={() => void copy(value, name)}>
                    Chép
                  </button>
                </li>
              ))}
            </ul>
            <div className="gbGiftActions">
              <button type="button" className="gbButton" disabled={!ready} onClick={() => (onlyShare ? void share() : save())}>
                {onlyShare ? 'Lưu & Chia Sẻ Ảnh QR' : 'Lưu Ảnh QR'}
              </button>
              {canShare && !onlyShare && (
                <button type="button" className="gbOutline" onClick={() => void share()}>
                  Chia Sẻ
                </button>
              )}
            </div>
            <p className="gbNote" role="status">
              {status || (isDemo ? 'Mã Và Số Tài Khoản Này Chỉ Là Mẫu' : 'Dùng Một Điện Thoại? Lưu Ảnh Rồi Chọn Ảnh Đó Trong Phần Quét QR Của Ngân Hàng')}
            </p>
            {!isDemo && <p className="gbNote">Kiểm Tra Đúng Người Nhận & Số Tiền Trước Khi Xác Nhận Nhé</p>}
          </div>
        </div>
        <button type="button" className="gbPocket" aria-expanded={open} aria-controls={`${ID}slip`} onClick={toggle}>
          <span className="gbPocketNames">
            {couple.groom} & {couple.bride}
          </span>
          <span className="gbPocketHint">{open ? 'Cất Phong Bao' : 'Chạm Để Mở'}</span>
        </button>
        <span className="gbFlap" aria-hidden="true" />
        <span className="gbWax" aria-hidden="true" />
      </div>
    </div>
  );
}
const accountsOf = ({ gifts, side }: GuestCard): Account[] => (side === 'bride' ? (['bride', 'groom'] as const) : (['groom', 'bride'] as const)).flatMap((key) => (gifts[key] ? [{ side: key, ...gifts[key] }] : []));
export function GuestBlocks({ tone, couple, card, book }: BlocksProps) {
  const accounts = useMemo(() => (card ? accountsOf(card) : sampleAccounts), [card]);
  const style = { '--gbInk': tone.ink, '--gbBand': tone.band, '--gbOnBand': tone.onBand, '--gbPaper': tone.paper, '--gbText': tone.text, '--gbSealURL': `url(${tone.seal})`, '--gbLight': tone.light || undefined } as CSSProperties;
  const name = card?.guestName ?? '';
  const target = (part: string) => (card?.edit ? `guestbook:${part}` : undefined);
  const over = !!card?.live && !!card.lastDay && card.lastDay < vnDay(Date.now());
  const showReplies = !tone.hasForm && (!card || (card.showReplies === true && !over));
  const showWishes = !card || card.showWishes;
  if (!showReplies && !showWishes && !accounts.length && !card?.edit) return null;
  return (
    <div className="gbRoot" style={style} data-dark={!!tone.light} data-band={tone.hasBand} data-clear={tone.clear}>
      <link rel="stylesheet" href="/templates/styles/GuestBlocks.css" />
      {(showReplies || showWishes) && (
        <Block title="Sổ Lưu Bút" target={target('wishes')}>
          <GuestSignBook couple={couple} guestName={name} book={book} canCome={showReplies} canWish={showWishes} />
        </Block>
      )}
      {accounts.length > 0 ? (
        <Block title="Hộp Mừng Cưới" target={target('gifts')}>
          <GiftEnvelope couple={couple} accounts={accounts} giver={book.mine?.name ?? name} canPrice={!!card?.giftAmount} />
        </Block>
      ) : (
        card?.edit && (
          <Block title="Hộp Mừng Cưới" target={target('gifts')}>
            <p className="gbNone">Chưa Có Tài Khoản Nhận Mừng. Chạm Vào Đây Để Thêm, Khách Sẽ Không Thấy Mục Này Khi Còn Trống</p>
          </Block>
        )
      )}
    </div>
  );
}