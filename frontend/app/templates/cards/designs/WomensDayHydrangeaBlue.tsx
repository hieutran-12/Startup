'use client';
import { Flourish, Hydrangea, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayHydrangeaBlue.css',
  bodyClass: 'WomensDayHydrangeaBlue',
  product: 'womensDay',
  texts: {
    Greeting: "For Her",
    T1: "Gửi Người Phụ Nữ Thanh Lịch",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Nhỏ",
    T5: "Khoảnh Khắc Đáng Nhớ",
    T6: "Cảm ơn bạn đã làm thế giới này dịu dàng hơn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayHydrangeaBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Hydrangea />, divider: <Flourish />, closing: <Hydrangea />, fall: <Petal />, placeholder: <Hydrangea /> }} />;
}