'use client';
import styles from '@/app/account/page.module.css';
import { BuyCredits } from '@/app/account/Credits';
export default function BuyCreditsPage() {
  return (
    <div className={`${styles.wrap} ${styles.medium}`}>
      <h1 className={styles.title}>Nạp Tiền</h1>
      <BuyCredits />
    </div>
  );
}