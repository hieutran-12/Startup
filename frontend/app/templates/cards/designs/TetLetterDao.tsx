'use client';
import { Blossom, DaoBranch } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { Envelope, Flourish } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLetterDao.css',
  bodyClass: 'TetLetterDao',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Thư Gửi Mùa Xuân",
    T1: "Gửi Người Thương, Lời Chúc Đầu Xuân",
    T2: "Thư Chúc Tết",
    T4: "Hẹn Gặp Ngày Xuân",
    T5: "Mùa Xuân Mình Có Nhau",
    T6: "Mùa xuân này, mong mọi điều tốt đẹp nhất đến với người.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLetterDao({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="envelope" art={{ hero: <DaoBranch />, divider: <Flourish />, closing: <Envelope />, fall: <Blossom />, placeholder: <DaoBranch /> }} />;
}