'use client';
import { Bow, Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDaySilkRed.css',
  bodyClass: 'VNWomensDaySilkRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Ngày Phụ Nữ Việt Nam",
    T1: "Gửi Người Phụ Nữ Việt Nam",
    T2: "Lời Tri Ân",
    T4: "Lời Hẹn",
    T5: "Kỷ Niệm",
    T6: "Duyên dáng, kiên cường & luôn rạng ngời.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDaySilkRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Bow />, divider: <Flourish />, closing: <Bow />, fall: <Petal />, corner: <Corner />, placeholder: <Bow /> }} />;
}