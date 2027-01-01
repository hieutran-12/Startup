'use client';
import { type UserDTO, authService, getErrorMessage, useAuth, useCallAPI } from '@/app/_components/shared';
import { ReferralSection } from '@/app/account/Referral';
import { BalanceCard, HistoryCard } from '@/app/account/Credits';
import styles from '@/app/account/page.module.css';
import { useCallback, useEffect, useState } from 'react';
import { Skeleton } from '@mantine/core';
const fetchMe = (signal: AbortSignal): Promise<UserDTO> => authService.me(signal).then((r) => r.data);
export default function WalletPage() {
  const { setProfile } = useAuth();
  const { run, data, error } = useCallAPI(fetchMe);
  const [round, setRound] = useState(0);
  const load = useCallback(async () => {
    const DTO = await run();
    if (DTO) setProfile(DTO);
  }, [run, setProfile]);
  useEffect(() => {
    void load();
  }, [load]);
  const onWallet = () => {
    setRound((n) => n + 1);
    void load();
  };
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Ví</h1>
      {!data && !error && <Skeleton height={320} radius="xl" />}
      {getErrorMessage(error) && <p className={styles.error}>{getErrorMessage(error)}</p>}
      {data && (
        <div className={styles.columns}>
          <div className={styles.stack}>
            <BalanceCard key={round} profile={data} />
            <HistoryCard key={`history${round}`} />
          </div>
          <ReferralSection onWallet={onWallet} />
        </div>
      )}
    </div>
  );
}