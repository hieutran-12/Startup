'use client';
import { Bouquet, Bow, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayBouquetKraft.css',
  bodyClass: 'WomensDayBouquetKraft',
  product: 'womensDay',
  texts: {
    Greeting: "Handmade With Love",
    T1: "Một Bó Hoa Tự Tay Gói Tặng Bạn",
    T2: "Lời Nhắn Viết Tay",
    T4: "Hẹn Gặp",
    T5: "Kỷ Niệm",
    T6: "Chúc bạn một ngày 8/3 thật nhiều yêu thương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayBouquetKraft({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Bouquet />, divider: <Flourish />, closing: <Bow />, fall: <Petal />, placeholder: <Bouquet /> }} />;
}