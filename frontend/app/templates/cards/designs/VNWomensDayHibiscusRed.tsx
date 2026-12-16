'use client';
import { Hibiscus, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayHibiscusRed.css',
  bodyClass: 'VNWomensDayHibiscusRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Chúc Mừng 20/10",
    T1: "Gửi Em, Giản Dị Mà Rực Rỡ",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Ngày Bình Dị",
    T6: "Em giản dị mà rực rỡ như hoa dâm bụt quê nhà.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayHibiscusRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Hibiscus />, divider: <Leaves />, closing: <Hibiscus />, fall: <Petal />, placeholder: <Hibiscus /> }} />;
}