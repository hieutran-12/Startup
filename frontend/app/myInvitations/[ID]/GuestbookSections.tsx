'use client';
import { type GiftAccount, type GiftSide, bankName, banks, plainName, transferCode } from '@/app/templates/guest/VietQR';
import { IconDownload, IconEye, IconEyeOff, IconPhotoUp, IconRefresh, IconTrash } from '@tabler/icons-react';
import { Choice, Panel, Toggle } from '@/app/_components/Controls';
import { Alert, Button, Select, Skeleton, TextInput } from '@mantine/core';
import { type ChangeEvent, type FormEvent, useCallback, useEffect, useId, useRef, useState } from 'react';
import { getErrorMessage, request, useConfirm } from '@/app/_components/shared';
import type { ContentPatch, InvitationDTO } from '@/app/invitation/API';
import { accountFrom, readQR } from '@/app/templates/guest/readQR';
import { useTone } from '@/app/templates/guest/tone';
import styles from './GuestbookSections.module.css';
import QRCode from 'qrcode';
type Reply = { ID: string; name: string; coming: boolean; people: number; updatedAt: string };
type Wish = { ID: string; name: string; text: string; hidden: boolean; createdAt: string };
type Guestbook = { replies: Reply[]; wishes: Wish[] };
type Filter = 'all' | 'coming' | 'absent';
type Save = (content: ContentPatch) => Promise<string | null>;
type Run = (work: () => Promise<Guestbook>) => Promise<void>;
type ListProps = { data: Guestbook | null; busy: boolean; run: Run; reload: () => void; invitationID: string };
const service = {
  get: (ID: string, signal?: AbortSignal) => request<Guestbook>(`/invitations/${ID}/guestbook`, { signal }).then((r) => r.data),
  removeReply: (ID: string, replyID: string) => request<void>(`/invitations/${ID}/guestbook/replies/${encodeURIComponent(replyID)}`, { method: 'DELETE' }),
  hideWish: (ID: string, wishID: string, hidden: boolean) => request<Wish>(`/invitations/${ID}/guestbook/wishes/${wishID}`, { method: 'PATCH', body: { hidden } }),
};
const filters: [Filter, string][] = [['all', 'Tất Cả'], ['coming', 'Sẽ Đến'], ['absent', 'Không Đến']];
const sides: [GiftSide, string][] = [['groom', 'Nhà Trai'], ['bride', 'Nhà Gái']];
const shownRows = 8;
const emptyAccount: GiftAccount = { BIN: '', number: '', holder: '' };
const two = (value: number) => String(value).padStart(2, '0');
const when = (ISO: string) => {
  const at = new Date(ISO);
  return `${two(at.getDate())}.${two(at.getMonth() + 1)} · ${two(at.getHours())}:${two(at.getMinutes())}`;
};
const cell = (value: string | number) => `"${String(value).replace(/^([=+\-@])/, "'$1").replaceAll('"', '""')}"`;
function downloadList({ replies, wishes }: Guestbook) {
  const rows = [['Tên Khách', 'Trả Lời', 'Số Người', 'Lúc', 'Lời Chúc'], ...replies.map((reply) => [reply.name, reply.coming ? 'Sẽ Đến' : 'Không Đến', reply.people, when(reply.updatedAt), '']), ...wishes.map((wish) => [wish.name, '', '', when(wish.createdAt), wish.text])];
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([`\uFEFF${rows.map((row) => row.map(cell).join(',')).join('\r\n')}`], { type: 'text/csv;charset=utf-8' }));
  link.download = 'KhachTraLoi.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
function More({ total, all, onAll }: { total: number; all: boolean; onAll: () => void }) {
  if (all || total <= shownRows) return null;
  return (
    <Button variant="outline" onClick={onAll}>
      Xem Tất Cả {total}
    </Button>
  );
}
function Replies({ data, busy, run, reload, invitationID }: ListProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [all, setAll] = useState(false);
  const confirm = useConfirm();
  if (!data) return <Skeleton h={180} radius="md" />;
  const coming = data.replies.filter((reply) => reply.coming);
  const people = coming.reduce((sum, reply) => sum + reply.people, 0);
  const absent = data.replies.length - coming.length;
  const shown = data.replies.filter((reply) => filter === 'all' || reply.coming === (filter === 'coming'));
  const remove = async (reply: Reply) => {
    if (!(await confirm({ title: `Xóa ${reply.name} Khỏi Danh Sách?`, message: 'Số Người Sẽ Đến Được Tính Lại, Tên Này Cũng Biến Mất Khỏi Sổ Trên Thiệp', confirmLabel: 'Xóa', color: 'red' }))) return;
    await run(async () => {
      await service.removeReply(invitationID, reply.ID);
      return service.get(invitationID);
    });
  };
  return (
    <>
      <div className={styles.total}>
        <strong key={people}>{people}</strong>
        <p>
          <b>Người Sẽ Đến</b>
          <span>
            {coming.length} Khách Đã Báo{absent > 0 && `, ${absent} Không Đến`}
          </span>
        </p>
        <Button variant="outline" disabled={busy} leftSection={<IconRefresh size={18} aria-hidden="true" />} onClick={reload}>
          Làm Mới
        </Button>
        <Button variant="outline" disabled={!data.replies.length && !data.wishes.length} leftSection={<IconDownload size={18} aria-hidden="true" />} onClick={() => downloadList(data)}>
          Tải Danh Sách
        </Button>
      </div>
      {absent > 0 && <Choice label="Lọc Khách" options={filters} value={filter} onChange={setFilter} />}
      <ul className={styles.list}>
        {(all ? shown : shown.slice(0, shownRows)).map((reply) => (
          <li key={reply.ID}>
            <div>
              <b>{reply.name}</b>
              <span>{when(reply.updatedAt)}</span>
            </div>
            <span className={styles.answer} data-coming={reply.coming}>
              {reply.coming ? `${reply.people} Người` : 'Không Đến'}
            </span>
            <button type="button" className={`${styles.quiet} ${styles.danger}`} disabled={busy} onClick={() => void remove(reply)} aria-label={`Xóa ${reply.name}`}>
              <IconTrash size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
        {!shown.length && <li className={styles.empty}>{data.replies.length ? 'Chưa Có Ai Trong Mục Này' : 'Chưa Có Ai Báo Sẽ Đến'}</li>}
      </ul>
      <More total={shown.length} all={all} onAll={() => setAll(true)} />
    </>
  );
}
function Wishes({ data, busy, run, invitationID }: ListProps) {
  const [all, setAll] = useState(false);
  if (!data) return <Skeleton h={120} radius="md" />;
  if (!data.wishes.length) return <p className={styles.lead}>Chưa Có Ai Ghi Vào Sổ</p>;
  const toggle = (wish: Wish) =>
    run(async () => {
      const { data: saved } = await service.hideWish(invitationID, wish.ID, !wish.hidden);
      return { ...data, wishes: data.wishes.map((item) => (item.ID === saved.ID ? saved : item)) };
    });
  return (
    <>
      <ul className={styles.wishes}>
        {(all ? data.wishes : data.wishes.slice(0, shownRows)).map((wish) => (
          <li key={wish.ID} data-hidden={wish.hidden || undefined}>
            <div>
              {wish.text && <p>{wish.text}</p>}
              <span>
                <b>{wish.name}</b> · {!wish.text && 'Đã Ghi Tên · '}{when(wish.createdAt)}
              </span>
            </div>
            <button type="button" className={styles.quiet} disabled={busy} onClick={() => void toggle(wish)} aria-label={`${wish.hidden ? 'Hiện Lại' : 'Ẩn'} Lời Chúc Của ${wish.name}`}>
              {wish.hidden ? <IconEye size={18} aria-hidden="true" /> : <IconEyeOff size={18} aria-hidden="true" />}
              {wish.hidden ? 'Hiện Lại' : 'Ẩn'}
            </button>
          </li>
        ))}
      </ul>
      <More total={data.wishes.length} all={all} onAll={() => setAll(true)} />
    </>
  );
}
const sameAccount = (a: GiftAccount, b: GiftAccount) => a.BIN === b.BIN && a.number === b.number && a.holder === b.holder;
function GiftForm({ side, saved, save, markDirty }: { side: GiftSide; saved: GiftAccount | null; save: Save; markDirty: (ID: string, dirty: boolean) => void }) {
  const [draft, setDraft] = useState<GiftAccount>(saved ?? emptyAccount);
  const [QR, setQR] = useState('');
  const [state, setState] = useState<{ busy: boolean; error: string | null }>({ busy: false, error: null });
  const [reading, setReading] = useState(false);
  const [hint, setHint] = useState('');
  const picker = useRef<HTMLInputElement>(null);
  const holder = useRef<HTMLInputElement>(null);
  const confirm = useConfirm();
  const ID = useId();
  const account = { ...draft, holder: plainName(draft.holder).toUpperCase() };
  const valid = !!bankName(account.BIN) && /^[A-Za-z0-9]{4,19}$/.test(account.number) && account.holder.length > 1 && account.holder.length <= 60;
  const dirty = !sameAccount(account, saved ?? emptyAccount);
  const code = valid ? transferCode(account, { note: 'Mung cuoi' }) : '';
  useEffect(() => {
    markDirty(ID, dirty);
    return () => markDirty(ID, false);
  }, [markDirty, ID, dirty]);
  useEffect(() => {
    setQR('');
    if (!code) return;
    let alive = true;
    void QRCode.toDataURL(code, { margin: 1, width: 480 }).then((image) => alive && setQR(image));
    return () => {
      alive = false;
    };
  }, [code]);
  const edit = (part: Partial<GiftAccount>) => setDraft((value) => ({ ...value, ...part }));
  const pick = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (!file) return;
    setReading(true);
    setHint('');
    setState({ busy: false, error: null });
    const code = await readQR(file).catch(() => null);
    const found = code ? accountFrom(code) : null;
    setReading(false);
    if (!found) return setState({ busy: false, error: code ? 'Không Nhận Ra Tài Khoản Ngân Hàng Trong Mã Này, Hãy Điền Tay' : 'Không Thấy Mã QR Trong Ảnh, Thử Ảnh Rõ Hơn Nhé' });
    setDraft((value) => ({ ...found, holder: found.holder || (value.number === found.number ? value.holder : '') }));
    setHint(found.holder ? 'Đã Đọc Xong, Kiểm Tra Lại Rồi Lưu' : 'Đã Có Số Tài Khoản, Điền Nốt Tên Chủ Tài Khoản');
    if (!found.holder) holder.current?.focus();
  };
  const store = async (value: GiftAccount | null) => {
    setState({ busy: true, error: null });
    const error = await save({ gifts: { [side]: value } });
    setState({ busy: false, error });
    setHint('');
    if (!error) setDraft(value ?? emptyAccount);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (valid && dirty && !state.busy) void store(account);
  };
  const remove = async () => {
    if (await confirm({ title: 'Bỏ Tài Khoản Này Khỏi Thiệp?', message: 'Khách Sẽ Không Thấy Mã QR Của Tài Khoản Này Nữa', confirmLabel: 'Bỏ Tài Khoản', color: 'red' })) void store(null);
  };
  return (
    <form className={styles.gift} onSubmit={submit}>
      <div className={styles.fields}>
        <Select label="Ngân Hàng" placeholder="Chọn Ngân Hàng" searchable allowDeselect={false} data={banks.map((bank) => ({ value: bank.BIN, label: bank.name }))} value={draft.BIN || null} onChange={(BIN) => edit({ BIN: BIN ?? '' })} />
        <TextInput label="Số Tài Khoản" autoComplete="off" maxLength={24} value={draft.number} onChange={(e) => edit({ number: e.currentTarget.value.replace(/\s/g, '') })} />
        <TextInput ref={holder} label="Tên Chủ Tài Khoản" autoComplete="off" maxLength={60} value={draft.holder} onChange={(e) => edit({ holder: e.currentTarget.value })} />
      </div>
      <div className={styles.QR} data-ready={!!QR}>
        {QR && <img src={QR} alt="Mã QR Khách Sẽ Quét" width={168} height={168} />}
        <button type="button" className={styles.quiet} disabled={reading} onClick={() => picker.current?.click()}>
          <IconPhotoUp size={QR ? 18 : 28} aria-hidden="true" />
          {reading ? 'Đang Đọc Ảnh' : QR ? 'Đổi Ảnh QR' : 'Chọn Ảnh QR Ngân Hàng'}
        </button>
        <input ref={picker} type="file" accept="image/*" hidden onChange={(e) => void pick(e)} />
      </div>
      {hint && <p className={styles.fine} role="status">{hint}</p>}
      {state.error && <Alert color="red" className={styles.fine}>{state.error}</Alert>}
      <div className={styles.actions}>
        <Button type="submit" loading={state.busy} disabled={!valid || !dirty}>
          {saved && !dirty ? 'Đã Lưu' : 'Lưu Tài Khoản'}
        </Button>
        {saved && (
          <Button variant="subtle" color="red" disabled={state.busy} onClick={() => void remove()}>
            Bỏ Tài Khoản
          </Button>
        )}
      </div>
    </form>
  );
}
export function GuestbookSections({ invitation, save, markDirty }: { invitation: InvitationDTO; save: Save; markDirty: (ID: string, dirty: boolean) => void }) {
  const { ID, content } = invitation;
  const opened = invitation.unlockedAt !== null;
  const [data, setData] = useState<Guestbook | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [side, setSide] = useState<GiftSide>('groom');
  const hasForm = useTone(invitation.templateKey)?.hasForm ?? false;
  const takesWishes = !!content.showWishes;
  const takesReplies = content.showReplies ?? hasForm;
  const run = useCallback<Run>(async (work) => {
    setBusy(true);
    setError(null);
    try {
      setData(await work());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }, []);
  const reload = useCallback(() => void run(() => service.get(ID)), [run, ID]);
  useEffect(() => {
    if (opened) reload();
  }, [opened, reload]);
  const lists = { data, busy, run, reload, invitationID: ID };
  const problem = error && (
    <Alert color="red">
      {error}{' '}
      <button type="button" className={styles.quiet} onClick={reload}>
        Thử Lại
      </button>
    </Alert>
  );
  return (
    <>
      <Panel title="Sổ Lưu Bút" anchor="guestbook:wishes">
        <p className={styles.lead}>Có Khách Mới, Vows Gửi Email Cho Bạn Vào Buổi Tối</p>
        <Toggle label="Cho Khách Ghi Tên & Lời Chúc" value={takesWishes} onSave={(showWishes) => save({ showWishes })} />
        <Toggle label={hasForm ? 'Hiện Phần Xác Nhận Tham Dự Của Mẫu' : 'Cho Khách Đánh Dấu Sẽ Đến'} value={takesReplies} onSave={(showReplies) => save({ showReplies })} />
        {problem}
        {opened && (takesWishes || !!data?.wishes.length) && (data || !error) && <Wishes {...lists} />}
      </Panel>
      {opened && (takesReplies || !!data?.replies.length) && (data || !error) && (
        <Panel title="Khách Sẽ Đến" anchor="guestbook:replies">
          <Replies {...lists} />
        </Panel>
      )}
      <Panel title="Hộp Mừng Cưới" anchor="guestbook:gifts">
        <p className={styles.lead}>Tiền Mừng Vào Thẳng Tài Khoản Này, Vows Không Giữ & Không Thu Phí</p>
        <Choice label="Tài Khoản Của Bên Nào" options={sides} value={side} onChange={setSide} />
        {sides.map(([key]) => (
          <div key={key} hidden={side !== key}>
            <GiftForm side={key} saved={content.gifts?.[key] ?? null} save={save} markDirty={markDirty} />
          </div>
        ))}
        {(content.gifts?.groom || content.gifts?.bride) && <Toggle label="Cho Khách Nhập Số Tiền" value={!!content.giftAmount} onSave={(giftAmount) => save({ giftAmount })} />}
      </Panel>
    </>
  );
}