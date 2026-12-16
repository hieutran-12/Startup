'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Gift } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetGiftNavy.css',
  bodyClass: 'TetGiftNavy',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tri Ân Khách Hàng",
    T1: "Trân Trọng Cảm Ơn & Kính Chúc Năm Mới",
    T2: "Thư Chúc Tết",
    T4: "Hẹn Gặp Đầu Năm",
    T5: "Một Năm Hợp Tác",
    T6: "Kính chúc Quý đối tác một năm mới an khang, hợp tác thành công.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetGiftNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Gift />, divider: <Dash />, closing: <Gift />, placeholder: <Gift /> }} />;
}