'use client';
import { Corner, Flourish, Star } from '../art/common';
import { Lixi, LuckyCoins } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLixiGold.css',
  bodyClass: 'TetLixiGold',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Phú Quý An Khang",
    T1: "Vàng Son Đón Xuân, Phú Quý Cả Năm",
    T2: "Lời Chúc Phú Quý",
    T4: "Hẹn Gặp Đầu Xuân",
    T5: "Khoảnh Khắc Đầu Năm",
    T6: "Kính chúc năm mới phú quý, vạn sự hanh thông.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLixiGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Lixi />, divider: <Flourish />, closing: <LuckyCoins />, fall: <Star />, corner: <Corner />, placeholder: <Lixi /> }} />;
}