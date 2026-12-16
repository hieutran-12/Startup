'use client';
import { type DesignProps, CardPage } from '../Card';
import { MaiBranch } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TetMaiCream.css',
  bodyClass: 'TetMaiCream',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Lunar New Year",
    T1: "Năm Mới Như Ý",
    T2: "Đôi Lời Gửi Bạn",
    T4: "Hẹn Gặp Đầu Năm",
    T5: "Xuân Này",
    T6: "Chúc bạn một năm mới nhẹ nhàng mà rực rỡ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetMaiCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <MaiBranch />, divider: <Dash />, closing: <MaiBranch />, placeholder: <MaiBranch /> }} />;
}