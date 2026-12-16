'use client';
import { Flourish, Magnolia, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayMagnoliaIvory.css',
  bodyClass: 'WomensDayMagnoliaIvory',
  product: 'womensDay',
  texts: {
    Greeting: "Elegance",
    T1: "Gửi Người Phụ Nữ Dịu Dàng & Kiêu Hãnh",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Khoảnh Khắc",
    T6: "Chúc bạn luôn thanh lịch & tỏa sáng như hoa mộc lan.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayMagnoliaIvory({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Magnolia />, divider: <Flourish />, closing: <Magnolia />, fall: <Petal />, placeholder: <Magnolia /> }} />;
}