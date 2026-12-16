'use client';
import { Bouquet, Bow, Corner, Flourish } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayBouquetCream.css',
  bodyClass: 'VNWomensDayBouquetCream',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "With Love",
    T1: "Một Bó Hoa Thay Lời Yêu Thương",
    T2: "Lời Nhắn",
    T4: "Lời Hẹn",
    T5: "Khoảnh Khắc",
    T6: "Chúc em luôn được nâng niu như những đóa hoa.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayBouquetCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Bouquet />, divider: <Flourish />, closing: <Bow />, corner: <Corner />, placeholder: <Bouquet /> }} />;
}