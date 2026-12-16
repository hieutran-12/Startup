'use client';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Pearls } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayPearlsBlush.css',
  bodyClass: 'VNWomensDayPearlsBlush',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Precious",
    T1: "Gửi Em, Điều Quý Giá Nhất Của Anh",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Khoảnh Khắc",
    T6: "Em quý giá hơn mọi viên ngọc trên đời.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayPearlsBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Pearls />, divider: <Flourish />, closing: <Pearls />, placeholder: <Pearls /> }} />;
}