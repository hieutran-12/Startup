'use client';
import { AoDai, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { NonLa } from '../art/vietnameseWomensDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayAoDaiRed.css',
  bodyClass: 'VNWomensDayAoDaiRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Duyên Dáng Việt Nam",
    T1: "Gửi Em, Tà Áo Dài Đỏ Thắm",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Ngày Lễ Hội",
    T6: "Em rạng rỡ nhất trong tà áo dài đỏ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayAoDaiRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <AoDai />, divider: <Flourish />, closing: <NonLa />, fall: <Petal />, placeholder: <AoDai /> }} />;
}