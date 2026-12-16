'use client';
import { Corner, Dot, Flourish } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { LuckyCoins } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetCoinsJade.css',
  bodyClass: 'TetCoinsJade',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Phát Tài Phát Lộc",
    T1: "Tiền Vào Như Nước, Lộc Đến Đầy Nhà",
    T2: "Lời Chúc Tài Lộc",
    T4: "Hẹn Gặp Đầu Xuân",
    T5: "Những Ngày Xuân",
    T6: "Chúc năm mới tấn tài tấn lộc, vạn sự hanh thông.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetCoinsJade({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <LuckyCoins />, divider: <Flourish />, closing: <LuckyCoins />, fall: <Dot />, corner: <Corner />, placeholder: <LuckyCoins /> }} />;
}