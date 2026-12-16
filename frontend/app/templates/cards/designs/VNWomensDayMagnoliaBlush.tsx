'use client';
import { Flourish, Magnolia, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayMagnoliaBlush.css',
  bodyClass: 'VNWomensDayMagnoliaBlush',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Ma Belle",
    T1: "Gửi Em, Người Con Gái Dịu Dàng",
    T2: "Lời Thì Thầm",
    T4: "Hẹn Em",
    T5: "Những Khoảnh Khắc",
    T6: "Em dịu dàng như đóa mộc lan đầu mùa.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayMagnoliaBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Magnolia />, divider: <Flourish />, closing: <Magnolia />, fall: <Petal />, placeholder: <Magnolia /> }} />;
}