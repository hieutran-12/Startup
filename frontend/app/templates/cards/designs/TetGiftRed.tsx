'use client';
import { type DesignProps, CardPage } from '../Card';
import { Dash, Gift, Star } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetGiftRed.css',
  bodyClass: 'TetGiftRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Thân Gửi Lời Chúc",
    T1: "Trân Trọng Gửi Lời Chúc Năm Mới",
    T2: "Lời Tri Ân Đầu Năm",
    T4: "Hẹn Gặp Đầu Năm",
    T5: "Một Năm Đồng Hành",
    T6: "Cảm ơn sự đồng hành, chúc năm mới thành công rực rỡ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetGiftRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Gift />, divider: <Dash />, closing: <Gift />, fall: <Star />, placeholder: <Gift /> }} />;
}