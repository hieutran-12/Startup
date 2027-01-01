import { getErrorMessage, request, useCallAPI } from '@/app/_components/shared';
import { Button, Modal, Select, TextInput } from '@mantine/core';
import { type FormEvent, useState } from 'react';
import { formatDay } from '@/app/invitation/API';
import { formatVND, creditText } from './packs';
import { CreditInput } from './CreditInput';
import styles from './page.module.css';
export type WithdrawalDTO = { ID: string; gold: number; amount: number; bank: string; accountEnd: string; status: 'pending' | 'paid' | 'rejected'; note: string | null; createdAt: string; resolvedAt: string | null };
type WithdrawBody = { gold: number; bank: string; accountNumber: string; accountName: string };
const banks = ['Vietcombank', 'VietinBank', 'BIDV', 'Agribank', 'MB Bank', 'Techcombank', 'ACB', 'VPBank', 'TPBank', 'Sacombank', 'VIB', 'HDBank', 'SHB', 'MSB', 'OCB', 'SeABank', 'Eximbank', 'LPBank', 'Nam A Bank', 'ABBANK', 'BVBank', 'Bac A Bank', 'KienlongBank', 'NCB', 'PVcomBank', 'Saigonbank', 'VietABank', 'Vietbank', 'PGBank', 'BaoViet Bank', 'SCB', 'Shinhan Bank', 'Woori Bank', 'UOB', 'HSBC', 'Standard Chartered', 'Cake', 'Timo'];
const states: Record<WithdrawalDTO['status'], string> = { pending: 'Chờ Chuyển Khoản', paid: 'Đã Chuyển', rejected: 'Từ Chối, Tiền Đã Về Ví' };
export function WithdrawPanel({ available, min, withdrawals, onDone }: { available: number; min: number; withdrawals: WithdrawalDTO[]; onDone: () => void }) {
  const [opened, setOpened] = useState(false);
  const [gold, setGold] = useState(available);
  const [bank, setBank] = useState<string | null>(null);
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const send = useCallAPI((_signal: AbortSignal, body: WithdrawBody) => request<WithdrawalDTO>('/me/withdrawals', { method: 'POST', body }).then((r) => r.data));
  const waiting = withdrawals.some((item) => item.status === 'pending');
  const goldOK = Number.isInteger(gold) && gold >= min && gold <= available;
  const ready = goldOK && !!bank && /^[0-9]{6,19}$/.test(accountNumber) && !!accountName.trim();
  const open = () => {
    setGold(available);
    setOpened(true);
  };
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ready || !bank) return;
    if (await send.run({ gold, bank, accountNumber, accountName: accountName.trim() })) {
      setOpened(false);
      onDone();
    }
  };
  return (
    <div className={styles.form}>
      <h3 className={styles.subheading}>Rút Tiền Thưởng</h3>
      <p className={styles.note}>
        {waiting ? 'Yêu Cầu Của Bạn Đang Chờ Chuyển Khoản. Xong Yêu Cầu Này Bạn Mới Rút Tiếp Được' : available >= min ? `Bạn Có Thể Rút ${creditText(available)} Qua Chuyển Khoản` : `Rút Được Khi Có Từ ${creditText(min)} Tiền Thưởng. Hiện Bạn Có ${creditText(available)}`}. Phần Tự Nạp & Phần Được Tặng Không Rút Được
      </p>
      {!waiting && available >= min && (
        <Button variant="light" className={styles.action} onClick={open}>
          Rút Tiền
        </Button>
      )}
      {withdrawals.length > 0 && (
        <ul className={styles.history}>
          {withdrawals.map((item) => (
            <li key={item.ID}>
              <span>
                <b>{formatVND(item.amount)}đ</b> · {item.bank} ***{item.accountEnd}
                <small>
                  {formatDay(item.createdAt)} · {states[item.status]}
                  {item.note ? ` · ${item.note}` : ''}
                </small>
              </span>
            </li>
          ))}
        </ul>
      )}
      <Modal opened={opened} onClose={() => setOpened(false)} title="Rút Tiền Thưởng">
        <form className={styles.form} style={{ paddingTop: 0, paddingBottom: 8 }} onSubmit={(e) => void onSubmit(e)}>
          <CreditInput label="Số Tiền Muốn Rút" min={min} max={available} value={gold} onChange={(v) => setGold(Number(v) || 0)} error={goldOK ? undefined : `Từ ${creditText(min)} Đến ${creditText(available)}, Chẵn 100đ`} />
          <Select label="Ngân Hàng" placeholder="Chọn Ngân Hàng" searchable nothingFoundMessage="Không Tìm Thấy" data={banks} value={bank} onChange={setBank} />
          <TextInput label="Số Tài Khoản" inputMode="numeric" autoComplete="off" maxLength={19} value={accountNumber} onChange={(e) => setAccountNumber(e.currentTarget.value.replace(/\D/g, ''))} />
          <TextInput label="Tên Chủ Tài Khoản" autoComplete="off" autoCapitalize="characters" maxLength={80} value={accountName} onChange={(e) => setAccountName(e.currentTarget.value.toUpperCase())} />
          <p className={styles.note}>Hãy Kiểm Tra Kỹ Số Tài Khoản. Tiền Được Trừ Ngay Khi Gửi & Tự Về Ví Nếu Yêu Cầu Bị Từ Chối</p>
          {getErrorMessage(send.error) && <p className={styles.error}>{getErrorMessage(send.error)}</p>}
          <Button type="submit" fullWidth loading={send.loading} disabled={!ready}>
            Gửi Yêu Cầu Rút {creditText(gold)}
          </Button>
        </form>
      </Modal>
    </div>
  );
}