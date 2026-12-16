'use client';
import { Blossom, Lixi, LuckyCoins } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLixiRed.css',
  bodyClass: 'TetLixiRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Chúc Mừng Năm Mới",
    T1: "Phong Bao Đỏ Thắm, Chúc Xuân An Khang",
    T2: "Lời Chúc Đầu Năm",
    T4: "Hẹn Sum Vầy Ngày Tết",
    T5: "Khoảnh Khắc Đoàn Viên",
    T6: "Chúc một năm mới đủ đầy, vạn sự như ý.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLixiRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="envelope" art={{ hero: <Lixi />, divider: <Flourish />, closing: <LuckyCoins />, fall: <Blossom />, placeholder: <Lixi /> }} />;
}