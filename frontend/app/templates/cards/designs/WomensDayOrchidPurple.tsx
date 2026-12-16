'use client';
import { Flourish, Orchid, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayOrchidPurple.css',
  bodyClass: 'WomensDayOrchidPurple',
  product: 'womensDay',
  texts: {
    Greeting: "Elegance",
    T1: "Gửi Người Phụ Nữ Sang Trọng",
    T2: "Lời Chúc",
    T4: "Lời Mời",
    T5: "Khoảnh Khắc",
    T6: "Chúc bạn luôn tỏa sáng & kiêu sa như lan hồ điệp.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayOrchidPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Orchid />, divider: <Flourish />, closing: <Orchid />, fall: <Petal />, placeholder: <Orchid /> }} />;
}