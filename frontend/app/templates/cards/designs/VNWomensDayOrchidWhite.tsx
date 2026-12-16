'use client';
import { Flourish, Orchid, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayOrchidWhite.css',
  bodyClass: 'VNWomensDayOrchidWhite',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Elegance",
    T1: "Gửi Em, Thanh Lịch Như Lan Hồ Điệp",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Khoảnh Khắc",
    T6: "Em thanh lịch & kiêu sa theo cách riêng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayOrchidWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Orchid />, divider: <Flourish />, closing: <Orchid />, fall: <Petal />, placeholder: <Orchid /> }} />;
}