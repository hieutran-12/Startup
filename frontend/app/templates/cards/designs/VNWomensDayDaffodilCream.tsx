'use client';
import { Daffodil, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayDaffodilCream.css',
  bodyClass: 'VNWomensDayDaffodilCream',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Tinh Khôi",
    T1: "Gửi Em, Thanh Tao Như Hoa Thủy Tiên",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Khoảnh Khắc",
    T6: "Chúc em luôn tinh khôi & rạng ngời.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayDaffodilCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Daffodil />, divider: <Leaves />, closing: <Daffodil />, fall: <Petal />, placeholder: <Daffodil /> }} />;
}