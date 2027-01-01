import { getErrorMessage, request, routes, useCallAPI } from '@/app/_components/shared';
import { IconCheck, IconCopy } from '@tabler/icons-react';
import { referralRules } from '@/app/_lib/referral';
import { Button, Skeleton } from '@mantine/core';
import { formatDay } from '@/app/invitation/API';
import { type WithdrawalDTO, WithdrawPanel } from './Withdraw';
import { formatVND, creditText } from './packs';
import styles from './page.module.css';
import { useEffect, useState } from 'react';
type RewardDTO = { friend: string; kind: 'first' | 'second'; gold: number; status: 'pending' | 'approved' | 'cancelled'; createdAt: string; releaseAt: string };
type ReferralDTO = { code: string; friends: number; pendingGold: number; approvedGold: number; rewards: RewardDTO[]; withdrawable: number; minWithdrawal: number; withdrawals: WithdrawalDTO[] };
const fetchReferral = (signal: AbortSignal) => request<ReferralDTO>('/me/referral', { signal }).then((r) => r.data);
const stateText = (reward: RewardDTO) => (reward.status === 'pending' ? `Đang Chờ, Vào Ví Từ ${formatDay(reward.releaseAt)}` : reward.status === 'approved' ? 'Đã Vào Ví' : 'Đã Hủy');
export function ReferralSection({ onWallet }: { onWallet: () => void }) {
  const call = useCallAPI(fetchReferral);
  const [copied, setCopied] = useState(false);
  const { run } = call;
  useEffect(() => {
    void run();
  }, [run]);
  const data = call.data;
  const link = data ? `${window.location.origin}${routes.register}?ref=${data.code}` : '';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Sao Chép Link Này', link);
    }
  };
  return (
    <section id="referral" className={`${styles.card} ${styles.split}`}>
      <div className={styles.form}>
        <h2 className={styles.heading}>Giới Thiệu Bạn Bè</h2>
        <p className={styles.note}>
          Bạn Bè Đăng Ký Bằng Link Của Bạn Được Giảm {referralRules.discount}% Thiệp Cưới Đầu Tiên. Bạn Nhận {referralRules.first}% Số Tiền Họ Trả Cho Thiệp Đầu & {referralRules.second}% Cho Thiệp Thứ Hai
        </p>
        {!data && !call.error && <Skeleton height={90} radius="md" />}
        {getErrorMessage(call.error) && <p className={styles.error}>{getErrorMessage(call.error)}</p>}
        {data && (
          <>
            <div>
              <p className={styles.note}>Mã Của Bạn</p>
              <p className={styles.code}>{data.code}</p>
            </div>
            <Button className={styles.action} leftSection={copied ? <IconCheck size={16} /> : <IconCopy size={16} />} onClick={() => void copy()}>
              {copied ? 'Đã Sao Chép' : 'Sao Chép Link Mời'}
            </Button>
          </>
        )}
      </div>
      {data && (
        <div className={styles.form}>
          <h3 className={styles.subheading}>Tiền Thưởng</h3>
          <ul className={styles.history}>
            <li>
              <span>Bạn Bè Đã Đăng Ký</span>
              <b className={styles.nowrap}>{formatVND(data.friends)}</b>
            </li>
            <li>
              <span>Đã Vào Ví</span>
              <b className={styles.nowrap}>{creditText(data.approvedGold)}</b>
            </li>
            <li>
              <span>
                Đang Chờ
                <small>Chưa Dùng Được, Giữ {referralRules.holdDays} Ngày Sau Khi Bạn Bè Đăng Thiệp</small>
              </span>
              <b className={styles.nowrap}>{creditText(data.pendingGold)}</b>
            </li>
            {data.rewards.map((reward) => (
              <li key={`${reward.friend}${reward.kind}${reward.createdAt}`}>
                <span>
                  {reward.friend} · Thiệp {reward.kind === 'first' ? 'Đầu Tiên' : 'Thứ Hai'}
                  <small>{stateText(reward)}</small>
                </span>
                <span className={reward.status === 'approved' ? styles.plus : styles.muted}>{creditText(reward.gold)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {data && (
        <WithdrawPanel
          available={data.withdrawable}
          min={data.minWithdrawal}
          withdrawals={data.withdrawals}
          onDone={() => {
            void run();
            onWallet();
          }}
        />
      )}
    </section>
  );
}