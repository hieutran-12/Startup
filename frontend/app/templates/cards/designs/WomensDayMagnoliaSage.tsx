'use client';
import { Dash, Magnolia, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayMagnoliaSage.css',
  bodyClass: 'WomensDayMagnoliaSage',
  product: 'womensDay',
  texts: {
    Greeting: "Her Story",
    T1: "Câu Chuyện Của Người Phụ Nữ Tuyệt Vời",
    T2: "Lời Nhắn",
    T4: "Hẹn Gặp",
    T5: "Thước Phim Kỷ Niệm",
    T6: "Chúc bạn viết tiếp câu chuyện của mình thật đẹp.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayMagnoliaSage({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Magnolia />, divider: <Dash />, closing: <Magnolia />, fall: <Petal />, placeholder: <Magnolia /> }} />;
}