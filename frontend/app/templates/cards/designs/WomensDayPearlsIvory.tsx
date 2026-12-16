'use client';
import { Corner, Flourish, Pearls } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPearlsIvory.css',
  bodyClass: 'WomensDayPearlsIvory',
  product: 'womensDay',
  texts: {
    Greeting: "Precious",
    T1: "Gửi Người Phụ Nữ Quý Giá Nhất",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Khoảnh Khắc",
    T6: "Bạn quý giá như những viên ngọc trai.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPearlsIvory({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Pearls />, divider: <Flourish />, closing: <Pearls />, corner: <Corner />, placeholder: <Pearls /> }} />;
}