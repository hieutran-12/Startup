'use client';
import styles from '@/app/account/page.module.css';
import { BuyCredits } from '@/app/account/Credits';
import { routes } from '@/app/_components/shared';
import Link from 'next/link';
export default function BuyCreditsPage() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Mua V</h1>
      <BuyCredits />
      <p className={styles.note} style={{ marginTop: 24 }}>
        Xem Đơn Đã Mua & Lịch Sử V Trong <Link href={routes.account}>Tài Khoản</Link>.
      </p>
    </div>
  );
}