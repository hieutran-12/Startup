'use client';
import { Flourish, Peony, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPeonyNoir.css',
  bodyClass: 'WomensDayPeonyNoir',
  product: 'womensDay',
  texts: {
    Greeting: "Belle",
    T1: "Gửi Người Phụ Nữ Quyến Rũ Nhất",
    T2: "Lời Chúc",
    T4: "Hẹn Bữa Tối",
    T5: "Khoảnh Khắc",
    T6: "Bạn đẹp theo cách không ai có được.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPeonyNoir({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Peony />, divider: <Flourish />, closing: <Peony />, fall: <Petal />, placeholder: <Peony /> }} />;
}